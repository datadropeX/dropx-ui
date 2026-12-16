import { api } from '@/lib/api';
import { getExamples } from '@/lib/examples';
import { addCommand, getBlocks, getIcons, getItems, getPropTypes, getSource, SITE_URL, usage, type Item } from '@/lib/site';

/** What an AI tool has to know before it writes code with DropX UI. */
const rules = `- Install with the shadcn CLI, never from npm: \`npx shadcn@latest add @dropx/button\`. The code lands in \`components/ui\`.
- Set the registry up once in components.json: \`"registries": { "@dropx": "${SITE_URL}/r/{name}.json" }\`. Then add the theme: \`npx shadcn@latest add @dropx/theme\`.
- Needs React 19, TypeScript and Tailwind CSS v4.
- Import from \`@/components/ui/<name>\`. Icons come from \`dropx-icons/react\`, for example \`import { Cart } from "dropx-icons/react"\`. Don't add another icon package. Colour an icon with its color prop or through its parent's text colour, not with a text class on the icon.
- Use colour tokens, not fixed colours: background, foreground, card, muted, muted-foreground, accent, border, brand, brand-2, success, warning, info, destructive. They follow dark mode.
- Depth utilities: shadow-dx-1, shadow-dx-2, shadow-dx-3, shadow-dx-inset, shadow-dx-bezel, shadow-dx-key, shadow-dx-brand, dx-glass, dx-brand-gradient, dx-beam-border.
- Pick looks with the variant and size props before writing classes. Only use values listed in the props tables.
- Use one brand or default button per view, and one beam effect per page.
- An icon button needs aria-label. An Input needs a Label. A Dialog or Sheet needs its Title.
- Toasts need one \`<Toaster />\` in the root layout.`;

/** How to get the job done without reading or writing more than needed. */
const thrift = `- Look for a block first. Use it and pass data through its props. Build from components only when no block fits.
- Read ${SITE_URL}/md/<name>.md for the few items you picked. Skip llms-full.txt; it holds every component.
- Don't open the files in components/ui to learn the props. The .md page has them in fewer tokens.
- Don't write your own button, dialog, menu or icon. Don't print installed files back.
- Install everything in one command: \`npx shadcn@latest add "@dropx/a" "@dropx/b" -y\`.`;

/** What to keep in CLAUDE.md or AGENTS.md. */
export const projectRules = `## UI

- Build the interface with DropX UI. The list is at ${SITE_URL}/llms.txt.
- Look for a block first (@dropx/product-detail, @dropx/dashboard-shell). Use components when no block fits.
- Read ${SITE_URL}/md/<name>.md before using one. Only use the props listed there. Don't open components/ui to learn them.
- Install with: npx shadcn@latest add "@dropx/<name>" -y
- Icons come from dropx-icons/react only.
- Use the variant and size props and colour tokens. No fixed hex colours.`;

/** One message that sets up a whole project. */
export const setupPrompt = `Set up DropX UI in this project. Do the steps in order and stop if one fails.

1. If this folder has no app yet, ask me for a name, then run: npx shadcn@latest init -t next -b radix -p nova -n <name>. If there is an app without components.json, run: npx shadcn@latest init
2. Connect the registry: npx shadcn@latest registry add "@dropx=${SITE_URL}/r/{name}.json"
3. Look at my colour variables and components/ui/button.tsx. If I have changed them, tell me before you replace them. Then run: npx shadcn@latest add "@dropx/theme" "@dropx/button" "@dropx/toast" "@dropx/tooltip" --overwrite -y
4. In the root layout, wrap the page in <TooltipProvider> from "@/components/ui/tooltip" and put <Toaster /> from "@/components/ui/toast" after it.
5. Add this to CLAUDE.md, or to AGENTS.md if that is the file you read:

${projectRules}

6. Run the build. Tell me what changed and what I should do next.`;

const cell = (text: string) => text.replaceAll('|', '\\|').replace(/\n/g, ' ');

