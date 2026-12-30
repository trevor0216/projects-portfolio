@AGENTS.md

# Projects portfolio

A personal projects site for the repo owner, sent to recruiters. Built with Next.js and hosted on Vercel.

- If `node_modules` is missing or Node isn't installed, follow "First-time setup" in `README.md` before anything else.
- The owner may be new to React and Node. Explain what you're doing in plain language.
- Projects live in `src/data/projects.ts`, 6 at most. Use the `/add-project` skill to add, edit or remove one. Never invent projects, employers, metrics or links; ask the owner.
- The home page is `src/components/HomeStage.tsx`. The art is `Character.tsx`, and the page transition is `SwirlTransition.tsx`.
- Emails from the signup go only to Jan's Google Sheet, through `src/app/api/signup/route.ts`. Never log them or commit them.
- Animate only `transform` and `opacity`, support `prefers-reduced-motion`, and never add sound.
- Don't install a tool from the README's "Tools for later" until a feature needs it.
- This repo is public. Never commit secrets or private personal details.
- Work on a branch and open a pull request. Pushing to `main` updates the live site once Vercel is connected.
- Before pushing, run `npm run lint`, `npm run typecheck` and `npm run build`.
