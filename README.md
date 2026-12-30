# Jan's portfolio

Jan Tai's personal site for recruiters. The site is built and works on a computer. It isn't online yet.

## Start here

1. Send Trevor your GitHub username.
2. Open Claude Code and paste this:

   > Read https://raw.githubusercontent.com/trevor0216/projects-portfolio/main/README.md and take me through "First-time setup" one step at a time. I'm new to this.

Claude handles the rest and tells you when it needs you.

## First-time setup

**For Claude:** Jan already has a GitHub account and Claude Code. Assume nothing else is installed, but check before installing. Steps marked **(Jan)** need a password or a browser login, so give Jan the exact command to run in a separate Terminal window, wait, then check that it worked. Install only what's listed here.

### 1. Install the tools

1. **(Jan)** Install Homebrew with the command at [brew.sh](https://brew.sh), then run the "Next steps" commands it prints. This also installs Git. It can take several minutes.
2. Install the GitHub CLI and Node.js 24, which runs the site:

   ```bash
   brew install gh node@24
   echo "export PATH=\"$(brew --prefix)/opt/node@24/bin:\$PATH\"" >> ~/.zshrc
   ```

3. If your shell can't find `brew` or `node` after this, ask Jan to quit Claude Code, open a new Terminal window, and run `claude --continue`.

Done when `git --version` and `gh --version` work and `node --version` starts with `v24`.

### 2. Sign in to GitHub

1. **(Jan)** Run `gh auth login`. Choose GitHub.com, then HTTPS, then log in with a web browser.
2. Set the name and email that go on Jan's changes. This uses GitHub's private address, because the repo is public:

   ```bash
   git config --global user.name "Jan Tai"
   git config --global user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
   ```

### 3. Run the site

```bash
cd ~
gh repo clone trevor0216/projects-portfolio
cd projects-portfolio
npm install
npm run dev
```

`npm install` downloads React and everything else the site uses. Done when http://localhost:3000 shows Jan walking in. From now on, start Claude Code from the `projects-portfolio` folder.

### 4. Move the repo to Jan's GitHub

Vercel only lets a repo's owner put it online, so Jan needs to own it.

1. **Trevor:** on GitHub, open the repo's Settings → General → Danger Zone → Transfer ownership, and enter Jan's username.
2. **(Jan)** Accept using the link in GitHub's email within one day. Trevor keeps access as a collaborator.
3. Point this copy at the new address, and replace `trevor0216` in this README:

   ```bash
   git remote set-url origin "https://github.com/$(gh api user --jq .login)/projects-portfolio.git"
   ```

### 5. Put it online

1. **(Jan)** Sign in at [vercel.com](https://vercel.com) with GitHub. Choose Add New → Project, give Vercel access to `projects-portfolio`, and import it.
2. **(Jan)** Keep the settings Vercel suggests and click Deploy.

Every change to `main` now updates the live site. Keep the repo public: on Vercel's free plan, Trevor's changes to a private repo wouldn't go live.

Next, do "Connect the email signup" below.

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

## Making changes

Ask Claude Code for what you want in plain words. To add, change or remove a project, type `/add-project`.

Claude makes each change on a separate branch and opens a pull request on GitHub. Vercel adds a preview link to it. If the preview looks right, merge it, and the live site updates.

## Before sending it to recruiters

- [ ] Replace the example, "Project Two", with a real project or remove it
- [ ] Add details and a screenshot to "Automated Job Search"
- [ ] Update the "Right now" page: current courses and the roles you want
- [ ] Click the email, LinkedIn and company links
- [ ] Sign up with your own email and check that it reaches the sheet
- [ ] Try the live site on your phone

## Find hiring managers

`/hiring-manager-finder` is a Claude Code skill for the job search. It isn't part of the website. Give it companies you want to work at, and it finds the people likely to manage the role, with reasons and LinkedIn profiles.

1. Create an [Apollo](https://www.apollo.io) account. Apollo only gives free accounts access to these lookups if they're registered with a **work email address**, and other limits may apply. Paid accounts aren't affected.
2. In Apollo, open Settings → Integrations → API Keys and create a key. Select only `api/v1/mixed_people/api_search` (free search) and `api/v1/people/bulk_match` (optional paid lookup).
3. If you don't have a `.env.local` file yet, run `cp .env.example .env.local`. Open it and fill in `APOLLO_API_KEY`. Don't paste the key into chat or add it to Vercel.
4. In Claude Code, type `/hiring-manager-finder` followed by one or more companies.

Searching is free. The paid lookup costs about 1 Apollo credit per person, and Claude asks first. Your answers and results stay on your computer, because Git ignores them. Back them up yourself if you want to keep them.
