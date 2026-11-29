// The book's pages: a lesson (its blocks, then its quiz button), and the pages that gather
// things from every lesson (Grammar Corners, all the words, the proverbs, and the grammar
// reference).
import { chapterLabel, GRAMMAR, LESSONS, lessonLabel, PROVERBS, WORDS, type Block, type Chapter, type Lesson } from './book';
import { REFERENCE } from './book/reference';
import { backLink, breakable, esc, osh, rich } from './html';
import { bestScore } from './progress';
import { normalize, quizQuestions } from './quiz';

const ARROW = '<span class="arrow" aria-hidden="true">→</span>';

/** A table, joining cells that repeat the ones above them in the leading columns. */
function tableHtml(head: string[], rows: string[][]): string {
  // How many rows each leading cell spans: a cell joins the one above while every cell to
  // its left also does.
  const span: number[][] = rows.map((r) => r.map(() => 1));
  const hidden: boolean[][] = rows.map((r) => r.map(() => false));
  for (let c = 0; c < head.length; c++) {
    for (let r = 1; r < rows.length; r++) {
      const leftJoined = c === 0 || hidden[r][c - 1];
      if (leftJoined && rows[r][c] !== '' && rows[r][c] === rows[r - 1][c]) {
        let top = r - 1;
        while (hidden[top][c]) top--;
        span[top][c]++;
        hidden[r][c] = true;
      }
    }
  }
  return `<div class="table-scroll"><table class="grid">
    <thead><tr>${head.map((h) => `<th scope="col">${h ? esc(h) : '<span class="visually-hidden">Form</span>'}</th>`).join('')}</tr></thead>
    <tbody>${rows
      .map(
        (row, r) =>
          `<tr>${row
            .map((cell, c) => {
              if (hidden[r][c]) return '';
              const rs = span[r][c] > 1 ? ` rowspan="${span[r][c]}"` : '';
              if (cell === '+' || cell === '−') return `<td class="sign"${rs} aria-label="${cell === '+' ? 'Yes' : 'Not'}">${cell}</td>`;
              return c === 0 ? `<th scope="row"${rs}>${breakable(cell)}</th>` : `<td${rs}>${breakable(cell)}</td>`;
            })
            .join('')}</tr>`,
      )
      .join('')}</tbody>
  </table></div>`;
}

const notesHtml = (notes?: string[]) => (notes?.length ? `<div class="notes">${notes.map((n) => `<p>${rich(n)}</p>`).join('')}</div>` : '');
const title = (t?: string) => (t ? `<h2>${rich(t)}</h2>` : '');

const dialogueHtml = (lines: [string, string][]) =>
  `<dl class="dialogue">${lines
    .map(([who, words]) => (who ? `<dt>${esc(who)}</dt><dd lang="kj">${esc(words)}</dd>` : `<dd class="stage">${esc(words)}</dd>`))
    .join('')}</dl>`;

export function blockHtml(b: Block): string {
  switch (b.type) {
    case 'text':
      return `<p>${rich(b.text)}</p>`;
    case 'heading':
      return `<h2>${rich(b.text)}</h2>`;
    case 'reading':
      return `${title(b.title)}<div class="card reading">${b.paragraphs.map((p) => osh(p, 'p')).join('')}</div>`;
    case 'dialogue':
      return `${title(b.title)}${dialogueHtml(b.lines)}`;
    case 'words':
      return `${title(b.title)}<table class="vocab">
    <thead><tr><th scope="col">English</th><th scope="col">Oshikwanyama</th></tr></thead>
    <tbody>${b.rows.map(([en, os]) => `<tr><td>${esc(en)}</td>${osh(os, 'td')}</tr>`).join('')}</tbody>
  </table>${notesHtml(b.notes)}`;
    case 'examples': {
      const [left, right] = b.from === 'both' ? ['kj', 'kj'] : b.from === 'oshikwanyama' ? ['kj', ''] : ['', 'kj'];
      const span = (lang: string, s: string) => `<span${lang ? ` lang="${lang}"` : ''}>${esc(s)}</span>`;
      return `<ul class="examples">${b.rows.map(([a, z]) => `<li>${span(left, a)}${ARROW}${span(right, z)}</li>`).join('')}</ul>`;
    }
    case 'table':
      return `${title(b.title)}${tableHtml(b.head, b.rows)}${notesHtml(b.notes)}`;
    case 'list':
      return `<ul class="bullets">${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>`;
    case 'tip':
      return `<aside class="box tip"><h2>${rich(b.title)}</h2>${b.blocks.map(blockHtml).join('')}</aside>`;
    case 'culture':
      return `<aside class="box culture"><h2>Cultural information</h2><ul class="bullets">${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul></aside>`;
    case 'proverb':
      return `<figure class="proverb"><figcaption>Omukwanyama ta ti:</figcaption>${osh(b.oshikwanyama, 'blockquote')}<p>${esc(b.english)}</p><p class="meaning">(${esc(b.meaning)})</p></figure>`;
    case 'practice':
      return `<details class="practice"><summary>Practice: ${esc(b.title)}</summary>
    ${b.instruction ? `<p class="instruction-text">${rich(b.instruction)}</p>` : ''}
    ${b.example ? `<p class="example">Example: ${esc(b.example)}</p>` : ''}
    ${b.items?.length ? `<ol>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>` : ''}
    ${b.dialogue ? dialogueHtml(b.dialogue) : ''}
  </details>`;
    case 'song':
      return `<div class="card song"><h2 lang="kj">${esc(b.title)}</h2>${b.note ? `<p class="note">${rich(b.note)}</p>` : ''}${b.verses
        .map((v) => `<p lang="kj">${v.map(esc).join('<br>')}</p>`)
        .join('')}</div>`;
  }
}

