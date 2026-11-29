import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { startApp } from './app';
import { findLesson, LESSONS, PROVERBS, WORDS } from './book';
import { blockHtml } from './chapter';
import type { Question } from './data';
import { chapterQuiz, QuizPage, reviewQuiz } from './quizPage';
import { bestScore, saveScore } from './progress';

let stop = () => {};
const root = () => document.getElementById('app')!;
const $ = <T extends HTMLElement = HTMLElement>(sel: string) =>
  root().querySelector<T>(sel)!;
const $$ = <T extends HTMLElement = HTMLElement>(sel: string) => [
  ...root().querySelectorAll<T>(sel),
];
const click = (sel: string) => $(sel).click();
const go = (hash: string) => {
  location.hash = hash;
  window.dispatchEvent(new HashChangeEvent('hashchange'));
};
const text = (sel: string) => $(sel).textContent!.replace(/\s+/g, ' ').trim();

beforeEach(async () => {
  // Changing location.hash fires hashchange later: let any from the last test go by first.
  await new Promise((r) => setTimeout(r, 0));
  document.body.innerHTML = '<div id="app"></div>';
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  stop();
  stop = () => {};
  location.hash = '';
});

describe('the contents', () => {
  it('lists every chapter, numbered from 1, then Proverbs, with best scores', () => {
    saveScore('2', { correct: 8, total: 10 });
    stop = startApp(root());
    expect(document.title).toBe('Oshikwanyama');
    // The book is introduced on the About page, not here.
    expect($('.summary')).toBeNull();
    const cards = $$<HTMLAnchorElement>('.cards a');
    expect(cards).toHaveLength(LESSONS.length + 1);
    expect($('main h2')).toBeNull(); // no headings over the lists
    // The title heads the list; the top bar has only icons, search first.
    expect(text('main h1')).toBe('Oshikwanyama');
    expect($('main h1').getAttribute('lang')).toBe('kj');
    expect($('.topbar h1')).toBeNull();
    expect(
      $$('.topbar .top-icon').map((el) => el.getAttribute('aria-label')),
    ).toEqual(['Search the words', 'Share', 'Settings', 'About']);
    expect($('[aria-label="Search the words"]').getAttribute('href')).toBe(
      '#/words',
    );
    expect(cards.slice(0, 3).map((a) => a.getAttribute('href'))).toEqual([
      '#/chapter/1',
      '#/chapter/2',
      '#/chapter/3',
    ]);
    expect(
      cards
        .slice(0, LESSONS.length)
        .map((a) => a.querySelector('.card-num')!.textContent),
    ).toEqual(LESSONS.map((_, i) => String(i + 1)));
    // The appendices are chapters like the rest, at the end.
    expect(cards[LESSONS.length - 3].textContent).toContain('In the classroom');
    expect(
      cards[LESSONS.length - 1].querySelector('.card-title')!.textContent,
    ).toBe('Dealing with unwanted suitors');
    expect(cards[0].textContent).toContain('Greetings');
    // A subtitle says what a chapter covers where the title doesn't; Grammar Corners aren't marked.
    expect(cards[1].querySelector('.card-title')!.textContent).toBe(
      'Personal Pronouns',
    );
    expect(cards[1].querySelector('.card-sub')!.textContent).toBe(
      'I, you, he or she, we, you all and they',
    );
    expect(cards[0].querySelector('.card-sub')).toBeNull();
    expect(cards[1].querySelector('.card-best')!.textContent).toBe(
      'Best quiz score: 8 of 10',
    );
    expect(cards[3].getAttribute('href')).toBe('#/chapter/4');
    expect(cards[3].textContent).toContain('Food, needs and polite requests');
    expect(cards.slice(-1).map((a) => a.getAttribute('href'))).toEqual([
      '#/proverbs',
    ]);
  });

  it('keeps a Review button at the bottom, once a chapter’s quiz is done', () => {
    stop = startApp(root());
    expect($('.review-bar')).toBeNull();
    saveScore('1', { correct: 7, total: 10 });
    go('#/about');
    go('#/');
    expect($('.review-bar a').getAttribute('href')).toBe('#/review');
    expect(text('.review-bar')).toBe('Review');
    // Last on the page, so it stays at the bottom of the screen.
    expect($('main').lastElementChild!.classList.contains('review-bar')).toBe(
      true,
    );
  });

  it('opens the Review, or says there’s nothing to review yet', () => {
    stop = startApp(root());
    go('#/review');
    expect(document.title).toBe('Review - Oshikwanyama');
    expect(text('h1')).toBe('Review');
    expect($('[data-action]')).toBeNull();
    saveScore('1', { correct: 7, total: 10 });
    go('#/about');
    go('#/review');
    expect(text('.eyebrow')).toBe('Review');
    expect(text('.progress-text')).toBe('Question 1 of 10');
    expect($('.back').getAttribute('href')).toBe('#/');
  });

  it('offers text and email links when the phone has no share sheet', async () => {
    stop = startApp(root());
    click('[data-share]');
    await vi.waitFor(() => expect($('[data-share-menu]').hidden).toBe(false));
    expect($('[data-share]').getAttribute('aria-expanded')).toBe('true');
  });

  it('opens the phone’s share sheet when there is one', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      value: share,
    });
    stop = startApp(root());
    click('[data-share]');
    await vi.waitFor(() => expect(share).toHaveBeenCalled());
    expect($('[data-share-menu]').hidden).toBe(true);
    Reflect.deleteProperty(navigator, 'share');
  });

  it('goes back to the contents for an address it doesn’t know', () => {
    stop = startApp(root());
    go('#/chapter/99');
    expect(document.title).toBe('Oshikwanyama');
    go('#/lesson/99');
    expect(document.title).toBe('Oshikwanyama');
    go('#/chapter/99/verbs');
    expect(document.title).toBe('Oshikwanyama');
    go('#/nowhere');
    expect($$('.cards a')).toHaveLength(LESSONS.length + 1);
  });
});

