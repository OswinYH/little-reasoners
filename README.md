# Little Reasoners

Original CAT4-style practice puzzles for young children, at levels X, Y, Pre-A, A, B and G (C to F are not built yet). The whole site is one static file, `index.html`. It has no build step, no server, no dependencies and no API keys. Google Fonts load from a CDN, and the page falls back to system fonts if they don't load.

> These are original puzzles written to feel like the CAT4 question types. They are not real CAT4 questions and are not made by or linked to GL Assessment. Keep the disclaimer on the home page.

## Levels (easiest first, the same order as CAT4)

The home page shows a level guide taken from GL Assessment's own CAT4 level table (checked 19 Dec 2026):

| Level | UK year | US grade | GL age range |
|---|---|---|---|
| X | Year 2 | 1st | 6:00–7:11 |
| Y | Year 3 | UK only (paper) | 7:01–8:11 |
| Pre-A | Year 3 | 2nd | 6:06–8:11 |
| A | Year 4 | 3rd | 7:06–9:11 |
| B | Year 5 | 4th | 8:06–10:11 |
| G | Year 11+ | 10th–11th | 14:06–17:00+ |

Y and Pre-A are both Year 3 tests: UK schools may use either, and schools outside the UK use Pre-A. Source: https://support.gl-assessment.co.uk/knowledge-base/assessments/cat4-support/before-the-test/choosing-a-test-type-and-level-uk

What each level contains on this site:

| Level | Questions | Choices | Minutes per part (timed mode) | What changes |
|---|---|---|---|---|
| X | 16 | 4 | 5 | Dots instead of numbers, pictures, single folds |
| Y | 20 | 4 | 6 | Small numbers, more shape changes, turning shapes |
| Pre-A | 24 | 5 | 7 | Bigger numbers, turning arrows, mirror shapes |
| A | 24 | 5 | 8 | Word puzzles instead of pictures, harder number rules, double folds |
| B | 24 | 5 | 8 | Two-step number machines, longer patterns, more to spot at once |
| G | 32 | 5 | 10 | Advanced vocabulary and word analogies, equation building, two-rule number series and shape patterns, six-square mirror shapes |

Each test has four equal parts: Verbal, Quantitative, Non-verbal and Spatial. Levels are defined in `LEVELS` inside `<script id="engine">`.

## Features

- **Fresh tests:** every test is generated in the browser from a random seed. Within each part, every question type appears at least once, and the rest of the mix and the order are random. The device remembers the last 400 questions for each level (`lr-seen` in localStorage) and avoids them in new tests. "Try the same questions again" replays the exact same test.
- **Timed mode** is optional and off by default. Each part has its own countdown. When time runs out it moves on, and unreached questions are marked "Ran out of time".
- **Read aloud** uses the browser's speech synthesis.
- **Results** show the score for each part, then every question with the child's pick, the right answer and a short "why".
- **Recent tests** are kept in `localStorage`, so each device has its own list.

## Files

```
index.html                  the whole site (engine in <script id="engine">, UI in the next <script>)
tools/check-questions.js    generates 12,000 tests across all levels (280,000 questions) and checks each has exactly one right answer
tools/check-variation.js    simulates five redos per level and reports repeated questions and type order
.nojekyll                   tells GitHub Pages to serve the files as they are
```

Run the checker after any change to the question engine (needs Node.js):

```
node tools/check-questions.js index.html
# expected first line: questions 280000 problems 0
```

## Publish on GitHub Pages (free)

1. Create a **public** repository, e.g. `little-reasoners`. GitHub Pages is free for public repos on a free account.
2. Put `index.html`, `README.md`, `.nojekyll` and `tools/` at the repo root on the `main` branch.
   Without a terminal: on github.com open the repo, choose **Add file → Upload files**, drag the files in, and commit.
3. Go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**. Save.
4. After a minute or two the site is live at `https://<username>.github.io/little-reasoners/`.

With the GitHub CLI, steps 1–3 are:

```
gh repo create little-reasoners --public --source . --push
gh api -X POST repos/<username>/little-reasoners/pages -f "source[branch]=main" -f "source[path]=/"
```

To update an existing site later, replace `index.html` in the repo and commit. Pages redeploys on its own.
