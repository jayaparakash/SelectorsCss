import { el } from './treeHelpers';

export const simpleSelectors = [
  {
    id: 'universal-selector',
    name: 'Universal Selector',
    symbol: '*',
    definition:
      'The universal selector matches an element of ANY type. It represents every single element in the document, or every element inside a particular parent.',
    syntax: `* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}`,
    explanation:
      "Think of * as saying 'select absolutely everything'. It's most commonly seen at the top of a stylesheet as part of a CSS reset, removing default spacing the browser adds to every element before custom styles take over.",
    selector: '*',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('h3', { text: 'Page Title' }),
      el('p', { text: 'A short paragraph of text.' }),
      el('span', { cls: 'tag', text: 'tag' }),
      el('ul', {}, [
        el('li', { text: 'List item one' }),
        el('li', { text: 'List item two' }),
      ]),
    ]),
    industryUsage:
      'Used heavily in CSS resets / normalizers, e.g. `* { box-sizing: border-box; }`, so every element on a page follows the same predictable sizing model.',
    interview: {
      q: 'Why is the universal selector considered the lowest priority in CSS specificity?',
      a: 'The universal selector `*` has a specificity of (0,0,0) — the lowest value possible. Almost any other selector (element, class, attribute, ID) will override it, which is exactly why it is safe to use for broad resets.',
    },
    keyPoints: [
      'Matches every element in the document, including <html> and <body>',
      'Has zero specificity (0,0,0) — the easiest rule to override',
      'Frequently combined with other selectors, e.g. `.card *`',
      'Great for resets, debugging layouts, and box-sizing fixes',
    ],
  },
  {
    id: 'element-selector',
    name: 'Element (Type) Selector',
    symbol: 'p',
    definition:
      'The type selector — also called an element selector — targets every instance of a given HTML tag name, such as all paragraphs, all list items, or all images.',
    syntax: `p {\n  color: #1f2937;\n  line-height: 1.6;\n}`,
    explanation:
      'Write the tag name exactly as it appears in your HTML, without angle brackets. Every element with that tag name anywhere in the matched scope receives the styling — perfect for setting consistent baseline styles.',
    selector: 'p',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('h3', { text: 'Article Heading' }),
      el('p', { text: 'First paragraph of the article.' }),
      el('p', { text: 'Second paragraph with more detail.' }),
      el('span', { cls: 'tag', text: 'span tag' }),
    ]),
    industryUsage:
      'Used for global typography and base element rules — e.g. styling every `<a>` link, every `<img>`, or every `<button>` consistently across a site.',
    interview: {
      q: 'What is the specificity value of a type selector, and how does it compare to a class selector?',
      a: 'A type selector has a specificity of (0,0,1). A class selector is (0,1,0), which is higher — so a class rule will beat a type rule when both target the same element with conflicting declarations.',
    },
    keyPoints: [
      'Targets ALL elements that share the same tag name',
      'Specificity = (0,0,1) — low, easily overridden',
      'Ideal for global/base styling (typography, resets)',
      'Can be combined with combinators, e.g. `ul li`, `article p`',
    ],
  },
  {
    id: 'class-selector',
    name: 'Class Selector',
    symbol: '.classname',
    definition:
      'The class selector matches every element that has the given value listed in its `class` attribute. It is written as a dot (.) followed by the class name.',
    syntax: `.highlight {\n  background: #fde68a;\n  font-weight: 600;\n}`,
    explanation:
      "Add `class=\"highlight\"` to any HTML element, then target it in CSS with `.highlight`. Multiple elements — even of different tags — can share the same class and receive identical styling.",
    selector: '.highlight',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('p', { text: 'A normal paragraph, nothing special here.' }),
      el('p', { cls: 'highlight', text: 'This paragraph has class="highlight".' }),
      el('span', { cls: 'highlight', text: 'A span with the same class.' }),
      el('p', { text: 'Another normal paragraph.' }),
    ]),
    industryUsage:
      'The backbone of component-based and utility-first CSS (BEM, Tailwind, design systems) — classes are reusable across unlimited elements and keep specificity predictable.',
    interview: {
      q: 'Can a single element have multiple classes, and how does that affect specificity?',
      a: 'Yes — e.g. `class="card highlight"`. Each class in a selector adds (0,1,0) to specificity, so `.card.highlight` together has a specificity of (0,2,0), higher than either class alone.',
    },
    keyPoints: [
      'Selects elements via the `class` attribute, prefixed with a dot',
      'Specificity = (0,1,0) per class used',
      'Reusable across many different elements/tags',
      'An element can have several space-separated classes',
    ],
  },
  {
    id: 'id-selector',
    name: 'ID Selector',
    symbol: '#idname',
    definition:
      'The ID selector matches the single element whose `id` attribute equals the given value. It is written as a hash (#) followed by the id name.',
    syntax: `#main-title {\n  font-size: 2rem;\n  color: #6366f1;\n}`,
    explanation:
      'An `id` should be unique within a page — no two elements should share one. Use `#` followed by the id name to target exactly that one element.',
    selector: '#main-title',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('h2', { id: 'main-title', text: 'Main Title (id="main-title")' }),
      el('p', { text: 'This paragraph has no id.' }),
      el('p', { text: 'Neither does this one.' }),
    ]),
    industryUsage:
      'Often used for unique page landmarks (`#header`, `#footer`) and as JavaScript/anchor-link hooks. Many style guides avoid using IDs purely for styling because of their high specificity.',
    interview: {
      q: 'Why do many style guides discourage using ID selectors for styling?',
      a: 'IDs carry very high specificity (1,0,0), which makes rules hard to override later and can lead to !important hacks. Classes are preferred for reusable, maintainable styling, while IDs are reserved for unique hooks/anchors.',
    },
    keyPoints: [
      'Selects exactly ONE element via its unique `id` attribute',
      'Specificity = (1,0,0) — very high, hard to override',
      'IDs must be unique per page (HTML validity rule)',
      'Best reserved for anchors, JS hooks, and ARIA references',
    ],
  },
  {
    id: 'grouping-selector',
    name: 'Grouping Selector',
    symbol: 'h2, .badge, #id',
    definition:
      'The grouping selector (the comma) applies one shared rule block to multiple, otherwise unrelated selectors at the same time.',
    syntax: `h3, .badge {\n  font-family: 'Poppins', sans-serif;\n  text-transform: uppercase;\n}`,
    explanation:
      'Instead of writing the same declarations over and over for several selectors, list them together separated by commas. CSS evaluates each one independently but applies the same styles to all matches.',
    selector: 'h3, .badge',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('h3', { text: 'Heading (h3)' }),
      el('p', { text: 'A regular paragraph.' }),
      el('span', { cls: 'badge', text: 'New' }),
      el('span', { cls: 'badge', text: 'Sale' }),
    ]),
    industryUsage:
      'Reduces duplication when many different elements need identical styling — e.g. resetting heading margins with `h1, h2, h3, h4 { margin: 0; }`.',
    interview: {
      q: 'Does grouping selectors with commas change each selector’s individual specificity?',
      a: 'No. Grouping is purely a shorthand for repeating the same declaration block. Each selector in the list keeps its own specificity and is matched independently against the document.',
    },
    keyPoints: [
      'Comma-separated list of selectors sharing one rule block',
      'Avoids repeating identical CSS declarations',
      'Each selector retains its own specificity',
      'Improves readability and keeps stylesheets DRY',
    ],
  },
];
