// The transcribed book fits the shapes the pages and quizzes expect, so a slip in a chapter
// file shows up here rather than as a broken page.
import { describe, expect, it } from 'vitest';
import type { Question } from '../data';
import {
  ALL,
  allBlocks,
  FURTHER_READING,
  APPENDICES,
  chapterLabel,
  CHAPTERS,
  findChapter,
  findLesson,
  LESSONS,
  lessonLabel,
  lessonsOf,
  PROVERBS,
  WORDS,
  wordsFirst,
  type Block,
} from '.';
import questions from './questions.json';

const filled = (s: unknown) => typeof s === 'string' && s.trim().length > 0;

/** What's wrong with a block, if anything. */
function problems(b: Block): string[] {
  const out: string[] = [];
  switch (b.type) {
    case 'text':
    case 'heading':
      if (!filled(b.text)) out.push('empty');
      if ((b.text.match(/_/g) ?? []).length % 2) out.push('unpaired _');
      break;
    case 'reading':
      if (!b.paragraphs.length || !b.paragraphs.every(filled))
        out.push('empty paragraph');
      break;
    case 'dialogue':
      if (!b.lines.length || !b.lines.every(([, words]) => filled(words)))
        out.push('empty line');
      break;
    case 'words':
      if (!b.rows.length) out.push('no rows');
      for (const [en, os] of b.rows)
        if (!filled(en) || !filled(os)) out.push(`empty row: ${en} / ${os}`);
      break;
    case 'examples':
      if (!b.rows.length || !b.rows.every(([a, z]) => filled(a) && filled(z)))
        out.push('empty example');
      break;
    case 'table':
      for (const row of b.rows)
        if (row.length !== b.head.length)
          out.push(
            `row of ${row.length} under ${b.head.length} columns: ${row[0]}`,
          );
      if (b.drill && b.drill.labels >= b.head.length)
        out.push('drill labels every column');
      break;
    case 'list':
    case 'culture':
      if (!b.items.length || !b.items.every(filled)) out.push('empty item');
      for (const i of b.items)
        if ((i.match(/_/g) ?? []).length % 2) out.push(`unpaired _: ${i}`);
      break;
    case 'tip':
      if (!filled(b.title) || !b.blocks.length) out.push('empty tip');
      break;
    case 'proverb':
      if (![b.oshikwanyama, b.english, b.meaning].every(filled))
        out.push('proverb missing a part');
      break;
    case 'practice':
      if (!filled(b.title) || !(filled(b.instruction) || b.items?.length))
        out.push('practice with nothing to do');
      break;
    case 'song':
      if (
        !filled(b.title) ||
        !b.verses.length ||
        !b.verses.every((v) => v.every(filled))
      )
        out.push('empty song');
      break;
  }
  return out;
}

function questionProblems(q: Question): string[] {
  switch (q.type) {
    case 'multiple-choice':
      return q.options.includes(q.correct) && q.options.length >= 2
        ? []
        : ['answer not an option'];
    case 'fill-blank':
      return filled(q.answer) && filled(q.prompt)
        ? []
        : ['no answer or prompt'];
    case 'matching':
      return q.pairs.length >= 2 ? [] : ['too few pairs'];
    case 'ordering':
      return q.items.length >= 2 ? [] : ['too few items'];
  }
}

