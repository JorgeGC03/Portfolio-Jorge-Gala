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

const BATCH_1_FILES = [
  "app/page.tsx",
  "app/globals.css",
  "components/sections/Header.tsx",
  "components/sections/BackgroundEffects.tsx",
];

const BATCH_2_FILES = [
  "components/sections/HeroSection.tsx",
  "components/sections/AboutSection.tsx",
  "components/sections/SkillsSection.tsx",
  "components/sections/FooterFixed.tsx",
];

const ALL_FILES = [...BATCH_1_FILES, ...BATCH_2_FILES];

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

  return pool[Math.floor(Math.random() * pool.length)];
}

function getRecentDesigns(log: DesignLog, count: number = 5): DesignLogEntry[] {
  return log.designs.filter((d) => d.buildSuccess).slice(-count);
}

function parseJsonResponse(text: string): any {
  let jsonText = text.trim();

  // Strip markdown code fences if present
  if (jsonText.startsWith("```")) {
    jsonText = jsonText.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
  }

  try {
    return JSON.parse(jsonText);
  } catch (e) {
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error(`Failed to parse JSON: ${(e as Error).message}\nStart: ${jsonText.substring(0, 300)}`);
  }
}

async function callClaudeBatch(
  client: Anthropic,
  systemPrompt: string,
  userPrompt: string,
): Promise<{ files: Record<string, string>; designName: string; designDescription: string; inputTokens: number; outputTokens: number }> {
  console.log("  Calling Claude API...");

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

  const parsed = parseJsonResponse(textBlock.text);

  return {
    files: parsed.files || {},
    designName: parsed.designName || "",
    designDescription: parsed.designDescription || "",
    inputTokens: response.usage?.input_tokens || 0,
    outputTokens: response.usage?.output_tokens || 0,
  };
}

function buildBatch1Prompt(archetype: DesignArchetype, recentDesigns: DesignLogEntry[]): string {
  const basePrompt = buildUserPrompt(archetype, recentDesigns);
  return `${basePrompt}

## IMPORTANT: THIS IS BATCH 1 OF 2

Generate ONLY these 4 files in this batch:
1. app/page.tsx — The main page that imports and renders ALL sections
2. app/globals.css — All custom CSS, animations, keyframes, variables
3. components/sections/Header.tsx — Navigation header
4. components/sections/BackgroundEffects.tsx — Background visual effects

The other 4 section components (HeroSection, AboutSection, SkillsSection, FooterFixed) will be generated in a separate batch — just make sure page.tsx imports them correctly.

Return JSON:
{
  "designName": "short creative name",
  "designDescription": "one sentence aesthetic description",
  "files": {
    "app/page.tsx": "complete file content",
    "app/globals.css": "complete file content",
    "components/sections/Header.tsx": "complete file content",
    "components/sections/BackgroundEffects.tsx": "complete file content"
  }
}`;
}

function buildBatch2Prompt(
  archetype: DesignArchetype,
  designName: string,
  designDescription: string,
  pageTsx: string,
  globalsCss: string,
): string {
  return `## BATCH 2 OF 2 — Continue the "${designName}" design

Design description: ${designDescription}
Archetype: ${archetype.name} — ${archetype.description}
Color palette: ${archetype.colorPalette}
Animation style: ${archetype.animationStyle}

In Batch 1, these files were already generated:

### app/page.tsx (already generated — your components must match these imports):
\`\`\`tsx
${pageTsx}
\`\`\`

### app/globals.css (already generated — you can use these CSS classes):
\`\`\`css
${globalsCss}
\`\`\`

## NOW generate these 4 remaining section components:

1. **components/sections/HeroSection.tsx** — Hero/landing section with profile image, name, title, description. MUST use \`<Image src="/JorgeGala.png" alt="Jorge Gala" width={...} height={...} />\` and import personalInfo from "@/data/personal".
2. **components/sections/AboutSection.tsx** — About section showing personalInfo.longDescription, location, languages. Import personalInfo from "@/data/personal".
3. **components/sections/SkillsSection.tsx** — Skills display. Import skills from "@/data/skills". Skills object has keys: frontend, backend, tools, soft. Each Skill has: name, icon (render as <skill.icon />), color, bgColor.
4. **components/sections/FooterFixed.tsx** — Footer with links to GitHub (personalInfo.githubUrl), LinkedIn (personalInfo.linkedin), email (personalInfo.email), download link for "/carta-recomendacion.pdf", and copyright "© 2025 {personalInfo.name}".

## CRITICAL DATA TYPE RULES — BUILD WILL FAIL IF YOU IGNORE THESE:
- personalInfo.description is a STRING → render as: \`<p>{personalInfo.description}</p>\`
- personalInfo.longDescription is a STRING → render as: \`<p>{personalInfo.longDescription}</p>\`
- personalInfo.languages is a string[] → render as: \`{personalInfo.languages.map(lang => ...)}\`
- experience[].description is a string[] → render as: \`{exp.description.map(item => ...)}\`
- projects[].description is a STRING → render as: \`<p>{project.description}</p>\`
- NEVER call .map() on a string. NEVER call .split() on personalInfo.longDescription or personalInfo.description.

Each file MUST start with "use client" and use named exports matching what page.tsx imports.
All must match the "${designName}" aesthetic perfectly.

Return JSON:
{
  "files": {
    "components/sections/HeroSection.tsx": "complete file content",
    "components/sections/AboutSection.tsx": "complete file content",
    "components/sections/SkillsSection.tsx": "complete file content",
    "components/sections/FooterFixed.tsx": "complete file content"
  }
}`;
}

/**
 * Post-process generated files to fix common AI mistakes:
 * - .map() called on string fields (longDescription, description on personalInfo/projects)
 */