/** One component as markdown: install, usage, every prop and, unless left out, every example. */
export function componentMarkdown(item: Item, level = 1, withExamples = true) {
  const h = (depth: number) => '#'.repeat(level + depth);
  const { parts, keys } = api[item.name] ?? { parts: [] };
  const out = [
    `${h(0)} ${item.title}`,
    item.description,
    `Install: \`npx shadcn@latest add @dropx/${item.name}\` or \`${addCommand(item.name)}\``,
    `${h(1)} Usage`,
    `\`\`\`tsx\n${usage[item.name] ?? ''}\n\`\`\``,
    `${h(1)} Props`,
  ];
  for (const { part, rest, props } of parts) {
    out.push(`${h(2)} ${part}`);
    if (props.length) {
      out.push(
        ['| Prop | Type | Default | What it does |', '| --- | --- | --- | --- |', ...props.map(([name, type, fallback, text]) => `| ${name} | \`${cell(type)}\` | ${cell(fallback) || 'none'} | ${cell(text)} |`)].join('\n'),
      );
    }
    if (rest) out.push(`Takes every prop of the ${rest} element.`);
  }
  if (keys) out.push(`${h(1)} Keyboard`, keys.map(([key, action]) => `- ${key}: ${action}`).join('\n'));
  const examples = withExamples ? getExamples(item.name) : [];
  if (examples.length) out.push(`${h(1)} Examples`);
  for (const { title, note, code } of examples) out.push(`${h(2)} ${title}`, note, `\`\`\`tsx\n${code}\n\`\`\``);
  return `${out.join('\n\n')}\n`;
}

const exportName = (name: string) => name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());

/** One block as markdown: what it is, its props and its icons. The code itself stays out, because the CLI installs it. */
export const blockMarkdown = (item: Item, level = 1) =>
  `${'#'.repeat(level)} ${item.title}

${item.description}

Install: \`npx shadcn@latest add @dropx/${item.name}\` or \`${addCommand(item.name)}\`

Import: \`import { ${exportName(item.name)} } from "@/components/blocks/${item.name}"\`

Props, all optional. Without them the example content shows:

\`\`\`tsx
${getPropTypes(item)}
\`\`\`

Icons it uses: ${getIcons(item).join(', ')}
`;

/** A rough count. Most models use about one token for four characters of code. */
export const tokens = (text: string) => Math.round(text.length / 4);

/** For each block: tokens to write its file by hand, and tokens to read its guide and write the import and the tag. */
export const tokenCost = (names: string[]) =>
  getBlocks().filter((item) => names.includes(item.name)).map((item) => {
    const line = `import { ${exportName(item.name)} } from "@/components/blocks/${item.name}"\n\n<${exportName(item.name)} />`;
    return { name: item.name, title: item.title, write: tokens(getSource(item)), use: tokens(blockMarkdown(item) + line) };
  });

/** The short index, in the llms.txt format. */
export function llmsIndex() {
  const items = getItems();
  return `# DropX UI

> React components with soft 3D depth and motion, for Tailwind CSS v4. A shadcn registry: the CLI copies the code into your project. MIT.

## Rules

${rules}

## Work with few tokens

${thrift}

## Components

${items.map((item) => `- [${item.title}](${SITE_URL}/md/${item.name}.md): ${item.description}`).join('\n')}

## Blocks

Whole sections. Add one with \`npx shadcn@latest add @dropx/<name>\`.

${getBlocks().map((item) => `- [${item.title}](${SITE_URL}/md/${item.name}.md): ${item.description}`).join('\n')}

## More

- [Everything in one file](${SITE_URL}/llms-full.txt): every component with props and examples
- [Registry index](${SITE_URL}/r/registry.json): for the shadcn CLI and its MCP server
- [Installation](${SITE_URL}/docs/installation/)
- [Theming](${SITE_URL}/docs/theming/)
`;
}

export function llmsFull() {
  return `# DropX UI: every component

## Rules

${rules}

${getItems().map((item) => componentMarkdown(item, 2)).join('\n')}`;
}

const prompt = (item: Item, withExamples: boolean) =>
  `Use the DropX UI ${item.title} component in my project. Follow these rules and only use the props listed.\n\n${rules}\n\n${componentMarkdown(item, 2, withExamples)}`;

/** A whole section, ready to paste into an AI chat. */
export const blockPrompt = (item: Item) =>
  `Use the DropX UI ${item.title} block in my project.

${rules}
- Blocks use DropX Icons only. Keep the icons that are there, and take every new one from \`dropx-icons/react\`. No lucide-react, no emoji, no hand-drawn svg.
- Pass my own data through the props. Don't edit the file for that.

${blockMarkdown(item, 2)}`.trim();

/** Ready to paste into an AI chat. */
export const promptFor = (item: Item) => prompt(item, true);

/** The same without the examples. Each example on the page adds its own. */
export const guideFor = (item: Item) => prompt(item, false).trim();