describe('a chapter', () => {
  it('shows one part of the book, where it is in the book, a quiz button and the chapters either side', () => {
    stop = startApp(root());
    go('#/chapter/6');
    expect(document.title).toBe('Verbs - Oshikwanyama');
    expect(text('.eyebrow')).toBe('Chapter 6');
    expect(text('h1')).toBe('Verbs');
    expect(text('.summary')).toBe(
      'Concord tables and common active and stative verbs',
    );
    // Where it is in the book is behind the (i).
    const info = $<HTMLButtonElement>('[data-book-ref]');
    expect(info.getAttribute('aria-label')).toBe('Where this is in the book');
    expect($('#book-ref').hidden).toBe(true);
    info.click();
    expect($('#book-ref').hidden).toBe(false);
    expect(info.getAttribute('aria-expanded')).toBe('true');
    expect(text('.book-ref')).toBe('In Hai ti!: Owa dja peni? (page 13)');
    info.click();
    expect($('#book-ref').hidden).toBe(true);
    expect(info.getAttribute('aria-expanded')).toBe('false');
    expect($$('.pager a').map((a) => a.textContent)).toEqual(['Back', 'Next']);
    expect($$('.pager a').map((a) => a.getAttribute('aria-label'))).toEqual([
      'Back: Chapter 5',
      'Next: Chapter 7',
    ]);
    expect($('.book-ref [lang="kj"]').textContent).toBe('Owa dja peni?');
    expect($('.toc')).toBeNull();
    expect($('.quiz-bar a').getAttribute('href')).toBe('#/quiz/6');
    expect($('.best')).toBeNull();
    expect($$('.pager a').map((a) => a.getAttribute('href'))).toEqual([
      '#/chapter/5',
      '#/chapter/7',
    ]);
    go('#/chapter/5');
    expect(text('.eyebrow')).toBe('Chapter 5');
  });

  it('puts the word lists before the dialogues that use them', () => {
    stop = startApp(root());
    go('#/chapter/1');
    const kinds = $$('main > table.vocab, main > dl.dialogue').map(
      (el) => el.tagName,
    );
    expect(kinds[0]).toBe('TABLE');
    expect(kinds).toContain('DL');
  });

  it('sends older addresses to the right chapter', async () => {
    stop = startApp(root());
    go('#/chapter/3/verbs');
    await vi.waitFor(() => expect(location.hash).toBe('#/chapter/6'));
    go('#/lesson/3.3');
    await vi.waitFor(() => expect(location.hash).toBe('#/chapter/7'));
    go('#/lesson/2');
    await vi.waitFor(() => expect(location.hash).toBe('#/chapter/4'));
    go('#/lesson/a');
    await vi.waitFor(() => expect(location.hash).toBe('#/chapter/45'));
    go('#/chapter/3/gone');
    await vi.waitFor(() => expect(document.title).toBe('Oshikwanyama'));
  });

  it('joins a person’s + and − rows in the concord tables', () => {
    stop = startApp(root());
    go('#/chapter/6');
    const table = $('table.grid');
    expect(table.querySelectorAll('tbody tr')).toHaveLength(12);
    const ame = table.querySelector('tbody th')!;
    expect(ame.textContent).toBe('Ame');
    expect(ame.getAttribute('rowspan')).toBe('2');
    expect(table.querySelector('.sign')!.getAttribute('aria-label')).toBe(
      'Yes',
    );
    expect(
      table
        .querySelectorAll('tbody tr')[1]
        .querySelector('.sign')!
        .getAttribute('aria-label'),
    ).toBe('Not');
  });

  it('shows the best quiz score, and no back link on the first chapter', () => {
    saveScore('1', { correct: 4, total: 5 });
    stop = startApp(root());
    go('#/chapter/1');
    expect(text('.best')).toBe('Best score: 4 of 5');
    expect($$('.pager a').map((a) => a.getAttribute('href'))).toEqual([
      '#/chapter/2',
    ]);
    go('#/chapter/47');
    expect(text('.eyebrow')).toBe('Chapter 47');
    expect(text('.book-ref')).toBe('In Hai ti!: Efe nge! (page 83)');
    // The last chapter: nothing after it.
    expect($$('.pager a').map((a) => a.getAttribute('href'))).toEqual([
      '#/chapter/46',
    ]);
    expect($('.pager a').getAttribute('aria-label')).toBe('Back: Chapter 46');
    go('#/chapter/10');
    expect(text('.summary')).toBe(
      'Saying what you usually do, with its concord table',
    );
    expect(text('table.grid caption, main h2')).toBe(
      'Subject Concords for Habitual Actions',
    );
    go('#/chapter/1');
    expect($('.summary')).toBeNull(); // no subtitle
  });

  it('draws every kind of block', () => {
    const html = (b: Parameters<typeof blockHtml>[0]) => {
      const div = document.createElement('div');
      div.innerHTML = blockHtml(b);
      return div;
    };
    expect(
      html({ type: 'text', text: 'Say _Ehee_.' }).querySelector(
        'em[lang="kj"]',
      )!.textContent,
    ).toBe('Ehee');
    expect(
      html({ type: 'heading', text: 'Ngeno' }).querySelector('h2'),
    ).not.toBeNull();
    expect(
      html({
        type: 'reading',
        title: 'Recipe',
        paragraphs: ['Tula omeva.'],
      }).querySelector('.reading p[lang="kj"]'),
    ).not.toBeNull();
    const dialogue = html({
      type: 'dialogue',
      lines: [
        ['A', 'Ehee.'],
        ['', '(driving)'],
      ],
    });
    expect(dialogue.querySelector('dd[lang="kj"]')!.textContent).toBe('Ehee.');
    expect(dialogue.querySelector('.stage')!.textContent).toBe('(driving)');
    const words = html({
      type: 'words',
      title: 'Days',
      rows: [['Monday', 'Omaandaxa']],
      notes: ['A _note_.'],
    });
    expect(words.querySelector('td[lang="kj"]')!.textContent).toBe('Omaandaxa');
    expect(words.querySelector('.notes em')!.textContent).toBe('note');
    expect(
      html({ type: 'examples', rows: [['a', 'b']] })
        .querySelector('li span:last-child')!
        .getAttribute('lang'),
    ).toBe('kj');
    expect(
      html({ type: 'examples', from: 'oshikwanyama', rows: [['a', 'b']] })
        .querySelector('li span')!
        .getAttribute('lang'),
    ).toBe('kj');
    expect(
      html({
        type: 'examples',
        from: 'both',
        rows: [['a', 'b']],
      }).querySelectorAll('[lang="kj"]'),
    ).toHaveLength(2);
    expect(
      html({ type: 'list', items: ['one'] }).querySelectorAll('li'),
    ).toHaveLength(1);
    expect(
      html({
        type: 'tip',
        title: 'Quick Tip',
        blocks: [{ type: 'text', text: 'x' }],
      }).querySelector('.tip h2')!.textContent,
    ).toBe('Quick Tip');
    expect(
      html({ type: 'culture', items: ['Greet first.'] }).querySelector(
        '.culture li',
      )!.textContent,
    ).toBe('Greet first.');
    expect(
      html({
        type: 'proverb',
        oshikwanyama: 'Okuti kwa dala.',
        english: 'x',
        meaning: 'y',
      })
        .querySelector('blockquote')!
        .getAttribute('lang'),
    ).toBe('kj');
    const practice = html({
      type: 'practice',
      title: 'Exercise 1',
      instruction: 'Do it.',
      example: 'e',
      items: ['a'],
      dialogue: [['A', 'b']],
    });
    expect(practice.querySelector('summary')!.textContent).toBe(
      'Practice: Exercise 1',
    );
    expect(practice.querySelector('.example')!.textContent).toBe('Example: e');
    expect(practice.querySelector('.dialogue')).not.toBeNull();
    expect(
      html({
        type: 'practice',
        title: 'Exercise 2',
        instruction: '',
      }).querySelector('.instruction-text'),
    ).toBeNull();
    const song = html({
      type: 'song',
      title: 'Owambo',
      note: 'Sing it.',
      verses: [['a', 'b']],
    });
    expect(song.querySelector('p[lang="kj"]')!.innerHTML).toBe('a<br>b');
    expect(
      html({ type: 'song', title: 'x', verses: [['a']] }).querySelector(
        '.note',
      ),
    ).toBeNull();
    expect(
      html({
        type: 'table',
        head: ['', 'x'],
        rows: [['a', 'b']],
      }).querySelector('.visually-hidden'),
    ).not.toBeNull();
  });
});

