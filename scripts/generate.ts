import Anthropic from "@anthropic-ai/sdk";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";
import { archetypes, type DesignArchetype } from "./archetypes";
import { buildSystemPrompt, buildUserPrompt } from "./prompt-builder";

const __filename_esm = fileURLToPath(import.meta.url);
const __dirname_esm = path.dirname(__filename_esm);
const ROOT = path.resolve(__dirname_esm, "..");
const LOG_PATH = path.join(ROOT, "design-history", "log.json");
const DESIGN_NAME_PATH = process.platform === "win32"
  ? path.join(ROOT, "design-name.txt")
  : "/tmp/design-name.txt";

const EXPECTED_FILES = [
  "app/page.tsx",
  "app/globals.css",
  "components/sections/Header.tsx",
  "components/sections/HeroSection.tsx",
  "components/sections/AboutSection.tsx",
  "components/sections/SkillsSection.tsx",
  "components/sections/BackgroundEffects.tsx",
  "components/sections/FooterFixed.tsx",
];

interface DesignLogEntry {
  date: string;
  archetypeId: string;
  designName: string;
  designDescription: string;
  buildSuccess: boolean;
  retryNeeded: boolean;
  modelUsed: string;
  tokensUsed: { input: number; output: number };
}

interface DesignLog {
  designs: DesignLogEntry[];
  stats: {
    totalGenerations: number;
    totalSuccesses: number;
    totalFailures: number;
    archetypesUsed: string[];
  };
}

function readLog(): DesignLog {
  try {
    return JSON.parse(fs.readFileSync(LOG_PATH, "utf-8"));
  } catch {
    return {
      designs: [],
      stats: { totalGenerations: 0, totalSuccesses: 0, totalFailures: 0, archetypesUsed: [] },
    };
  }
}

function writeLog(log: DesignLog): void {
  fs.writeFileSync(LOG_PATH, JSON.stringify(log, null, 2) + "\n");
}

function selectArchetype(log: DesignLog): DesignArchetype {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const recentIds = new Set(
    log.designs
      .filter((d) => new Date(d.date) >= thirtyDaysAgo)
      .map((d) => d.archetypeId)
  );

  const available = archetypes.filter((a) => !recentIds.has(a.id));
  const pool = available.length > 0 ? available : archetypes;

  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

function getRecentDesigns(log: DesignLog, count: number = 5): DesignLogEntry[] {
  return log.designs
    .filter((d) => d.buildSuccess)
    .slice(-count);
}

interface GenerationResult {
  designName: string;
  designDescription: string;
  files: Record<string, string>;
  inputTokens: number;
  outputTokens: number;
}

async function callClaude(
  client: Anthropic,
  systemPrompt: string,
  userPrompt: string
): Promise<GenerationResult> {
  console.log("Calling Claude API...");

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 16000,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text response from Claude");
  }

  let jsonText = textBlock.text.trim();

  // Strip markdown code fences if present
  if (jsonText.startsWith("```")) {
    jsonText = jsonText.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
  }

  let parsed: any;
  try {
    parsed = JSON.parse(jsonText);
  } catch (e) {
    // Try to extract JSON from the response
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      parsed = JSON.parse(jsonMatch[0]);
    } else {
      throw new Error(`Failed to parse JSON response: ${(e as Error).message}\nResponse start: ${jsonText.substring(0, 200)}`);
    }
  }

  if (!parsed.files || !parsed.designName) {
    throw new Error("Response missing required fields (files, designName)");
  }

  // Validate all expected files are present
  for (const file of EXPECTED_FILES) {
    if (!parsed.files[file]) {
      throw new Error(`Missing required file in response: ${file}`);
    }
  }

  return {
    designName: parsed.designName,
    designDescription: parsed.designDescription || "",
    files: parsed.files,
    inputTokens: response.usage?.input_tokens || 0,
    outputTokens: response.usage?.output_tokens || 0,
  };
}

async function callClaudeWithRetry(
  client: Anthropic,
  systemPrompt: string,
  userPrompt: string,
  buildError: string
): Promise<GenerationResult> {
  console.log("Retrying with build error feedback...");

  const retryPrompt = `${userPrompt}

---

## CRITICAL: PREVIOUS GENERATION FAILED TO BUILD

The previous code you generated failed the Next.js build with the following errors:

\`\`\`
${buildError.substring(0, 3000)}
\`\`\`

Please fix ALL build errors while keeping the same design aesthetic. Common issues:
- Wrong import paths (only use the whitelisted imports)
- Missing "use client" directive
- TypeScript type errors
- Invalid JSX syntax
- Using modules not in the whitelist

Generate all 8 files again with the fixes applied.`;

  return callClaude(client, systemPrompt, retryPrompt);
}

