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
`#/chapter/<n>` (1 to 47), `#/quiz/<n>`, `#/review`, `#/words`, `#/proverbs`, `#/settings`,
`#/about`. Older addresses (`#/chapter/3/verbs`, `#/lesson/3.2`, `#/lesson/a`) go to
the matching chapter.

- **Short chapters, numbered straight through**: each part of one of the book's chapters
  (its own material, and each Grammar Corner) is a chapter of its own, and so is each
  appendix A to C, numbered 1 to 47 in the book's order (Further Reading is on the About
  page; Appendix D's tables are in the chapters, whose subtitles say so). No page needs a list of what's in it.
- **Contents**: a top bar of icons only (search the words, Share, Settings, About), then
  the title, Oshikwanyama, over one list of every chapter (number, title, subtitle and best
  quiz score), then Proverbs. A chapter whose title doesn't say what
  it covers ("Verbs", "Questions") has a subtitle that does ("Where, when, who, why, what,
  how and how many"), so any grammar topic can be found from the list.
- **Review**: a button kept at the bottom of the contents, like Start the quiz on a chapter.
  It asks ten questions drawn from every chapter whose quiz you've finished (their word
  lists, including any each borrows, grammar drills and hand-written questions), and saves
  no score. Until a chapter's quiz is done it's greyed out, with a note saying why.
- **Chapter**: its number, title and subtitle (where it is in the book, "In Hai ti!: Owa dja peni?
  (page 13)", is behind the (i) in the top bar), then its blocks: word lists
  first (English, then Oshikwanyama in bold), then dialogues, grammar tables (a person's + and
  − rows joined), worked examples (side by side, stacked on a narrow phone), Quick Tips and
  cultural notes in tinted boxes, proverbs, songs, and the exercises as collapsed Practice
  boxes. Back and Next go between chapters; Start the quiz stays at the bottom of the screen.
- **All the words**: every word list row, searchable in either language, each linking to
  its chapter.
- **Proverbs**: every "Omukwanyama ta ti", with what it says and means.
- **Quiz**: ten questions, one at a time, then Check and Next. Made from the chapter's word
  lists both ways, a matching question, drills on its grammar tables ("Subject Concords for
  Active Verbs: Ame (positive), Past"), two typed answers (any spelling the word list gives counts:
  "Ehee / Ee / Heeno"; "Ofewa (yokulikosha)" accepts "Ofewa"), and hand-written questions.
  A chapter with few words borrows from the chapters just before it, nearest first.
  - Multiple choice: tap an answer, then Check. The right answer turns green and a wrong
    choice red.
  - Typed: case, extra spaces, curly apostrophes and a final full stop or question mark
    don't matter. Enter checks.
  - Matching: tap a word, then its meaning (either side first). A wrong pair shakes; the
    question counts as right only if every pair was found first time.
  - Ordering: up and down arrows. The items never start in the right order.
- **Results**: "You got 7 of 10 right". The best score for each chapter is saved on the
  phone.