describe('the look-up pages', () => {
  it('sends the old Grammar and grammar reference pages home', () => {
    stop = startApp(root());
    go('#/reference');
    expect(document.title).toBe('Oshikwanyama');
    go('#/grammar');
    expect(document.title).toBe('Oshikwanyama');
  });

  it('searches every word in English or Oshikwanyama', () => {
    stop = startApp(root());
    go('#/words');
    const shown = () => $$('[data-words] li').filter((li) => !li.hidden);
    expect(shown()).toHaveLength(WORDS.length);
    expect(text('[data-count]')).toBe(`${WORDS.length} words and phrases`);
    const input = $<HTMLInputElement>('[data-search]');
    input.value = 'OSHIKOMBO';
    input.dispatchEvent(new Event('input'));
    expect(shown().length).toBeGreaterThan(1);
    expect(shown()[0].textContent).toContain('Goat');
    input.value = 'grandmother';
    input.dispatchEvent(new Event('input'));
    expect(text('[data-count]')).toBe('1 match');
    expect(shown()[0].querySelector('a')!.getAttribute('href')).toBe(
      '#/chapter/13',
    );
    expect(shown()[0].querySelector('.w-where')!.textContent).toBe(
      'Chapter 13',
    );
  });

  it('lists every proverb, with no links back to the chapters', () => {
    stop = startApp(root());
    go('#/proverbs');
    expect($$('.proverbs li')).toHaveLength(PROVERBS.length);
    expect(text('.proverb-text')).toBe(PROVERBS[0].oshikwanyama);
    expect($$('.proverbs a')).toHaveLength(0);
  });

  it('hides each proverb’s translation until it’s shown', () => {
    stop = startApp(root());
    go('#/proverbs');
    const reveals = $$<HTMLDetailsElement>('.proverbs details');
    expect(reveals).toHaveLength(PROVERBS.length);
    expect(reveals.every((d) => !d.open)).toBe(true);
    expect(reveals[0].querySelector('.translation')!.textContent).toBe(
      PROVERBS[0].english,
    );
  });
});