describe('the book', () => {
  it('has twelve chapters and three appendices, in page order', () => {
    expect(CHAPTERS.map((c) => c.id)).toEqual([
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      '10',
      '11',
      '12',
    ]);
    expect(APPENDICES.map((c) => c.id)).toEqual(['a', 'b', 'c']);
    const pages = ALL.map((c) => c.page);
    expect(pages).toEqual([...pages].sort((a, b) => a - b));
  });

  it.each(ALL.map((c) => [chapterLabel(c), c] as const))(
    '%s is in shape',
    (_, chapter) => {
      expect(filled(chapter.title) && filled(chapter.english)).toBe(true);
      expect(chapter.parts.length).toBeGreaterThan(0);
      const slugs = chapter.parts.map((p) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const part of chapter.parts) {
        expect(part.slug).toMatch(/^[a-z0-9-]+$/);
        expect(part.blocks.length, part.title).toBeGreaterThan(0);
        for (const b of allBlocks(part.blocks))
          expect(problems(b), `${part.title}: ${b.type}`).toEqual([]);
      }
    },
  );

  it('keeps the hand-written questions, each in a chapter', () => {
    const all = questions as Record<string, Question[]>;
    expect(Object.keys(all)).toEqual(['1', '2', '3', '4']);
    for (const [id, qs] of Object.entries(all)) {
      expect(findLesson(id)?.questions, id).toHaveLength(qs.length);
      for (const q of qs) expect(questionProblems(q), q.prompt).toEqual([]);
    }
  });

  it('gathers the words and proverbs from every chapter', () => {
    expect(WORDS.length).toBeGreaterThan(500);
    expect(WORDS[0]).toMatchObject({ pair: ['Good', 'Nawa'] });
    expect(PROVERBS[0].oshikwanyama).toBe(
      'Eyoka lakula itali ku hange u na odibo.',
    );
    expect(PROVERBS.length).toBe(20);
  });

  it('makes each part of the book a chapter, numbered from 1, appendices included', () => {
    expect(LESSONS.length).toBe(ALL.reduce((n, c) => n + c.parts.length, 0));
    expect(LESSONS.map((l) => l.id)).toEqual(
      LESSONS.map((_, i) => String(i + 1)),
    );
    expect(lessonsOf(findChapter('3')!).map((l) => [l.id, l.title])).toEqual([
      ['5', 'Meeting someone'],
      ['6', 'Verbs'],
      ['7', 'Practice and a song'],
    ]);
    // A book chapter or appendix all in one part is named for its subject.
    expect(lessonsOf(findChapter('2')!).map((l) => [l.id, l.title])).toEqual([
      ['4', 'Food, needs and polite requests'],
    ]);
    expect(lessonsOf(findChapter('a')!).map((l) => [l.id, l.title])).toEqual([
      ['45', 'In the classroom'],
    ]);
    // The grammar reference (Appendix D) only repeated the chapters' tables, so it isn't one.
    expect(findChapter('d')).toBeUndefined();
    expect(LESSONS).toHaveLength(47);
    // Further Reading is on the About page, not a chapter.
    expect(LESSONS.map((l) => l.title)).not.toContain('Further Reading');
    expect(lessonLabel(findLesson('6')!)).toBe('Chapter 6');
    expect(findLesson('3.2')).toBeUndefined();
  });

  it.each(LESSONS.map((l) => [lessonLabel(l), l] as const))(
    '%s has its word lists before its dialogues, readings and examples',
    (_, lesson) => {
      const kinds = lesson.blocks.map((b) => b.type);
      const firstExample = kinds.findIndex(
        (k) => k === 'dialogue' || k === 'reading' || k === 'examples',
      );
      if (firstExample >= 0)
        expect(kinds.slice(firstExample)).not.toContain('words');
    },
  );

  it('moves word lists up only past dialogues, readings and examples', () => {
    const words: Block = { type: 'words', rows: [['Yes', 'Ee']] };
    const talk: Block = { type: 'dialogue', lines: [['A', 'Ee']] };
    const intro: Block = { type: 'text', text: 'Say yes.' };
    expect(wordsFirst([intro, talk, words, intro])).toEqual([
      intro,
      words,
      talk,
      intro,
    ]);
    expect(wordsFirst([intro, words])).toEqual([intro, words]);
  });

  it('gives a subtitle to every Grammar Corner whose title doesn’t say what it covers', () => {
    // Grammar Corners named for what they cover need no subtitle.
    const clear = ['Some / Each / All', 'Telling Time'];
    for (const l of LESSONS) {
      const part = l.chapter.parts.find((p) => p.slug === l.slug)!;
      if (part.grammar && !clear.includes(l.title))
        expect(l.subtitle, l.title).toBeTruthy();
      if (l.subtitle)
        expect(l.subtitle.length, l.title).toBeLessThanOrEqual(60);
    }
  });

  it('labels chapters and appendices', () => {
    expect(chapterLabel(findChapter('3')!)).toBe('Chapter 3');
    expect(chapterLabel(findChapter('b')!)).toBe('Appendix B');
    expect(findChapter('99')).toBeUndefined();
  });

  it('has the further reading in shape', () => {
    for (const b of FURTHER_READING) {
      expect(problems(b)).toEqual([]);
      expect(['text', 'heading', 'list']).toContain(b.type);
    }
  });

  it('finds broken blocks', () => {
    expect(problems({ type: 'text', text: 'an _odd one' })).toEqual([
      'unpaired _',
    ]);
    expect(problems({ type: 'heading', text: ' ' })).toEqual(['empty']);
    expect(problems({ type: 'reading', paragraphs: [] })).toHaveLength(1);
    expect(problems({ type: 'dialogue', lines: [['A', '']] })).toHaveLength(1);
    expect(problems({ type: 'words', rows: [] })).toEqual(['no rows']);
    expect(problems({ type: 'words', rows: [['a', '']] })).toHaveLength(1);
    expect(problems({ type: 'examples', rows: [] })).toHaveLength(1);
    expect(
      problems({
        type: 'table',
        head: ['a', 'b'],
        rows: [['x']],
        drill: { labels: 2 },
      }),
    ).toHaveLength(2);
    expect(problems({ type: 'list', items: ['_x'] })).toEqual([
      'unpaired _: _x',
    ]);
    expect(problems({ type: 'culture', items: [] })).toEqual(['empty item']);
    expect(problems({ type: 'tip', title: '', blocks: [] })).toEqual([
      'empty tip',
    ]);
    expect(
      problems({
        type: 'proverb',
        oshikwanyama: 'a',
        english: '',
        meaning: 'c',
      }),
    ).toHaveLength(1);
    expect(
      problems({ type: 'practice', title: 'Exercise 1', instruction: '' }),
    ).toHaveLength(1);
    expect(problems({ type: 'song', title: 'x', verses: [['']] })).toHaveLength(
      1,
    );
    expect(
      questionProblems({
        type: 'multiple-choice',
        prompt: '',
        options: ['a'],
        correct: 'b',
        explanation: '',
      }),
    ).toHaveLength(1);
    expect(
      questionProblems({
        type: 'fill-blank',
        prompt: '',
        answer: 'a',
        hint: '',
      }),
    ).toHaveLength(1);
    expect(
      questionProblems({ type: 'matching', prompt: '', pairs: [] }),
    ).toHaveLength(1);
    expect(
      questionProblems({ type: 'ordering', prompt: '', items: ['a'] }),
    ).toHaveLength(1);
  });
});
