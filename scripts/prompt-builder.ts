import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import type { DesignArchetype } from "./archetypes";

interface DesignLogEntry {
  date: string;
  archetypeId: string;
  designName: string;
  designDescription: string;
}

interface DesignLog {
  designs: DesignLogEntry[];
}

const __filename_esm = fileURLToPath(import.meta.url);
const __dirname_esm = path.dirname(__filename_esm);
const ROOT = path.resolve(__dirname_esm, "..");

function readFileContent(relativePath: string): string {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf-8");
}

export function buildSystemPrompt(): string {
  return `You are an elite frontend developer and creative designer. Your job is to generate a COMPLETE, UNIQUE, and VISUALLY STUNNING portfolio website using React, Next.js, Tailwind CSS, and Framer Motion.

You must produce exactly 8 files as a JSON object. Every file must be complete, valid TypeScript/TSX, and ready to compile.

## STRICT CONSTRAINTS (violating ANY of these will cause a build failure):

### Imports Whitelist
You may ONLY import from these modules — no others:
- "react" (useState, useRef, useEffect, etc.)
- "framer-motion" (motion, AnimatePresence, useScroll, useTransform, etc.)
- "lucide-react" (ANY icon from lucide-react)
- "next/image" (Image component)
- "@formspree/react" (useForm)
- "@/components/ui/button" (Button)
- "@/components/ui/input" (Input)
- "@/components/ui/textarea" (Textarea)
- "@/data/personal" (personalInfo)
- "@/data/skills" (skills)
- "@/data/projects" (projects)
- "@/data/experience" (experience)
- "@/types/portfolio.types" (Skill, SkillCategory, Project, Experience, PersonalInfo)

DO NOT import from any other module. No next/font, no next/link, no recharts, no external libraries.

### Component Rules
1. EVERY .tsx file must start with "use client" as the very first line (in quotes).
2. app/page.tsx must have a default export: \`export default function Portfolio() { ... }\`
3. All section components must be named exports: \`export function ComponentName() { ... }\` or \`export const ComponentName = () => { ... }\`
4. app/page.tsx MUST import and render ALL sections: Header, HeroSection, AboutSection, experience section, SkillsSection, projects section, contact section, Footer.
5. app/page.tsx MUST import ALL data: personalInfo, skills, projects, experience.
6. Experience and Projects sections can be inline in page.tsx or in separate components — your choice.

### Data Rules — PAY VERY CLOSE ATTENTION TO TYPES
7. ALL personal data must come from the data file imports. NEVER hardcode names, titles, descriptions, skills, projects, or experience.
8. When rendering skills, the \`icon\` property of each Skill is a React component (LucideIcon). Render it as: \`<skill.icon className="..." />\`
9. The skills object has keys: frontend, backend, tools, soft. Each value is Skill[] with properties: name, icon, color, bgColor.
10. Experience items have: title, company, period, location, description (string[] — use .map()), tech (string[] — use .map()).
11. Projects have: title, description (string — NOT array), tech (string[] — use .map()), github? (string), company, year, stars? (number).
12. CRITICAL — personalInfo field types:
    - personalInfo.name → string (render directly)
    - personalInfo.title → string (render directly)
    - personalInfo.description → string (render directly, do NOT use .map())
    - personalInfo.longDescription → string (render directly, do NOT use .map())
    - personalInfo.location → string
    - personalInfo.languages → string[] (this one IS an array, use .map())
    - personalInfo.email, personalInfo.linkedin, personalInfo.githubUrl, personalInfo.github → all strings
    NEVER call .map() or .split() on personalInfo.description or personalInfo.longDescription — they are plain strings.

### Contact Form Rules
13. The contact form MUST use \`useForm\` from "@formspree/react": \`const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "xldndvle")\`
14. Form inputs MUST have name attributes: "name", "email", "message".
15. Show loading state when state.submitting is true.
16. Show success message when state.succeeded is true.

### Visual/Layout Rules
17. The profile image MUST use: \`<Image src="/JorgeGala.png" alt="Jorge Gala" width={...} height={...} />\`
18. Section IDs MUST be exactly: "inicio", "sobre-mi", "experiencia", "habilidades", "proyectos", "contacto"
19. Navigation links must correspond to these section IDs using href="#id".
20. The site MUST be fully responsive (works on mobile, tablet, desktop).
21. Include a link to download "/carta-recomendacion.pdf".
22. Footer must include: © 2025 {personalInfo.name}
23. Links to GitHub (personalInfo.githubUrl), LinkedIn (personalInfo.linkedin), and email (personalInfo.email) must work.

### CSS Rules
24. globals.css should contain @tailwind base/components/utilities directives, plus any custom CSS, @keyframes, CSS variables.
25. You may use ANY Tailwind CSS classes freely.
26. Custom CSS classes defined in globals.css can be used in components.
27. Make the CSS creative and unique — custom animations, gradients, effects that match the design archetype.

### Quality Standards
27. The design should look like it was crafted by a top creative agency — not a generic template.
28. Every section must feel cohesive with the chosen design archetype.
29. Use creative, unexpected layouts — avoid generic card grids when possible.
30. Animations should enhance the experience, not distract.
31. The page should tell a visual story as the user scrolls.

## OUTPUT FORMAT

Return ONLY a valid JSON object (no markdown code fences, no explanation before or after).
The exact structure will be specified in each batch prompt.
Keep code concise but complete — avoid unnecessary comments or overly verbose JSX.`;
}

export function buildUserPrompt(archetype: DesignArchetype, recentDesigns: DesignLogEntry[]): string {
  const typesContent = readFileContent("types/portfolio.types.ts");
  const personalContent = readFileContent("data/personal.ts");
  const skillsContent = readFileContent("data/skills.ts");
  const experienceContent = readFileContent("data/experience.ts");
  const projectsContent = readFileContent("data/projects.ts");

  const recentDesignsText = recentDesigns.length > 0
    ? recentDesigns.map(d => `- "${d.designName}": ${d.designDescription} (archetype: ${d.archetypeId})`).join("\n")
    : "None yet — this is the first generation!";

  return `## TODAY'S DESIGN ARCHETYPE: ${archetype.name}

${archetype.description}

**Color palette:** ${archetype.colorPalette}
**Layout approach:** ${archetype.layoutStyle}
**Animation style:** ${archetype.animationStyle}

---

## TYPE DEFINITIONS (these are the exact TypeScript interfaces your code must work with):

\`\`\`typescript
${typesContent}
\`\`\`

## DATA FILES (for reference — import these, don't copy the values):

### data/personal.ts
\`\`\`typescript
${personalContent}
\`\`\`

### data/skills.ts
\`\`\`typescript
${skillsContent}
\`\`\`

### data/experience.ts
\`\`\`typescript
${experienceContent}
\`\`\`

### data/projects.ts
\`\`\`typescript
${projectsContent}
\`\`\`

---

## RECENT DESIGNS TO AVOID (do NOT repeat these aesthetics, make something COMPLETELY different):

${recentDesignsText}

---

## FINAL REMINDERS
- Be bold and creative with the ${archetype.name} theme
- Make it memorable — someone should visit and think "wow, I've never seen a portfolio like this"
- Every pixel should serve the ${archetype.name} aesthetic
- The code must compile and run without errors
- Keep code concise: avoid unnecessary comments, use Tailwind classes instead of verbose CSS when possible`;
}
