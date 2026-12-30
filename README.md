# Projects portfolio

A personal projects page to send to recruiters. It should show, quickly and on any device, what the owner has built and how to get in touch.

**Stack:** Next.js (React), TypeScript and Tailwind CSS, running on Node.js 24 and hosted on Vercel.

**Status:** home page, project pages, about pages and email signup work. The signup still needs a Google Sheet. Not deployed yet.

## Start here

New to the project? Open Claude Code in any folder and paste this:

> Clone https://github.com/trevor0216/projects-portfolio, read its README.md, and take me through "First-time setup" one step at a time. Check what I already have before installing anything.

## First-time setup (Mac)

**For Claude:** run the checks yourself and skip anything already installed. Steps marked **(you)** need the owner, because they involve a password, a pop-up or a browser login. Ask them to do those in the Terminal app, then verify the result.

### 1. Install the basics

| Tool | What it's for | Check | Install |
| --- | --- | --- | --- |
| Apple command line tools | Includes Git, which tracks changes | `xcode-select -p` | **(you)** `xcode-select --install` |
| Homebrew | Installs developer tools | `brew --version` | **(you)** Run the command at [brew.sh](https://brew.sh), including the "Next steps" it prints |
| GitHub CLI | Connects this Mac to GitHub | `gh --version` | `brew install gh` |
| fnm | Installs the right Node.js version | `fnm --version` | `brew install fnm` |

After installing fnm, add this line to `~/.zshrc` if it isn't there:

```bash
eval "$(fnm env --use-on-cd --shell zsh)"
```

Open a new terminal and restart Claude Code so both pick up the change.

React and Next.js don't need separate installs. `npm install` in step 3 downloads them into this project.

An editor is optional, but [VS Code](https://code.visualstudio.com) is a good free one: `brew install --cask visual-studio-code`.

### 2. Connect GitHub

1. Accept the repo invitation from your email or [github.com/notifications](https://github.com/notifications).
2. **(you)** Run `gh auth login`. Choose GitHub.com, HTTPS, and log in with the browser.
3. If `git config --global user.name` prints nothing, set your name. For your email, use the private `noreply` address from [GitHub email settings](https://github.com/settings/emails), because commits in this repo are public:

```bash
git config --global user.name "Your Name"
git config --global user.email "YOUR_NOREPLY_ADDRESS"
```

### 3. Run the site

```bash
gh repo clone trevor0216/projects-portfolio   # skip if already cloned
cd projects-portfolio
fnm install                                   # reads the version from .nvmrc
fnm use
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Edits appear as you save. Press `Ctrl+C` to stop.

Setup is done when `node --version` starts with `v24`, the page loads, and `npm run build` succeeds.

### 4. Move the repo to the site owner, then connect Vercel

Vercel only lets the **owner** of a personal GitHub repo connect it to a project; a collaborator can't. The site owner therefore needs to own this repo before connecting it.

1. **Trevor:** on GitHub, open Settings → General → Danger Zone → Transfer ownership, and enter the site owner's username.
2. **Site owner:** accept the transfer from the email GitHub sends. The request expires after one day.
3. **Site owner:** check that Trevor is listed under Settings → Collaborators, and add them if not.
4. **Both:** point your local copy at the new address, and update the repo links in this README:

```bash
git remote set-url origin https://github.com/NEW_OWNER/projects-portfolio.git
```

5. **Site owner:** sign in at [vercel.com](https://vercel.com) with GitHub, choose Add New → Project, give Vercel access to this repo, and import it. Keep the detected Next.js settings and deploy.

After that, pushes to `main` update the live site, and other branches get preview links. Keep the repo public: on Vercel's free Hobby plan, commits to a private repo only deploy if the Vercel account owner made them.

## Making changes

```bash
git switch main && git pull
git switch -c describe-your-change
# edit, then check your work:
npm run lint && npm run typecheck && npm run build
git add -A && git commit -m "Describe the change"
git push -u origin HEAD
gh pr create
```

Look at the preview link on the pull request, then merge it. After pulling someone else's changes, run `npm install` again in case packages changed.

| To change | Edit |
| --- | --- |
| Projects | Type `/add-project` in Claude Code, or edit `src/data/projects.ts` (6 at most) |
| Home page sequence and timing | `src/components/HomeStage.tsx` |
| The character | `src/components/Character.tsx` |
| Where the clouds land | `src/components/FartCloudCluster.tsx` |
| The doodles behind "about me" | `src/components/SideInfo.tsx` |
| Education page | `src/app/education/page.tsx` |
| Experience page | `src/app/experience/page.tsx` |
| "Right now" page | `src/app/right-now/page.tsx` |
| Contact details and signup wording | `src/components/ContactNote.tsx` |
| Page transition | `src/components/SwirlTransition.tsx` |
| Project page layout | `src/app/projects/[slug]/page.tsx` |
| Browser tab title and search description | `src/app/layout.tsx` |
| Colors and global styles | `src/app/globals.css` |
| Images and other files | Add them to `public/` |

This repo is public. Don't commit passwords, API keys, confidential work from an employer, or a resume showing a home address or phone number. Put keys in `.env.local`, which Git ignores, and in Vercel's Environment Variables settings.

## Connect the email signup

The "contact me" envelope on the home page saves emails to a Google Sheet. Until this is set up, visitors see "Signups aren't open yet".

1. The sheet's owner should do this. In the Google Sheet, open Share and set General access to **Restricted**, because it will hold people's email addresses.
2. Open Extensions → Apps Script. Replace what's there with the contents of `scripts/google-sheet-signup.gs`, and save.
3. Make a secret by running `openssl rand -hex 24`. In Apps Script, open Project Settings → Script Properties and add it as `SECRET`.
4. Choose Deploy → New deployment → Web app. Set "Execute as" to **Me** and "Who has access" to **Anyone**, then deploy and copy the web app URL. "Anyone" only lets the site reach the script; without the secret it saves nothing, and the sheet stays private.
5. Run `cp .env.example .env.local`, fill in the URL and the secret, and restart `npm run dev`.
6. Sign up with your own email and check that it appears in the sheet's "Signups" tab.
7. Add the same two variables in Vercel under Settings → Environment Variables, then redeploy.

If you edit the script later, publish it with Deploy → Manage deployments → Edit → New version, which keeps the same URL.

## Find hiring managers

`/hiring-manager-finder` is a Claude Code skill for the job search. It isn't part of the website. Give it companies you want to work at, and it finds the people likely to manage the role, with reasons and LinkedIn profiles.

1. Create an [Apollo](https://www.apollo.io) account. Apollo only gives free accounts access to these lookups if they're registered with a **work email address**, and other limits may apply. Paid accounts aren't affected.
2. In Apollo, open Settings → Integrations → API Keys and create a key. Select only `api/v1/mixed_people/api_search` (free search) and `api/v1/people/bulk_match` (optional paid lookup).
3. If you don't have a `.env.local` file yet, run `cp .env.example .env.local`. Open it and fill in `APOLLO_API_KEY`. Don't paste the key into chat or add it to Vercel.
4. In Claude Code, type `/hiring-manager-finder` followed by one or more companies.

Searching is free. The paid lookup costs about 1 Apollo credit per person, and Claude asks first. Your answers and results stay on your computer, because Git ignores them. Back them up yourself if you want to keep them.

## Before sending it to recruiters

- [ ] Replace the example project, "Project Two"
- [ ] Connect the email signup and send yourself a test
- [ ] Add 3 to 5 projects, each saying what it does, what you did and the result
- [ ] Test the email and LinkedIn links, and add GitHub or a resume if you want them
- [ ] Add screenshots or short demos
- [ ] Check it on a phone and with keyboard navigation
- [ ] Add a social preview image so the link looks good when shared
- [ ] Connect a custom domain (optional)

## Tools for later

**Don't install these up front.** Add each one when a feature needs it, and check its current docs first.

### Design and UI

| Tool | Use it for | Add it |
| --- | --- | --- |
| [Tailwind CSS](https://tailwindcss.com/docs) | Styling | Already installed |
| [shadcn/ui](https://ui.shadcn.com) | Ready-made components you can edit | `npx shadcn@latest init` |
| [Lucide](https://lucide.dev) | Icons | `npm install lucide-react` |
| [Figma](https://www.figma.com) | Sketching designs before coding | Free account, runs in the browser |

### Animation and 3D

| Tool | Use it for | Add it |
| --- | --- | --- |
| [Motion](https://motion.dev) | Character and interface animation | Already installed |
| [GSAP](https://gsap.com) | The swirl page transition | Already installed |
| [Rough.js](https://roughjs.com) | Hand-drawn shapes | Already installed |
| [React Three Fiber](https://r3f.docs.pmnd.rs) | 3D scenes, built on Three.js | `npm install three @react-three/fiber @react-three/drei` and `npm install -D @types/three` |

Heavy animation and 3D can slow the page down. Test on a phone, and respect the visitor's reduced-motion setting.

### Content editing

| Tool | Use it for | Add it |
| --- | --- | --- |
| [MDX](https://nextjs.org/docs/app/guides/mdx) | Longer project write-ups stored in this repo; start here | Follow the Next.js guide |
| [Sanity](https://www.sanity.io/docs) | Editing content in a web dashboard instead of code | `npm create sanity@latest` |

### Backend and AI

| Tool | Use it for | Add it |
| --- | --- | --- |
| [Vercel Analytics](https://vercel.com/docs/analytics) | Seeing visits | `npm install @vercel/analytics` |
| [Resend](https://resend.com/docs) | Sending contact form emails | `npm install resend` |
| [Neon](https://neon.com/docs) | A Postgres database | Add it from the Vercel Marketplace |
| [AI SDK](https://ai-sdk.dev) | AI demos inside the site | `npm install ai` |

These need accounts, and most need API keys. AI demos can cost money each time a visitor uses them, so set a spending limit and rate limits first.

## If something breaks

| Problem | Try |
| --- | --- |
| `command not found: node` or `fnm` | Open a new terminal, check the fnm line in `~/.zshrc`, then run `fnm use` |
| Wrong Node version | `fnm install && fnm use` |
| `Cannot find module` | `npm install` |
| Port 3000 is busy | Use the other address `npm run dev` prints |
| Git push is denied | Run `gh auth status`, and check you accepted the invitation |
| Works locally but fails on Vercel | Run `npm run build` locally and read the first error |
