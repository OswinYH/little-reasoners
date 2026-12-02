# Little Reasoners

Original CAT4-style practice puzzles for a 6-year-old, at Pre-A and X levels. The whole site is one static file, `index.html`. It has no build step, no server, no dependencies and no API keys. Google Fonts load from a CDN, and the page falls back to system fonts if they don't load.

> These are original puzzles written to feel like the CAT4 question types. They are not real CAT4 questions and are not made by or linked to GL Assessment. Keep the disclaimer on the home page.

## What it does

- **Levels:** Pre-A has 16 questions with 4 choices and uses dots instead of numbers. X has 24 questions with 5 choices.
- **Four parts:** Verbal (odd one out, belongs with, picture pairs), Quantitative (series, number machine), Non-verbal (odd one out, 2×2 matrices, patterns) and Spatial (paper folding, rotated shapes vs mirror images).
- **Fresh tests:** every test is generated in the browser from a random seed. "Try the same questions again" reuses the seed.
- **Timed mode** is optional and off by default. Each part has its own countdown: Pre-A 5 min, X 7 min (`SECTION_MIN` in the engine). When time runs out it moves on, and unreached questions are marked "Ran out of time".
- **Read aloud** uses the browser's speech synthesis.
- **Results** show the score for each part, then every question with the child's pick, the right answer and a short "why".
- **Recent tests** are kept in `localStorage`, so each device has its own list.

## Files

```
index.html                  the whole site (engine in <script id="engine">, UI in the next <script>)
tools/check-questions.js    generates 6,000 tests (120,000 questions) and checks each has exactly one right answer
```

Run the checker after any change to the question engine:

```
node tools/check-questions.js index.html
# expected first line: questions 120000 problems 0
```

## Publish on GitHub Pages (free)

1. Create a **public** repository, e.g. `little-reasoners`. GitHub Pages is free for public repos on a free account.
2. Put `index.html`, `README.md` and `tools/` at the repo root and push to `main`.
3. In the repo, go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, Branch to **main**, and the folder to **/ (root)**. Save.
4. After a minute or two the site is live at `https://<username>.github.io/little-reasoners/`.

With the GitHub CLI, steps 1–3 are:

```
gh repo create little-reasoners --public --source . --push
gh api -X POST repos/<username>/little-reasoners/pages -f "source[branch]=main" -f "source[path]=/"
```

Optional: add a `.nojekyll` file so GitHub serves the files exactly as they are.