/** Where a lesson is in the book: "In chapter 3 of the book (page 13): Owa dja peni?". */
export const fromBook = (c: Chapter): string => `In ${chapterLabel(c).toLowerCase()} of the book (page ${c.page}): ${osh(c.title, 'span')}`;

/** A lesson's number for the Back and Next buttons: "3.1", or "Appendix A". */
const shortLabel = (l: Lesson): string => (/^\d/.test(l.id) ? l.id : lessonLabel(l));

export function lessonHtml(l: Lesson): string {
  const best = bestScore(l.id);
  const canQuiz = quizQuestions(l).length > 0;
  const i = LESSONS.indexOf(l);
  const prev = LESSONS[i - 1];
  const next = LESSONS[i + 1];
  return `${backLink('#/', 'Contents')}
<main class="page chapter${l.grammar ? ' grammar' : ''}">
  <p class="eyebrow">${lessonLabel(l)}${l.grammar ? ' · <span class="kicker">Grammar Corner</span>' : ''}</p>
  <h1>${esc(l.title)}</h1>
  <p class="summary">${fromBook(l.chapter)}</p>
  ${l.blocks.map(blockHtml).join('\n')}
  <nav class="pager" aria-label="Lessons">
    ${prev ? `<a class="btn secondary" href="#/lesson/${prev.id}">Back: ${shortLabel(prev)}</a>` : '<span></span>'}
    ${next ? `<a class="btn secondary" href="#/lesson/${next.id}">Next: ${shortLabel(next)}</a>` : '<span></span>'}
  </nav>
  ${
    canQuiz
      ? `<div class="quiz-bar">
    <a class="btn" href="#/quiz/${l.id}">Start the quiz</a>
    ${best ? `<p class="best">Best score: ${best.correct} of ${best.total}</p>` : ''}
  </div>`
      : ''
  }
</main>`;
}

/** A book chapter's heading in a list of lessons: "Chapter 3: Owa dja peni?". */
export const chapterHeading = (c: Chapter): string =>
  `<h2 class="list-label chapter-label">${chapterLabel(c)}: ${osh(c.title, 'span')}<span class="chapter-sub">${esc(c.english)}</span></h2>`;

export function grammarHtml(): string {
  let last: Chapter | undefined;
  return `${backLink('#/', 'Contents')}
<main class="page">
  <h1>Grammar Corners</h1>
  <p class="summary">Every Grammar Corner in the book, in order, and the book’s summary tables.</p>
  <ul class="cards">
    <li><a class="card link-card" href="#/reference"><span class="card-text"><span class="card-title">Grammar reference</span><span class="card-sub">Appendix D: every table on one page</span></span></a></li>
  </ul>
  ${GRAMMAR.map((l) => {
    const heading = l.chapter !== last ? `${last ? '</ul>' : ''}${chapterHeading(l.chapter)}<ul class="links">` : '';
    last = l.chapter;
    return `${heading}<li><a class="link-row" href="#/lesson/${l.id}">${esc(l.id)}: ${esc(l.title)}</a></li>`;
  }).join('')}</ul>
</main>`;
}

export function referenceHtml(): string {
  return `${backLink('#/grammar', 'Grammar')}
<main class="page reference">
  <p class="eyebrow">Appendix D</p>
  <h1>Grammar reference</h1>
  <p class="summary">The book’s summary of subject concords, noun classes, numbers and object pronouns.</p>
  ${REFERENCE.map(blockHtml).join('\n')}
</main>`;
}

export function wordsHtml(): string {
  return `${backLink('#/', 'Contents')}
<main class="page words">
  <h1>All the words</h1>
  <p class="summary">Every word list in the book. Search in English or Oshikwanyama.</p>
  <input class="text-answer search" type="search" data-search aria-label="Search the words" placeholder="Search" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" />
  <p class="note" data-count aria-live="polite"></p>
  <ul class="word-list" data-words>${WORDS.map(
    ({ pair: [en, os], lesson }) =>
      `<li data-key="${esc(normalize(`${en} ${os}`))}"><a href="#/lesson/${lesson.id}"><span class="w-os" lang="kj">${esc(os)}</span><span class="w-en">${esc(en)}</span><span class="w-where">${lessonLabel(lesson)}</span></a></li>`,
  ).join('')}</ul>
</main>`;
}

export function setUpWords(root: HTMLElement): void {
  const input = root.querySelector<HTMLInputElement>('[data-search]')!;
  const items = [...root.querySelectorAll<HTMLElement>('[data-words] li')];
  const count = root.querySelector<HTMLElement>('[data-count]')!;
  const filter = () => {
    const q = normalize(input.value);
    let shown = 0;
    for (const li of items) {
      li.hidden = !!q && !li.dataset.key!.includes(q);
      if (!li.hidden) shown++;
    }
    count.textContent = q ? `${shown} ${shown === 1 ? 'match' : 'matches'}` : `${items.length} words and phrases`;
  };
  input.addEventListener('input', filter);
  filter();
}

export function proverbsHtml(): string {
  return `${backLink('#/', 'Contents')}
<main class="page">
  <h1>Omukwanyama ta ti</h1>
  <p class="summary">The proverbs from every lesson: what they say, and what they mean.</p>
  <ul class="proverbs">${PROVERBS.map(
    (p) => `<li class="card">
    ${osh(p.oshikwanyama, 'p', 'proverb-text')}
    <p class="translation">${esc(p.english)}</p>
    <p class="explanation">(${esc(p.meaning)})</p>
    <a class="where" href="#/lesson/${p.lesson.id}">${lessonLabel(p.lesson)}: ${esc(p.lesson.title)}</a>
  </li>`,
  ).join('')}</ul>
</main>`;
}

