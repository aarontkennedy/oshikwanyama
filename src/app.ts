// The app: the book's contents, each lesson and its quiz, and the pages that gather things
// from every lesson (Grammar Corners, words, proverbs). Pages are picked by the address after
// # so the back button and links just work.
import { APPENDICES, BOOK, CHAPTERS, findChapter, findLesson, GRAMMAR, lessonsOf, PROVERBS, WORDS, type Chapter, type Lesson } from './book';
import { chapterHeading, grammarHtml, lessonHtml, proverbsHtml, referenceHtml, setUpWords, wordsHtml } from './chapter';
import { esc } from './html';
import { QuizPage } from './quizPage';
import { bestScore } from './progress';
import { mountAbout } from './about';
import { BACK_ICON, GEAR_ICON, INFO_ICON, SHARE_ICON } from './icons';
import { openShareSheet, shareLinks } from './share';
import { getAppearance, setAppearance, type Appearance } from './theme';

const lessonCard = (l: Lesson) => {
  const best = bestScore(l.id);
  return `<li><a class="card link-card" href="#/lesson/${l.id}">
    <span class="card-num" aria-hidden="true">${l.id.toUpperCase()}</span>
    <span class="card-text"><span class="card-title">${esc(l.title)}</span>${l.grammar ? '<span class="card-sub">Grammar Corner</span>' : ''}${
      best ? `<span class="card-best">Best quiz score: ${best.correct} of ${best.total}</span>` : ''
    }</span>
  </a></li>`;
};

/** A book chapter's lessons, under its title. */
const chapterGroup = (c: Chapter) => `<section class="chapter-group">${chapterHeading(c)}<ul class="cards">${lessonsOf(c).map(lessonCard).join('')}</ul></section>`;

const moreCard = (href: string, titleText: string, sub: string) =>
  `<li><a class="card link-card" href="${href}"><span class="card-text"><span class="card-title">${titleText}</span><span class="card-sub">${sub}</span></span></a></li>`;

function homeHtml(): string {
  const links = shareLinks();
  return `<header class="topbar">
  <h1 lang="kj">Oshikwanyama</h1>
  <button type="button" class="top-action top-icon" data-share aria-label="Share" aria-expanded="false">${SHARE_ICON}</button>
  <a class="top-action top-icon" href="#/settings" aria-label="Settings">${GEAR_ICON}</a>
  <a class="top-action top-icon" href="#/about" aria-label="About">${INFO_ICON}</a>
</header>
<div class="share-menu" data-share-menu hidden>
  <a class="btn" href="${links.text}">Send a text</a>
  <a class="btn secondary" href="${links.email}">Send an email</a>
</div>
<main class="page">
  <p class="summary">A companion to <cite>${esc(BOOK.title)}</cite> by ${esc(BOOK.authors)}: the whole book in short lessons, with a quiz for each.</p>
  ${[...CHAPTERS, ...APPENDICES].map(chapterGroup).join('')}
  <h2 class="list-label look-up">Look things up</h2>
  <ul class="cards">
    ${moreCard('#/grammar', 'Grammar Corners', `${GRAMMAR.length} short grammar lessons, and the reference tables`)}
    ${moreCard('#/words', 'All the words', `${WORDS.length} words and phrases, searchable`)}
    ${moreCard('#/proverbs', 'Proverbs', `${PROVERBS.length} sayings and what they mean`)}
  </ul>
</main>`;
}

/** Share: the phone's share sheet, or text and email links where there isn't one. */
function setUpShare(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>('[data-share]')!;
  const menu = root.querySelector<HTMLElement>('[data-share-menu]')!;
  button.addEventListener('click', async () => {
    if (await openShareSheet()) return;
    menu.hidden = !menu.hidden;
    button.setAttribute('aria-expanded', String(!menu.hidden));
  });
}

/** A page under the list (About, Settings): back arrow, centered title. */
const subHeader = (title: string) =>
  `<header class="topbar sub"><a class="back-icon top-icon" href="#/" aria-label="Back to contents">${BACK_ICON}</a><h1>${title}</h1></header>`;

function showAbout(root: HTMLElement): void {
  root.innerHTML = `${subHeader('About')}<main class="page prose about"></main>`;
  mountAbout(root.querySelector<HTMLElement>('.about')!);
}

function showSettings(root: HTMLElement): void {
  const choices: [Appearance, string][] = [['auto', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']];
  const now = getAppearance();
  root.innerHTML = `${subHeader('Settings')}
<main class="page">
  <section class="setting">
    <h2>Appearance</h2>
    <div class="segmented" role="group" aria-label="Appearance">${choices
      .map(([id, label]) => `<button type="button" data-appearance="${id}" aria-pressed="${id === now}">${label}</button>`)
      .join('')}</div>
    <p class="setting-note">Automatic follows your phone’s light or dark mode.</p>
  </section>
</main>`;
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-appearance]');
  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      setAppearance(btn.dataset.appearance as Appearance);
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    }),
  );
}

/** Shows the page for the current address, and follows changes to it. */
export function startApp(root: HTMLElement): () => void {
  const show = () => {
    // Addresses from before the chapters were split into lessons: #/chapter/3/verbs.
    const [, oldId, oldPart] = /^#\/chapter\/([a-z0-9]+)(?:\/([\w-]+))?$/.exec(location.hash) ?? [];
    const old = oldId ? findChapter(oldId) : undefined;
    if (old) {
      const lessons = lessonsOf(old);
      location.replace(`#/lesson/${(lessons.find((l) => l.slug === oldPart) ?? lessons[0]).id}`);
      return;
    }
    const [, page, id] = /^#\/(lesson|quiz)\/([a-z0-9.]+)$/.exec(location.hash) ?? [];
    const lesson = page ? findLesson(id) : undefined;
    if (lesson && page === 'lesson') {
      document.title = `${lesson.title} - Oshikwanyama`;
      root.innerHTML = lessonHtml(lesson);
    } else if (lesson) {
      document.title = `Quiz: ${lesson.title} - Oshikwanyama`;
      new QuizPage(root, lesson);
    } else if (location.hash === '#/grammar') {
      document.title = 'Grammar Corners - Oshikwanyama';
      root.innerHTML = grammarHtml();
    } else if (location.hash === '#/reference') {
      document.title = 'Grammar reference - Oshikwanyama';
      root.innerHTML = referenceHtml();
    } else if (location.hash === '#/words') {
      document.title = 'All the words - Oshikwanyama';
      root.innerHTML = wordsHtml();
      setUpWords(root);
    } else if (location.hash === '#/proverbs') {
      document.title = 'Proverbs - Oshikwanyama';
      root.innerHTML = proverbsHtml();
    } else if (location.hash === '#/about') {
      document.title = 'About - Oshikwanyama';
      showAbout(root);
    } else if (location.hash === '#/settings') {
      document.title = 'Settings - Oshikwanyama';
      showSettings(root);
    } else {
      document.title = 'Oshikwanyama';
      root.innerHTML = homeHtml();
      setUpShare(root);
    }
    document.documentElement.scrollTop = 0;
  };
  window.addEventListener('hashchange', show);
  show();
  return () => window.removeEventListener('hashchange', show);
}

