# Design

The same build and look as the knots and phone games apps: Vite, plain TypeScript (no
framework), an offline PWA on GitHub Pages.

## Rules

- **Readable without reading glasses.** No text under 18px (`--text-sm`), checked by
  `src/design.test.ts`.
- **Thumb-sized.** Every button, link card and answer is at least 44px tall (`--tap`).
- **Flat.** No emoji (checked by `scripts/no-emoji.test.mjs`); icons are drawn as SVG.
- **Light and dark.** Colors from the Namibian flag: royal blue, with its green, red and gold for answers and highlights. Settings can override the
  phone's mode (`scripts/theme-choice.mjs`).
- **Oshikwanyama text is marked** `lang="kj"`, so screen readers and translators know it.

## Pages

Addresses after `#` pick the page, so the back button works: `#/` (contents),
`#/lesson/<id>` (such as `#/lesson/3.2`), `#/quiz/<id>`, `#/grammar`, `#/reference`,
`#/words`, `#/proverbs`, `#/settings`, `#/about`. Old `#/chapter/<id>[/<part>]` addresses
go to the matching lesson.

- **Lessons, not long chapters**: each part of a book chapter (its own material, and each
  Grammar Corner) is a lesson of its own, so no page needs a list of what's in it. A chapter
  all in one part (2, and the appendices) is one lesson.
- **Contents**: each book chapter's title, then its lessons (numbered 3.1, 3.2, ...; Grammar
  Corners marked; best quiz scores), then the look-up pages.
- **Lesson**: its number, title, and where it is in the book, then its blocks: word lists
  first (English, then Oshikwanyama in bold), then dialogues, grammar tables (a person's + and
  − rows joined), worked examples (side by side, stacked on a narrow phone), Quick Tips and
  cultural notes in tinted boxes, proverbs, songs, and the exercises as collapsed Practice
  boxes. Back and Next go between lessons; Start the quiz stays at the bottom of the screen.
- **Grammar Corners**: every one, by chapter, and the Grammar Reference (Appendix D).
- **All the words**: every word list row, searchable in either language, each linking to
  its lesson.
- **Proverbs**: every "Omukwanyama ta ti", with its lesson.
- **Quiz**: ten questions, one at a time, then Check and Next. Made from the lesson's word
  lists both ways, a matching question, drills on its grammar tables ("Subject Concords for
  Active Verbs: Ame (positive), Past"), two typed answers (any spelling the word list gives counts:
  "Ehee / Ee / Heeno"; "Ofewa (yokulikosha)" accepts "Ofewa"), and hand-written questions.
  A lesson with few words borrows from the lessons just before it, nearest first.
  - Multiple choice: tap an answer, then Check. The right answer turns green and a wrong
    choice red.
  - Typed: case, extra spaces, curly apostrophes and a final full stop or question mark
    don't matter. Enter checks.
  - Matching: tap a word, then its meaning (either side first). A wrong pair shakes; the
    question counts as right only if every pair was found first time.
  - Ordering: up and down arrows. The items never start in the right order.
- **Results**: "You got 7 of 10 right". The best score for each lesson is saved on the
  phone.
