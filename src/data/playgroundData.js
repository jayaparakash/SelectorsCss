import { el } from './treeHelpers';

// A richer "mini page" sandbox so students can experiment with almost any
// selector type: classes, ids, attributes, nesting, and sibling relationships.
export const playgroundTree = el('div', { cls: 'app', id: 'app' }, [
  el('header', { cls: 'site-header' }, [
    el('h1', { text: 'My Website' }),
    el('nav', {}, [
      el('a', { cls: 'nav-link', attrs: { href: '#home' }, text: 'Home' }),
      el('a', { cls: 'nav-link', attrs: { href: '#about' }, text: 'About' }),
      el('a', { cls: 'nav-link active', attrs: { href: '#contact' }, text: 'Contact' }),
    ]),
  ]),
  el('main', {}, [
    el('section', { cls: 'card featured', attrs: { 'data-type': 'primary' } }, [
      el('h2', { text: 'Featured Article' }),
      el('p', { text: 'This is the featured article description text.' }),
      el('a', { cls: 'btn', attrs: { href: 'https://example.com' }, text: 'Read more' }),
    ]),
    el('section', { cls: 'card', attrs: { 'data-type': 'secondary' } }, [
      el('h2', { text: 'Second Article' }),
      el('p', { cls: 'intro', text: 'First paragraph of the second card.' }),
      el('p', { text: 'Second paragraph of the second card.' }),
      el('ul', {}, [
        el('li', { text: 'Point one' }),
        el('li', { text: 'Point two' }),
        el('li', { text: 'Point three' }),
      ]),
    ]),
    el('section', { cls: 'card', attrs: { 'data-type': 'secondary' } }, [
      el('h2', { text: 'Third Article' }),
      el('p', { text: 'Some content for the third card.' }),
      el('a', { cls: 'btn download', attrs: { href: 'report.pdf' }, text: 'Download PDF' }),
    ]),
  ]),
  el('footer', {}, [el('p', { text: '© 2026 My Website. All rights reserved.' })]),
]);

// Quick-try chips shown above the input
export const playgroundExamples = [
  '.card',
  '.card.featured',
  'section.card p',
  '.card > h2',
  '#app .btn',
  'li:nth-child(2)',
  'a[href^="https"]',
  'a[href$=".pdf"]',
  '.card:nth-of-type(2)',
  'nav a:hover',
  '.nav-link.active',
  'p ~ ul',
];