function writeFiles(files: Record<string, string>): void {
  for (const [relativePath, content] of Object.entries(files)) {
    const fullPath = path.join(ROOT, relativePath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(fullPath, content);
    console.log(`  Written: ${relativePath}`);
  }
}

function runBuild(): { success: boolean; output: string } {
  console.log("Running pnpm build...");
  try {
    const output = execSync("pnpm build", {
      cwd: ROOT,
      encoding: "utf-8",
      timeout: 120000,
      stdio: ["pipe", "pipe", "pipe"],
    });
    console.log("Build succeeded!");
    return { success: true, output };
  } catch (e: any) {
    const output = (e.stdout || "") + "\n" + (e.stderr || "");
    console.error("Build failed!");
    console.error(output.substring(0, 2000));
    return { success: false, output };
  }
}

async function main() {
  console.log("=== Portfolio Auto-Regeneration ===\n");

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error("ERROR: ANTHROPIC_API_KEY environment variable is required");
    process.exit(1);
  }

  const client = new Anthropic({ apiKey });
  const log = readLog();
  const archetype = selectArchetype(log);
  const recentDesigns = getRecentDesigns(log);

  console.log(`Selected archetype: ${archetype.name} (${archetype.id})`);
  console.log(`Recent designs to avoid: ${recentDesigns.length}`);

  const systemPrompt = buildSystemPrompt();
  const userPrompt = buildUserPrompt(archetype, recentDesigns);

  let result: GenerationResult;
  let retryNeeded = false;

  // First attempt
  try {
    result = await callClaude(client, systemPrompt, userPrompt);
  } catch (e) {
    console.error(`API call failed: ${(e as Error).message}`);
    process.exit(1);
  }

  console.log(`\nDesign: "${result.designName}"`);
  console.log(`Description: ${result.designDescription}`);
  console.log(`Tokens: ${result.inputTokens} in / ${result.outputTokens} out\n`);

  // Write files and try building
  console.log("Writing generated files...");
  writeFiles(result.files);

  let buildResult = runBuild();

  // Retry if build failed
  if (!buildResult.success) {
    retryNeeded = true;
    console.log("\nFirst build failed, retrying with error feedback...\n");

    try {
      const retryResult = await callClaudeWithRetry(
        client,
        systemPrompt,
        userPrompt,
        buildResult.output
      );

      console.log(`\nRetry Design: "${retryResult.designName}"`);
      console.log(`Retry Tokens: ${retryResult.inputTokens} in / ${retryResult.outputTokens} out\n`);

      // Merge token counts
      result = {
        ...retryResult,
        inputTokens: result.inputTokens + retryResult.inputTokens,
        outputTokens: result.outputTokens + retryResult.outputTokens,
      };

      console.log("Writing retry files...");
      writeFiles(result.files);
      buildResult = runBuild();
    } catch (e) {
      console.error(`Retry API call failed: ${(e as Error).message}`);
    }
  }

  // Update log
  const today = new Date().toISOString().split("T")[0];
  const entry: DesignLogEntry = {
    date: today,
    archetypeId: archetype.id,
    designName: result.designName,
    designDescription: result.designDescription,
    buildSuccess: buildResult.success,
    retryNeeded,
    modelUsed: "claude-sonnet-4-20250514",
    tokensUsed: { input: result.inputTokens, output: result.outputTokens },
  };

  log.designs.push(entry);
  log.stats.totalGenerations++;
  if (buildResult.success) {
    log.stats.totalSuccesses++;
    if (!log.stats.archetypesUsed.includes(archetype.id)) {
      log.stats.archetypesUsed.push(archetype.id);
    }
  } else {
    log.stats.totalFailures++;
  }
  writeLog(log);

  // Write design name for commit message
  fs.writeFileSync(DESIGN_NAME_PATH, result.designName);

  if (!buildResult.success) {
    console.error("\n=== GENERATION FAILED: Build did not pass after retry ===");
    console.error("Previous version remains deployed.");
    process.exit(1);
  }

  console.log(`\n=== SUCCESS: "${result.designName}" generated and validated! ===`);
  process.exit(0);
}

main().catch((e) => {
  console.error("Fatal error:", e);
  process.exit(1);
});
