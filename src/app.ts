// The app: the book's contents, each chapter and its quiz, and the pages that gather things
// from every chapter (words, proverbs). Pages are picked by the address after
// # so the back button and links just work.
import { findChapter, findLesson, LESSONS, lessonsOf, type Lesson } from './book';
import { lessonHtml, proverbsHtml, setUpLesson, setUpWords, wordsHtml } from './chapter';
import { backLink, esc } from './html';
import { chapterQuiz, QuizPage, reviewQuiz } from './quizPage';
import { bestScore } from './progress';
import { mountAbout } from './about';
import { BACK_ICON, GEAR_ICON, INFO_ICON, SEARCH_ICON, SHARE_ICON } from './icons';
import { openShareSheet, shareLinks } from './share';
import { getAppearance, setAppearance, type Appearance } from './theme';

const lessonCard = (l: Lesson) => {
  const best = bestScore(l.id);
  return `<li><a class="card link-card" href="#/chapter/${l.id}">
    <span class="card-num" aria-hidden="true">${l.id}</span>
    <span class="card-text"><span class="card-title">${esc(l.title)}</span>${l.subtitle ? `<span class="card-sub">${esc(l.subtitle)}</span>` : ''}${
      best ? `<span class="card-best">Best quiz score: ${best.correct} of ${best.total}</span>` : ''
    }</span>
  </a></li>`;
};


const moreCard = (href: string, titleText: string, sub: string) =>
  `<li><a class="card link-card" href="${href}"><span class="card-text"><span class="card-title">${titleText}</span><span class="card-sub">${sub}</span></span></a></li>`;

function homeHtml(): string {
  const links = shareLinks();
  return `<header class="topbar icons-only">
  <a class="top-action top-icon" href="#/words" aria-label="Search the words">${SEARCH_ICON}</a>
  <button type="button" class="top-action top-icon" data-share aria-label="Share" aria-expanded="false">${SHARE_ICON}</button>
  <a class="top-action top-icon" href="#/settings" aria-label="Settings">${GEAR_ICON}</a>
  <a class="top-action top-icon" href="#/about" aria-label="About">${INFO_ICON}</a>
</header>
<div class="share-menu" data-share-menu hidden>
  <a class="btn" href="${links.text}">Send a text</a>
  <a class="btn secondary" href="${links.email}">Send an email</a>
</div>
<main class="page">
  <h1 lang="kj" class="home-title">Oshikwanyama</h1>
  <ul class="cards">${LESSONS.map(lessonCard).join('')}</ul>
  <ul class="cards look-up">
    ${moreCard('#/proverbs', 'Proverbs', 'Sayings and meanings')}
  </ul>
  ${reviewBar()}
</main>`;
}

/** The chapters whose quizzes are done, in order: what the Review asks about. */
const finished = (): Lesson[] => LESSONS.filter((l) => bestScore(l.id));

/** The Review button, kept at the bottom of the screen; it waits until a chapter's quiz is done. */
function reviewBar(): string {
  const n = finished().length;
  return `<div class="quiz-bar review-bar">${
    n
      ? `<a class="btn" href="#/review">Review</a><p class="best">Questions from the ${n === 1 ? 'chapter' : `${n} chapters`} you’ve finished</p>`
      : '<button type="button" class="btn" disabled>Review</button><p class="best">Finish a chapter’s quiz to review it here</p>'
  }</div>`;
}

const nothingToReviewHtml = () => `${backLink('#/', 'Contents')}
<main class="page">
  <h1>Review</h1>
  <p class="summary">Finish a chapter’s quiz, and its questions will come back here for review.</p>
</main>`;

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

/**
 * Where an older address now goes: #/chapter/3/verbs (a part of the book's chapter 3), and
 * #/lesson/3.2 or #/lesson/a (from when the book's numbering was kept).
 */
function movedTo(hash: string): Lesson | undefined {
  const [, book, slug] = /^#\/chapter\/([a-z0-9]+)\/([\w-]+)$/.exec(hash) ?? [];
  if (book) {
    const from = findChapter(book);
    return from && lessonsOf(from).find((l) => l.slug === slug);
  }
  const [, chapter, part] = /^#\/lesson\/([a-z0-9]+)(?:\.(\d+))?$/.exec(hash) ?? [];
  const from = chapter ? findChapter(chapter) : undefined;
  return from ? lessonsOf(from)[Number(part ?? 1) - 1] : undefined;
}

/** Shows the page for the current address, and follows changes to it. */
export function startApp(root: HTMLElement): () => void {
  const show = () => {
    const moved = movedTo(location.hash);
    if (moved) {
      location.replace(`#/chapter/${moved.id}`);
      return;
    }
    const [, page, id] = /^#\/(chapter|quiz)\/(\d+)$/.exec(location.hash) ?? [];
    const lesson = page ? findLesson(id) : undefined;
    if (lesson && page === 'chapter') {
      document.title = `${lesson.title} - Oshikwanyama`;
      root.innerHTML = lessonHtml(lesson);
      setUpLesson(root);
    } else if (lesson) {
      document.title = `Quiz: ${lesson.title} - Oshikwanyama`;
      new QuizPage(root, chapterQuiz(lesson));
    } else if (location.hash === '#/review') {
      document.title = 'Review - Oshikwanyama';
      const done = finished();
      if (done.length) new QuizPage(root, reviewQuiz(done));
      else root.innerHTML = nothingToReviewHtml();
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