function postProcessFiles(files: Record<string, string>): Record<string, string> {
  const processed: Record<string, string> = {};
  let fixCount = 0;

  for (const [filePath, content] of Object.entries(files)) {
    let fixed = content;

    // Fix: personalInfo.longDescription.map(...) → just render the string
    // Match patterns like: personalInfo.longDescription.map( or .split(
    fixed = fixed.replace(
      /personalInfo\.longDescription\.(?:map|split)\s*\([^)]*\)\.(?:map\s*\([^)]*(?:\([^)]*\)[^)]*)*\))?/g,
      (match) => {
        fixCount++;
        console.log(`    [AutoFix] Replaced bad .map()/.split() on longDescription in ${filePath}`);
        return "personalInfo.longDescription";
      }
    );

    // Fix: personalInfo.description.map(...)
    fixed = fixed.replace(
      /personalInfo\.description\.(?:map|split)\s*\([^)]*\)\.(?:map\s*\([^)]*(?:\([^)]*\)[^)]*)*\))?/g,
      (match) => {
        fixCount++;
        console.log(`    [AutoFix] Replaced bad .map()/.split() on description in ${filePath}`);
        return "personalInfo.description";
      }
    );

    // Fix: project.description.map(...) — project.description is a string
    fixed = fixed.replace(
      /project\.description\.(?:map|split)\s*\([^)]*\)/g,
      (match) => {
        fixCount++;
        console.log(`    [AutoFix] Replaced bad .map()/.split() on project.description in ${filePath}`);
        return "project.description";
      }
    );

    processed[filePath] = fixed;
  }

  if (fixCount > 0) {
    console.log(`    [AutoFix] Applied ${fixCount} automatic fixes`);
  }

  return processed;
}

function writeFiles(files: Record<string, string>): void {
  for (const [relativePath, content] of Object.entries(files)) {
    const fullPath = path.join(ROOT, relativePath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(fullPath, content);
    console.log(`    Written: ${relativePath}`);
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

async function generateFull(
  client: Anthropic,
  archetype: DesignArchetype,
  recentDesigns: DesignLogEntry[],
  extraContext?: string,
): Promise<{ files: Record<string, string>; designName: string; designDescription: string; totalInput: number; totalOutput: number }> {
  const systemPrompt = buildSystemPrompt();

  // Batch 1: page.tsx, globals.css, Header, BackgroundEffects
  let batch1Prompt = buildBatch1Prompt(archetype, recentDesigns);
  if (extraContext) {
    batch1Prompt += `\n\n## BUILD ERROR FROM PREVIOUS ATTEMPT — FIX THESE:\n\`\`\`\n${extraContext.substring(0, 2000)}\n\`\`\``;
  }

  console.log("\n[Batch 1/2] Generating page.tsx, globals.css, Header, BackgroundEffects...");
  const batch1 = await callClaudeBatch(client, systemPrompt, batch1Prompt);

  for (const f of BATCH_1_FILES) {
    if (!batch1.files[f]) {
      throw new Error(`Batch 1 missing file: ${f}`);
    }
  }

  console.log(`  Design: "${batch1.designName}"`);
  console.log(`  Tokens: ${batch1.inputTokens} in / ${batch1.outputTokens} out`);

  // Batch 2: HeroSection, AboutSection, SkillsSection, FooterFixed
  const batch2Prompt = buildBatch2Prompt(
    archetype,
    batch1.designName,
    batch1.designDescription,
    batch1.files["app/page.tsx"],
    batch1.files["app/globals.css"],
  );

  console.log("\n[Batch 2/2] Generating HeroSection, AboutSection, SkillsSection, FooterFixed...");
  const batch2 = await callClaudeBatch(client, systemPrompt, batch2Prompt);

  for (const f of BATCH_2_FILES) {
    if (!batch2.files[f]) {
      throw new Error(`Batch 2 missing file: ${f}`);
    }
  }

  console.log(`  Tokens: ${batch2.inputTokens} in / ${batch2.outputTokens} out`);

  return {
    files: { ...batch1.files, ...batch2.files },
    designName: batch1.designName,
    designDescription: batch1.designDescription,
    totalInput: batch1.inputTokens + batch2.inputTokens,
    totalOutput: batch1.outputTokens + batch2.outputTokens,
  };
}

async function main() {
  console.log("=== Portfolio Auto-Regeneration ===");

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

  let result: Awaited<ReturnType<typeof generateFull>>;
  let retryNeeded = false;

  // First attempt
  try {
    result = await generateFull(client, archetype, recentDesigns);
  } catch (e) {
    console.error(`Generation failed: ${(e as Error).message}`);
    process.exit(1);
  }

  console.log(`\nTotal tokens: ${result.totalInput} in / ${result.totalOutput} out`);

  // Post-process, write files and validate
  console.log("\nPost-processing and writing generated files...");
  result.files = postProcessFiles(result.files);
  writeFiles(result.files);

  let buildResult = runBuild();

  // Retry once if build failed
  if (!buildResult.success) {
    retryNeeded = true;
    console.log("\n=== First build failed, retrying with error feedback... ===\n");

    try {
      const retryResult = await generateFull(client, archetype, recentDesigns, buildResult.output);

      console.log("\nPost-processing and writing retry files...");
      retryResult.files = postProcessFiles(retryResult.files);
      writeFiles(retryResult.files);

      result = {
        ...retryResult,
        totalInput: result.totalInput + retryResult.totalInput,
        totalOutput: result.totalOutput + retryResult.totalOutput,
      };

      buildResult = runBuild();
    } catch (e) {
      console.error(`Retry failed: ${(e as Error).message}`);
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
    tokensUsed: { input: result.totalInput, output: result.totalOutput },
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
