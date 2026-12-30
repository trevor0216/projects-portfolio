---
name: add-project
description: Add, edit, reorder or remove a project on the portfolio site. Use when the user wants to put a new project on the site, change a project's text, link or image, or take one down.
---

# Add a project

Each entry in `src/data/projects.ts` becomes one cloud on the home page and one page at `/projects/<slug>`. No other file needs to change.

## 1. Check for space

The home page fits 6 projects (`MAX_PROJECTS`). If there are already 6, ask which one to replace. Don't raise the limit: the cloud layout only has positions for 6. If the example project "Project Two" is still there, offer to replace it first.

## 2. Get the details

Use what the user already gave you and ask for the rest in one message:

- **Title:** about 24 characters or fewer, so it fits in the cloud
- **Subtitle:** one line of about 60 characters or fewer that says what it does and with which tools, such as "Using Clay, Apollo and Instantly to find roles and send outreach"
- **Status:** finished, or still in progress
- **What it is:** the problem, what Jan personally did, the tools used, and the result
- **Link:** optional; a live site, repo, doc or video
- **Image:** optional; a screenshot, ideally 1600 x 900

Never describe unfinished work as finished. Never invent results, numbers, employers or links. If there's no metric, describe what changed in plain words.

## 3. Write it

Write the description in 2 to 4 short sentences: problem, what Jan built, result. The readers are recruiters for entry-level go-to-market engineering and operations roles, so make the business problem and the tools easy to spot. Skip buzzwords. Show the user the text before saving.

This repo is public. Leave out confidential employer data, customer names and personal contact details, and check that screenshots don't show any.

## 4. Save it

1. Copy the image, if there is one, to `public/projects/<slug>.png` (or `.jpg` or `.webp`).
2. Add the entry to `projects` in `src/data/projects.ts`. Clouds come out in array order, so put the strongest project first.

```ts
{
  slug: "lead-router",
  title: "Lead Router",
  subtitle: "...",
  description: "...",
  url: "https://...",              // "" hides the button
  image: "/projects/lead-router.png", // "" shows a doodle
  inProgress: true,                // leave out once it's finished
},
```

Changing an existing `slug` breaks links people already have, so keep it unless the user asks.

## 5. Check it

Run `npm run lint`, `npm run typecheck` and `npm run build`. Then run `npm run dev`, click Jan, and check that the title and subtitle fit the cloud and the project page opens. Check a phone-sized window too.