describe('Settings and About', () => {
  it('chooses light or dark, showing the choice', () => {
    stop = startApp(root());
    go('#/settings');
    expect(document.title).toBe('Settings - Oshikwanyama');
    click('[data-appearance="dark"]');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect($('[data-appearance="auto"]').getAttribute('aria-pressed')).toBe(
      'false',
    );
    click('[data-appearance="auto"]');
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('shows the About page', () => {
    stop = startApp(root());
    go('#/about');
    expect(document.title).toBe('About - Oshikwanyama');
    expect($('.about').textContent).toContain('Hai ti!');
  });
});

describe('a quiz', () => {
  const choice: Question = {
    type: 'multiple-choice',
    prompt: 'Morning',
    options: ['Ongula', 'Oufiku', 'Onguloshi'],
    correct: 'Ongula',
    explanation: 'Ongula is morning.',
    optionsLang: 'kj',
  };
  const typed: Question = {
    type: 'fill-blank',
    prompt: 'Seven',
    answer: 'Heyali',
    hint: 'It starts with H',
    promptLang: 'kj',
  };
  const match: Question = {
    type: 'matching',
    prompt: '',
    pairs: [
      { English: 'I', Oshikwanyama: 'Ame' },
      { English: 'You', Oshikwanyama: 'Ove' },
    ],
  };
  const order: Question = {
    type: 'ordering',
    prompt: '',
    items: ['Imwe', 'Mbali', 'Nhatu'],
  };

  const quiz = (questions: Question[]) =>
    new QuizPage(root(), chapterQuiz(findLesson('4')!), Math.random, questions);
  const action = () => $<HTMLButtonElement>('[data-action]');

  it('starts from the chapter, and comes back to it', () => {
    stop = startApp(root());
    go('#/quiz/4');
    expect(document.title).toBe(
      'Quiz: Food, needs and polite requests - Oshikwanyama',
    );
    expect(text('.eyebrow')).toBe('Quiz: Food, needs and polite requests');
    expect(text('.progress-text')).toBe('Question 1 of 10');
    expect($('.back').getAttribute('href')).toBe('#/chapter/4');
    expect(text('.back')).toBe('Chapter 4');
  });

  it('marks multiple choice, showing the right answer and why', () => {
    quiz([choice, choice]);
    expect(text('.instruction')).toBe('Choose the answer');
    expect($('.option').getAttribute('lang')).toBe('kj');
    expect(action().disabled).toBe(true);
    click('[data-option="1"]');
    click('[data-option="2"]');
    expect($('[data-option="1"]').getAttribute('aria-pressed')).toBe('false');
    action().click();
    expect($('[data-option="0"]').classList.contains('right')).toBe(true);
    expect($('[data-option="2"]').classList.contains('wrong')).toBe(true);
    expect(text('[data-feedback]')).toBe(
      'Not quite. The answer is: Ongula Ongula is morning.',
    );
    click('[data-option="0"]'); // too late to change
    expect($('[data-option="0"]').getAttribute('aria-pressed')).toBe('false');
    action().click();
    click('[data-option="0"]');
    action().click();
    expect(text('[data-feedback]')).toBe('Right! Ongula is morning.');
    expect(action().textContent).toBe('See your score');
    action().click();
    expect(text('h1')).toBe('You got 1 of 2 right');
    expect(bestScore('4')).toEqual({ correct: 1, total: 2 });
    expect($('.stack a').getAttribute('href')).toBe('#/chapter/4');
  });

  it('marks typed answers loosely, with Enter to check', () => {
    quiz([typed, { ...typed, accept: ['Heyali', 'Seven'] }]);
    expect($('.prompt').getAttribute('lang')).toBe('kj');
    expect(text('.hint')).toBe('Hint: It starts with H');
    const input = $<HTMLInputElement>('[data-input]');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); // nothing typed: nothing happens
    expect(action().textContent).toBe('Check');
    input.value = ' heyali ';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(text('[data-feedback]')).toBe('Right!');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); // Enter again moves on
    const next = $<HTMLInputElement>('[data-input]');
    next.value = 'seven';
    next.dispatchEvent(new Event('input'));
    action().click();
    expect(text('[data-feedback]')).toBe('Right!');
  });

  it('shows the answer to a wrong typed answer', () => {
    quiz([typed]);
    const input = $<HTMLInputElement>('[data-input]');
    input.value = 'Hetatu';
    input.dispatchEvent(new Event('input'));
    action().click();
    expect(text('[data-feedback]')).toBe('Not quite. The answer is: Heyali');
    expect(input.classList.contains('wrong')).toBe(true);
  });

  it('matches pairs, counting it right only if there was no wrong try', () => {
    quiz([match, match]);
    expect(text('.instruction')).toBe('Tap a word, then tap its meaning');
    expect($('.prompt')).toBeNull();
    expect(action().hidden).toBe(true);
    click('[data-word="0"]');
    click('[data-word="1"]'); // changing your mind
    expect($('[data-word="0"]').getAttribute('aria-pressed')).toBe('false');
    click('[data-meaning="1"]');
    expect($('[data-word="1"]').classList.contains('matched')).toBe(true);
    click('[data-word="1"]'); // already matched: nothing happens
    click('[data-meaning="0"]');
    click('[data-word="0"]');
    expect(text('[data-feedback]')).toBe('Right! Every pair, first time.');
    action().click();
    click('[data-word="0"]');
    click('[data-meaning="1"]');
    expect($('[data-meaning="1"]').classList.contains('wrong')).toBe(true);
    expect(text('[data-feedback]')).toBe('Not a match. Try again.');
    click('[data-word="0"]');
    click('[data-meaning="0"]');
    click('[data-word="1"]');
    click('[data-meaning="1"]');
    expect(text('[data-feedback]')).toBe('All matched, but not first time.');
    action().click();
    expect(text('h1')).toBe('You got 1 of 2 right');
  });

  it('puts items in order with the arrows', () => {
    // Shuffles that always pick the first item give: Mbali, Nhatu, Imwe.
    vi.spyOn(Math, 'random').mockReturnValue(0);
    quiz([order, order]);
    const items = () => $$('.order-text').map((e) => e.textContent);
    expect(items()).toEqual(['Mbali', 'Nhatu', 'Imwe']);
    click('[data-move="2"][data-by="-1"]');
    expect(document.activeElement).toBe($('[data-move="1"][data-by="-1"]'));
    click('[data-move="1"][data-by="-1"]');
    expect(items()).toEqual(['Imwe', 'Mbali', 'Nhatu']);
    expect(document.activeElement).toBe($('[data-move="0"][data-by="1"]'));
    action().click();
    expect(text('[data-feedback]')).toBe('Right!');
    action().click();
    action().click();
    expect(text('[data-feedback]')).toBe(
      'Not quite. The answer is: Imwe, Mbali, Nhatu',
    );
  });

  it('cheers a perfect score, notes a new best, and starts again', () => {
    saveScore('4', { correct: 0, total: 1 });
    quiz([choice]);
    click('[data-option="0"]');
    action().click();
    action().click();
    expect(text('.summary')).toBe(
      'Every one right. Well done! That’s your best score yet.',
    );
    click('[data-again]');
    expect(text('.progress-text')).toBe('Question 1 of 1');
  });

  it('finishes a Review without saving a score, and leads back to the contents', () => {
    new QuizPage(root(), reviewQuiz([findLesson('1')!]), Math.random, [choice]);
    expect(text('.eyebrow')).toBe('Review');
    click('[data-option="1"]');
    action().click();
    action().click();
    expect(text('h1')).toBe('You got 0 of 1 right');
    expect(text('.summary')).toBe('Look over those chapters and try again.');
    expect($$('.stack a').map((a) => a.getAttribute('href'))).toEqual(['#/']);
    expect(localStorage.getItem('oshikwanyama:scores')).toBeNull();
  });

  it('suggests another look at the chapter after a low score', () => {
    quiz([choice, choice, choice, choice]);
    for (let i = 0; i < 4; i++) {
      click(`[data-option="${i < 3 ? 0 : 1}"]`);
      action().click();
      action().click();
    }
    expect(text('.summary')).toBe('Nicely done.');
    quiz([choice]);
    click('[data-option="1"]');
    action().click();
    action().click();
    expect(text('.summary')).toBe('Look over the chapter and try again.');
  });
});
