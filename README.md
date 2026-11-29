# Oshikwanyama

An offline phone web app that goes with the book _Hai ti! A Beginner's Guide to
Oshikwanyama_ by Thera Crane, Karl Lindgren-Streicher and Andy Wingo (2004, CC BY-SA 2.0):
the whole book in 47 short chapters laid out for a phone (each part of one of the book's
chapters, Grammar Corners and appendices included, numbered 1 to 47), a quiz for each, a
searchable list of every word, and the proverbs. It was a React Native (Expo) app
until November 2026; that version is in the git history.

```
npm install
npm run dev        # http://localhost:5173 (also on your phone over Wi-Fi)
npm test           # unit tests with coverage
npm run test:e2e   # iPhone (WebKit) and Android (Chromium) in Playwright
npm run check      # everything CI runs
```

## The content

The book is transcribed in `src/book/`, one file per chapter (`ch01.ts` to `ch12.ts`,
and `appendices.ts`; Appendix D's tables are already in the chapters, so it isn't). Each chapter is a list of parts (its own
material, then its Grammar Corners) made of blocks in the book's order: dialogues, word lists,
tables, Quick Tips, cultural notes, proverbs, exercises and songs. The shapes are in
`src/book/types.ts`; `npm test` checks every block. `src/book/index.ts` makes each part one
of the app's chapters (`LESSONS`, numbered from 1), with its word lists moved before its
dialogues, readings and examples.

Quizzes are made from each chapter's word lists and the grammar tables marked `drill`, plus
the hand-written questions in `src/book/questions.json` (chapters 1 to 4). See
[docs/CONTENT.md](docs/CONTENT.md) for how the book was adapted, [docs/DESIGN.md](docs/DESIGN.md),
[docs/TESTING.md](docs/TESTING.md) and [docs/LEGAL.md](docs/LEGAL.md).
