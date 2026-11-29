// "Hai ti! A Beginner's Guide to Oshikwanyama" by Thera Crane, Karl Lindgren-Streicher and Andy
// Wingo (2004), under the Creative Commons Attribution-ShareAlike licence. Its text is
// transcribed here, chapter by chapter, with small changes listed in docs/CONTENT.md.
import { appendixA, appendixB, appendixC } from './appendices';
import { ch01 } from './ch01';
import { ch02 } from './ch02';
import { ch03 } from './ch03';
import { ch04 } from './ch04';
import { ch05 } from './ch05';
import { ch06 } from './ch06';
import { ch07 } from './ch07';
import { ch08 } from './ch08';
import { ch09 } from './ch09';
import { ch10 } from './ch10';
import { ch11 } from './ch11';
import { ch12 } from './ch12';
export { FURTHER_READING } from './ch12';
import type { Question } from '../data';
import questions from './questions.json';
import type { Block, Chapter, Pair } from './types';

export type { Block, Chapter, Pair, Part } from './types';

export const BOOK = {
  title: 'Hai ti! A Beginner’s Guide to Oshikwanyama',
  authors: 'Thera Crane, Karl Lindgren-Streicher and Andy Wingo',
  year: 2004,
  license: 'CC BY-SA 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
};

export const CHAPTERS: Chapter[] = [
  ch01,
  ch02,
  ch03,
  ch04,
  ch05,
  ch06,
  ch07,
  ch08,
  ch09,
  ch10,
  ch11,
  ch12,
];
export const APPENDICES: Chapter[] = [appendixA, appendixB, appendixC];
/** Every chapter and appendix, in the book's order. */
export const ALL: Chapter[] = [...CHAPTERS, ...APPENDICES];

export const findChapter = (id: string): Chapter | undefined =>
  ALL.find((c) => c.id === id);

/** "Chapter 3" or "Appendix B". */
export const chapterLabel = (c: Chapter): string =>
  /^\d+$/.test(c.id) ? `Chapter ${c.id}` : `Appendix ${c.id.toUpperCase()}`;

/** Every block in a list of blocks, including those inside Quick Tips. */
export function* allBlocks(blocks: readonly Block[]): Generator<Block> {
  for (const b of blocks) {
    yield b;
    if (b.type === 'tip') yield* allBlocks(b.blocks);
  }
}

/**
 * One part of a book chapter (its own material, a Grammar Corner, or an appendix), shown in the
 * app as a chapter of its own, numbered 1 to the end, with its own page and quiz.
 */
export interface Lesson {
  /** Its number in the app: "1", "2", ... in the book's order. */
  id: string;
  /** The part's name in the book data (Part.slug). */
  slug: string;
  /** In English: the part's title, or the chapter's subject when it's all one part. */
  title: string;
  /** What it covers, where the title doesn't say (Part.subtitle). */
  subtitle?: string;
  /** Word lists first, then the rest in the book's order (toLesson). */
  blocks: Block[];
  /** The book chapter or appendix it comes from. */
  chapter: Chapter;
  /** Hand-written quiz questions, asked alongside the ones made from the word lists. */
  questions?: Question[];
}

const isExample = (b: Block) =>
  b.type === 'dialogue' || b.type === 'reading' || b.type === 'examples';

/**
 * Word lists go before the dialogues, readings and examples that use them: each one that comes
 * later in the book moves up to just before the first of those. The rest keep the book's order.
 */
export function wordsFirst(blocks: readonly Block[]): Block[] {
  const first = blocks.findIndex(isExample);
  if (first < 0) return [...blocks];
  const before = blocks.slice(0, first);
  const after = blocks.slice(first);
  return [
    ...before,
    ...after.filter((b) => b.type === 'words'),
    ...after.filter((b) => b.type !== 'words'),
  ];
}

const QUESTIONS = questions as Record<string, Question[]>;

/** Every part of the book, in its order, numbered from 1. */
export const LESSONS: Lesson[] = ALL.flatMap((chapter) =>
  chapter.parts.map((part) => ({ chapter, part })),
).map(({ chapter, part }, i) => {
  const id = String(i + 1);
  return {
    id,
    slug: part.slug,
    // A chapter all in one part is named for its subject.
    title: chapter.parts.length === 1 ? chapter.english : part.title,
    ...(part.subtitle ? { subtitle: part.subtitle } : {}),
    blocks: wordsFirst(part.blocks),
    chapter,
    ...(QUESTIONS[id] ? { questions: QUESTIONS[id] } : {}),
  };
});

export const findLesson = (id: string): Lesson | undefined =>
  LESSONS.find((l) => l.id === id);

/** "Chapter 7". */
export const lessonLabel = (l: Lesson): string => `Chapter ${l.id}`;

/** The app's chapters made from one book chapter. */
export const lessonsOf = (c: Chapter): Lesson[] =>
  LESSONS.filter((l) => l.chapter === c);

/** Every block in a lesson, including those inside Quick Tips. */
export const lessonBlocks = (l: Lesson): Block[] => [...allBlocks(l.blocks)];

export interface WordEntry {
  pair: Pair;
  lesson: Lesson;
}

/** Every row of every word list in the book. */
export const WORDS: WordEntry[] = LESSONS.flatMap((lesson) =>
  lessonBlocks(lesson).flatMap((block) =>
    block.type === 'words' ? block.rows.map((pair) => ({ pair, lesson })) : [],
  ),
);

export interface ProverbEntry {
  oshikwanyama: string;
  english: string;
  meaning: string;
  lesson: Lesson;
}

/** "Omukwanyama ta ti": every proverb in the book, in order. */
export const PROVERBS: ProverbEntry[] = LESSONS.flatMap((lesson) =>
  lessonBlocks(lesson).flatMap((block) =>
    block.type === 'proverb'
      ? [
          {
            oshikwanyama: block.oshikwanyama,
            english: block.english,
            meaning: block.meaning,
            lesson,
          },
        ]
      : [],
  ),
);
