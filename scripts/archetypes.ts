export interface DesignArchetype {
  id: string;
  name: string;
  description: string;
  colorPalette: string;
  layoutStyle: string;
  animationStyle: string;
}

export const archetypes: DesignArchetype[] = [
  {
    id: "cyberpunk-neon",
    name: "Cyberpunk Neon",
    description: "Dark background with neon cyan/magenta glows, scanlines, glitch effects, monospace fonts. Futuristic hacker aesthetic with pulsing neon circuit traces.",
    colorPalette: "black, cyan (#00ffff), magenta (#ff00ff), electric blue",
    layoutStyle: "single-column with floating neon-bordered cards, asymmetric grid",
    animationStyle: "glitch, flicker, neon pulse, scanline sweep"
  },
  {
    id: "ubuntu-terminal",
    name: "Ubuntu Terminal",
    description: "Looks like an Ubuntu/Linux terminal. Green-on-black or amber-on-black text, command prompt style navigation, sections appear as terminal output with $ prompts. Top bar mimics a real terminal window.",
    colorPalette: "black (#300a24), green (#00ff00), orange terminal header (#e95420), white text",
    layoutStyle: "full-width terminal window with scrolling output, monospace everything",
    animationStyle: "typewriter text reveal, blinking cursor, command execution delays"
  },
  {
    id: "minimalist-swiss",
    name: "Swiss Minimalist Design",
    description: "Clean white space, strong grid system, Helvetica-style typography, red accents, Bauhaus-inspired geometric shapes. International Typographic Style.",
    colorPalette: "white, black, red (#ff0000), light gray",
    layoutStyle: "strict grid system, asymmetric layouts, generous whitespace, large typography",
    animationStyle: "subtle fade-ins, clean slide transitions, no excessive motion"
  },
  {
    id: "retro-vaporwave",
    name: "Vaporwave / Retrowave",
    description: "Pink/purple gradients, sunset colors, retro wireframe grid floor, 80s aesthetic, geometric shapes, palm trees silhouettes, chrome text effects.",
    colorPalette: "hot pink (#ff71ce), purple (#b967ff), teal (#01cdfe), sunset orange (#ff6600), black",
    layoutStyle: "centered content with retro grid perspective background, large floating elements",
    animationStyle: "floating, slow pulsing, parallax scroll, chrome text shimmer"
  },
  {
    id: "glassmorphism-3d",
    name: "3D Glassmorphism",
    description: "Frosted glass cards with backdrop-blur, 3D transforms on hover, layered depth, colorful gradient blobs behind glass panels.",
    colorPalette: "translucent whites, purple (#7c3aed), blue (#3b82f6), pink (#ec4899) gradient blobs on dark",
    layoutStyle: "overlapping frosted glass cards with depth and perspective, floating layers",
    animationStyle: "3D rotate on hover, parallax scroll, floating blobs, glass shimmer"
  },
  {
    id: "newspaper-editorial",
    name: "Newspaper Editorial",
    description: "Multi-column newspaper layout, serif fonts (Georgia/Times), ruled lines, masthead header, monochrome with spot color. Feels like reading The New York Times.",
    colorPalette: "cream (#faf8f0), black, dark red (#8b0000) accent, gray rules",
    layoutStyle: "multi-column CSS grid mimicking newspaper columns, drop caps, pull quotes",
    animationStyle: "fade-in-up on scroll, minimal and elegant"
  },
  {
    id: "nature-organic",
    name: "Nature & Organic",
    description: "Earth tones, organic blob shapes, leaf/plant decorative SVG motifs, rounded corners everywhere, warm inviting feel like a botanical garden.",
    colorPalette: "forest green (#2d5016), warm brown (#8b6914), cream (#f5f0e1), moss (#6b8e23), terracotta",
    layoutStyle: "flowing organic shapes as section dividers, asymmetric card layouts, rounded blobs",
    animationStyle: "gentle sway, grow-in animations, nature-inspired leaf floating"
  },
  {
    id: "pixel-art-retro",
    name: "Pixel Art / 8-Bit Retro",
    description: "Pixel art aesthetic, 8-bit style borders and decorations, retro game UI feel, pixelated fonts, NES/SNES color palette.",
    colorPalette: "navy (#0f0f23), green (#00cc00), gold (#ffcc00), red (#cc0000), white",
    layoutStyle: "bordered boxes with pixel-perfect edges, game-UI inspired layout, grid-based",
    animationStyle: "frame-by-frame pixel animations, blink, step transitions (no smooth easing)"
  },
  {
    id: "brutalist-web",
    name: "Brutalist Web Design",
    description: "Raw, unpolished, intentionally rough. Bold system fonts, harsh borders, no rounded corners, exposed grid, anti-design aesthetic. Think craigslist meets art gallery.",
    colorPalette: "white, black, raw yellow (#ffff00), electric blue (#0000ff)",
    layoutStyle: "broken grid, overlapping elements, raw HTML feel, no padding consistency",
    animationStyle: "jarring transitions, no smooth easing, instant state changes, shake on hover"
  },
  {
    id: "comic-book",
    name: "Comic Book / Pop Art",
    description: "Bold comic-style borders, halftone dot patterns, speech bubbles for text, POW/BAM style accents, bold primary colors, Lichtenstein-inspired.",
    colorPalette: "primary red (#ff0000), blue (#0066ff), yellow (#ffdd00), black, white with halftone",
    layoutStyle: "comic panel grid layout, speech bubbles, bold thick borders, angled sections",
    animationStyle: "pop-in with scale bounce, shake, comic-style zoom effects"
  },
  {
    id: "windows-95",
    name: "Windows 95 / Retro OS",
    description: "Mimics Windows 95 desktop. Gray window frames, title bars with minimize/maximize/close buttons, Start menu navigation, pixel borders, system font.",
    colorPalette: "teal desktop (#008080), gray (#c0c0c0), navy title bar (#000080), white, black",
    layoutStyle: "draggable-looking windows on a desktop, taskbar at bottom, start menu navigation",
    animationStyle: "window open/close, minimize to taskbar, classic cursor effects"
  },
  {
    id: "space-galaxy",
    name: "Space & Galaxy",
    description: "Deep space background with stars, nebula gradients, floating astronaut/planet decorations, cosmic feel, sci-fi typography.",
    colorPalette: "deep black (#0a0a2e), purple nebula (#4a0e78), blue (#1a237e), star white, gold accents",
    layoutStyle: "full-bleed space background, floating cards like planets, orbital layouts",
    animationStyle: "twinkling stars, floating/orbiting elements, parallax depth, subtle glow pulse"
  },
  {
    id: "japanese-zen",
    name: "Japanese Zen / Wabi-Sabi",
    description: "Minimalist Japanese aesthetic. Lots of empty space, ink brush stroke decorations, muted earthy colors, asymmetric balance, kanji-inspired layout rhythm.",
    colorPalette: "off-white (#f7f3e9), sumi black (#2c2c2c), vermillion (#d4453b), sage (#7d8471)",
    layoutStyle: "extreme whitespace, asymmetric balance, vertical text accents, ink-wash borders",
    animationStyle: "zen-like slow reveals, brush stroke drawing animations, gentle fade"
  },
  {
    id: "matrix-rain",
    name: "Matrix Digital Rain",
    description: "The Matrix inspired. Falling green code rain background, monospace green text, dark terminal aesthetic, everything feels like you're inside the Matrix.",
    colorPalette: "pure black, matrix green (#00ff41), dark green (#003b00), white highlights",
    layoutStyle: "single column overlaid on code rain, translucent dark panels, monospace everywhere",
    animationStyle: "falling character rain, text decode/scramble reveals, glitch"
  },
  {
    id: "art-deco",
    name: "Art Deco / Gatsby",
    description: "1920s Art Deco luxury. Gold geometric patterns, fan/sunburst motifs, elegant serif fonts, black and gold palette, Great Gatsby aesthetic.",
    colorPalette: "black (#1a1a2e), gold (#d4af37), cream (#f5f0dc), deep navy (#16213e)",
    layoutStyle: "symmetrical layouts, geometric borders and dividers, ornamental frames",
    animationStyle: "elegant fade-ins, gold shimmer effects, subtle geometric pattern reveals"
  },
  {
    id: "neumorphism",
    name: "Neumorphism / Soft UI",
    description: "Soft extruded UI elements, subtle shadows creating 3D depth on a flat surface, monochromatic with soft pastels, tactile feel.",
    colorPalette: "soft gray (#e0e5ec), slightly darker shadows, slightly lighter highlights, blue accent (#4a90d9)",
    layoutStyle: "rounded soft-shadow cards that look pressed into or extruded from the background",
    animationStyle: "pressed/unpressed state transitions, soft bounce, subtle shadow shifts"
  },
  {
    id: "dark-academia",
    name: "Dark Academia",
    description: "Scholarly, vintage, intellectual. Dark brown/burgundy tones, serif fonts, old book textures, classical references, university library aesthetic.",
    colorPalette: "dark brown (#3c2415), burgundy (#800020), cream parchment (#f4e9d8), gold (#c5a55a)",
    layoutStyle: "book-like layout with margins, chapter-style sections, pull quotes, ornamental rules",
    animationStyle: "page-turn effects, gentle fade-ins, ink-spread reveals"
  },
  {
    id: "y2k-web",
    name: "Y2K Web / Early Internet",
    description: "Early 2000s web aesthetic. Bright colors, star decorations, bubble/aqua buttons, gradient everything, playful and nostalgic. MySpace/GeoCities energy.",
    colorPalette: "hot pink (#ff69b4), lime green (#32cd32), electric blue (#4169e1), purple, yellow stars",
    layoutStyle: "centered layout with decorative borders, star/sparkle decorations, rounded bubbly shapes",
    animationStyle: "sparkle/twinkle effects, bouncy entrances, rotating stars, marquee-style scrolling"
  },
  {
    id: "hand-drawn-sketch",
    name: "Hand-Drawn Sketch",
    description: "Everything looks hand-drawn on paper. Rough sketchy borders, pencil/pen style lines, notebook paper background, doodle decorations.",
    colorPalette: "paper white (#fafaf8), pencil gray (#444), blue pen (#2563eb), red pen (#dc2626), yellow highlight",
    layoutStyle: "notebook-paper lined background, sketchy card borders, handwritten-style heading emphasis",
    animationStyle: "drawing/sketching reveal animations, scribble effects, hand-drawn line drawing"
  },
  {
    id: "steampunk",
    name: "Steampunk",
    description: "Victorian industrial aesthetic. Copper/brass metallic textures, gears and cogs decorative elements, aged parchment, ornate borders, industrial fonts.",
    colorPalette: "copper (#b87333), brass (#c9a227), dark leather (#3c1518), aged paper (#d4c5a9), iron (#44403c)",
    layoutStyle: "ornate frames, gear/cog decorative borders, metal-plate styled cards, riveted panels",
    animationStyle: "gear rotation, steam puff effects, mechanical transitions, brass shimmer"
  },
  {
    id: "holographic",
    name: "Holographic / Iridescent",
    description: "Rainbow iridescent gradients, holographic card effects, prismatic light reflections, futuristic but colorful, shiny and eye-catching.",
    colorPalette: "shifting rainbow gradients, iridescent pink-blue-green, white, black accents",
    layoutStyle: "clean modern layout with holographic gradient cards, floating prismatic elements",
    animationStyle: "color-shifting gradients on mousemove, prismatic light sweep, shimmer effects"
  },
  {
    id: "memphis-design",
    name: "Memphis Design / 80s Memphis",
    description: "Bold geometric shapes (triangles, squiggles, dots), clashing bright colors, playful post-modern aesthetic from the Memphis Group.",
    colorPalette: "bright pink (#ff6b9d), yellow (#ffd93d), blue (#6bcb77), mint (#4d96ff), black, white",
    layoutStyle: "asymmetric with scattered geometric decorations, bold borders, playful arrangement",
    animationStyle: "bouncy entrances, rotating shapes, playful wiggle, pop-in effects"
  },
  {
    id: "blueprint-technical",
    name: "Blueprint / Technical Drawing",
    description: "Blue engineering blueprint aesthetic. White technical lines on blue background, grid paper, dimension lines, technical font, engineering diagram style.",
    colorPalette: "blueprint blue (#1a3a5c), white lines, light blue grid (#4a7fb5), red dimension markers",
    layoutStyle: "grid paper background, technical drawing borders, dimension lines connecting sections",
    animationStyle: "line-drawing reveals, technical measurement animations, grid snap"
  },
  {
    id: "underwater-aquatic",
    name: "Underwater / Aquatic",
    description: "Deep ocean feel. Blue-green gradients, bubble effects, coral and seaweed decorative elements, flowing organic shapes, bioluminescent accents.",
    colorPalette: "deep ocean (#0c2461), teal (#0abde3), aqua (#48dbfb), coral (#ff6348), bioluminescent cyan",
    layoutStyle: "flowing wave section dividers, bubble decorations, coral-like card shapes, organic",
    animationStyle: "floating bubbles, gentle wave motion, flowing seaweed sway, bioluminescent pulse"
  },
  {
    id: "synthwave-sunset",
    name: "Synthwave Sunset",
    description: "Outrun/synthwave aesthetic. Sunset gradient sky, retro sun, wireframe mountains, palm tree silhouettes, chrome/neon typography, 80s retro-futurism.",
    colorPalette: "sunset orange (#ff6a00) to magenta (#ee5a24) to purple (#6c5ce7), neon cyan lines, black",
    layoutStyle: "horizontal sunset gradient backdrop, wireframe terrain, chrome text headers, neon borders",
    animationStyle: "sun pulsing, wireframe terrain scroll, neon text flicker, retro scan lines"
  },
  {
    id: "isometric-3d",
    name: "Isometric 3D World",
    description: "Isometric perspective design. Cards and elements appear as 3D isometric blocks/buildings, creating a tiny city-like layout of portfolio sections.",
    colorPalette: "sky blue (#87ceeb), grass green (#66bb6a), warm gray blocks, bright accent doors/windows",
    layoutStyle: "isometric grid, elements styled as 3D blocks/buildings, city-map overview feel",
    animationStyle: "isometric block build-up, pop-in construction, subtle float/bob"
  },
  {
    id: "magazine-fashion",
    name: "Fashion Magazine",
    description: "High-fashion editorial style. Large hero images, elegant thin serif fonts, lots of whitespace, sophisticated minimal palette, Vogue/Harper's Bazaar aesthetic.",
    colorPalette: "white, black, blush pink (#f5c6c6), gold (#c8a951), charcoal",
    layoutStyle: "full-bleed hero sections, elegant two-column layouts, oversized typography, editorial grid",
    animationStyle: "smooth parallax, elegant slow fade-ins, sophisticated scroll-linked reveals"
  },
  {
    id: "nord-arctic",
    name: "Nord / Arctic Theme",
    description: "Nord color palette inspired. Cool blue-gray tones, arctic feel, clean and calm, subtle aurora borealis accents, Scandinavian design simplicity.",
    colorPalette: "polar night (#2e3440), snow (#eceff4), frost blue (#88c0d0), aurora green (#a3be8c), aurora purple (#b48ead)",
    layoutStyle: "clean card-based layout, generous spacing, subtle rounded corners, calm and ordered",
    animationStyle: "gentle aurora shimmer, soft fade-ins, calm transitions, subtle glow"
  },
  {
    id: "dracula-gothic",
    name: "Dracula / Gothic Dark",
    description: "Dracula color scheme with gothic undertones. Dark background, vibrant syntax-highlight-style accent colors, bat/gothic decorative touches, elegant dark theme.",
    colorPalette: "background (#282a36), purple (#bd93f9), green (#50fa7b), pink (#ff79c6), cyan (#8be9fd), orange (#ffb86c)",
    layoutStyle: "dark elegant cards with vibrant colored borders/accents, syntax-highlight inspired tags",
    animationStyle: "smooth dark reveals, color accent pulse, elegant hover transitions"
  },
  {
    id: "origami-paper",
    name: "Origami / Paper Craft",
    description: "Paper folding aesthetic. Layered paper textures, subtle shadows creating paper depth, origami-style geometric folds, pastel colors, craft-like feel.",
    colorPalette: "soft paper whites, pastel blue (#a8d8ea), pastel pink (#ffc8dd), pastel yellow (#fdfd96), shadow gray",
    layoutStyle: "layered paper cards with fold effects, triangular geometric accents, paper-stack depth",
    animationStyle: "paper unfold reveals, subtle shadow shifts, gentle paper flutter, fold transitions"
  },
  {
    id: "cyberpunk-2077",
    name: "Cyberpunk 2077 UI",
    description: "Inspired by Cyberpunk 2077 game UI. Yellow accent on dark, glitchy interface elements, hexagonal shapes, futuristic HUD-style layout, danger/warning aesthetics.",
    colorPalette: "near-black (#1a1a2e), cyber yellow (#fcee09), red warning (#ff003c), ice blue (#00f0ff)",
    layoutStyle: "HUD-style interface panels, hexagonal section frames, warning stripe accents, data readouts",
    animationStyle: "HUD scan lines, data stream effects, warning flashes, glitch distortion"
  },
  {
    id: "terminal-hacker",
    name: "Hacker Terminal / CLI",
    description: "Pure terminal aesthetic. Green phosphor text on black, everything looks like a CLI application. Sections are 'commands', skills are 'installed packages', ASCII art headers.",
    colorPalette: "pure black, phosphor green (#33ff33), amber (#ffb000) for warnings, white for highlights",
    layoutStyle: "monospace single-column terminal, ASCII borders and dividers, CLI-style command outputs",
    animationStyle: "typewriter character-by-character reveal, cursor blink, command execution feel"
  },
  {
    id: "pastel-kawaii",
    name: "Pastel Kawaii / Cute",
    description: "Soft pastel colors, kawaii/cute aesthetic, rounded bubbly shapes, cloud and star decorations, playful and friendly, Sanrio-inspired.",
    colorPalette: "pastel pink (#ffb6c1), lavender (#e6e6fa), mint (#b5ead7), baby blue (#bde0fe), cream",
    layoutStyle: "rounded bubbly cards, cloud-shaped section dividers, star and heart decorations",
    animationStyle: "gentle bounce, sparkle effects, floating clouds, soft wiggle, heart pop-ins"
  },
  {
    id: "dashboard-analytics",
    name: "Analytics Dashboard",
    description: "Looks like a data analytics dashboard. Cards with charts, metrics displayed as KPIs, dark sidebar navigation, data-visualization aesthetic, professional SaaS feel.",
    colorPalette: "dark sidebar (#1e1e2f), card white, accent blue (#3b82f6), green (#22c55e), chart colors",
    layoutStyle: "sidebar + main content dashboard grid, metric cards, chart-style skill displays",
    animationStyle: "counter animations, chart draw-in, smooth card transitions, data loading shimmer"
  },
  {
    id: "moroccan-mosaic",
    name: "Moroccan Mosaic / Islamic Geometry",
    description: "Intricate geometric patterns inspired by Islamic art and Moroccan tiles. Zellige-style backgrounds, jewel tones, ornate geometric borders.",
    colorPalette: "deep blue (#1e3a5f), emerald (#006d5b), gold (#d4a843), burgundy (#722f37), cream",
    layoutStyle: "geometric pattern borders, tile-mosaic background sections, ornate card frames",
    animationStyle: "pattern reveal animations, tile assembly, subtle shimmer on geometric elements"
  },
];
