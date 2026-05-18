# For AGENTS

this is a svelte 5 + vite + tailwind + shadcn-ui + ts + bun template.

always modify project with bun, never use npm or pnpm.

the components are located in svelte-vite-template/src/components.
use docs from these sites:
https://shadcn-svelte.com/docs
https://sv-animations.vercel.app/

dont guess, always use these docs to modify the project.


you wouldnt need to add any components because every components is already installed


always read colors.md for preconfigured tailwindcss colors or modify layout.css if needed to change the design but always make sure matches projects theme and goal.

always rename the project name in package.json to the project name, same for project description.

always use recommended modules for the any project with this template, e.g. for images enhanced-img, for animation svelte-motion etc always use best one according to project need.

rules:
1. No Emoji or fancy stuff
2. Clean Code
3. Readable Code
4. Maintainable Code
5. Don't use any external UI library other than shadcn-ui
6. No Comments in Code comments makes code ugly
7. Don't use any external icon library other than lucide-svelte
8. If any iconn is missing replace it with text based icon e.g. uppercase letter
9. Always use recommended modules for the any project with this template, e.g. for images sveltejs/enhanced-img, for animation svelte-motion etc always use best one according to project need.
10. Always try to make static things static turn off ssr for them as well use ssr efficiently for dynamic things or any server actions.
11. Always use bun for package management.
12. Make sure that everything works builds runs smoothly and efficiently in dev env as well as production env. using commands `bun run dev` and `bun run build` respectively and check console for errors.
13. Make sure site is secure and there is no backdoor or unauthorized access, at any cost. never insert any code that can make the site vulnerable.