import { el } from './treeHelpers';

export const combinatorSelectors = [
  {
    id: 'descendant-selector',
    name: 'Descendant Selector',
    symbol: 'div p',
    definition:
      'The descendant selector (a single space) matches an element that is nested anywhere inside another element — at any depth, not just directly inside it.',
    syntax: `.container p {\n  color: #475569;\n}`,
    explanation:
      "Separate two selectors with a space to mean 'find any <p> that lives inside .container, no matter how deeply nested'. Both a direct child paragraph and a paragraph buried inside several other elements will match.",
    selector: '.container p',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('p', { text: 'Direct child paragraph of .container' }),
      el('section', { cls: 'box' }, [
        el('p', { text: 'Paragraph nested inside <section class="box">' }),
        el('span', {}, [el('em', { text: 'an inline element, not a <p>' })]),
      ]),
    ]),
    industryUsage:
      'Extremely common for scoping styles to a component, e.g. `.card p`, `.sidebar a`, ensuring only paragraphs/links inside that component are affected — regardless of nesting depth.',
    interview: {
      q: 'What is the difference between the descendant selector and the child selector?',
      a: 'The descendant selector (space) matches an element at ANY depth inside an ancestor, while the child selector (`>`) only matches elements that are DIRECT children — one level down.',
    },
    keyPoints: [
      'Written as a space between two selectors: `A B`',
      'Matches B anywhere inside A, at any nesting depth',
      'One of the most-used combinators for scoping styles',
      'Order matters: `.container p` ≠ `p .container`',
    ],
  },
  {
    id: 'child-selector',
    name: 'Child Selector',
    symbol: 'div > p',
    definition:
      'The child selector (`>`) matches an element only if it is a direct (immediate) child of the specified parent — exactly one level of nesting down.',
    syntax: `.container > p {\n  color: #16a34a;\n  font-weight: 600;\n}`,
    explanation:
      "Place a greater-than sign between two selectors to mean 'only direct children'. Unlike the descendant selector, paragraphs nested inside another wrapper element will NOT match, even if that wrapper is inside .container.",
    selector: '.container > p',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('p', { text: 'Direct child paragraph of .container' }),
      el('section', { cls: 'box' }, [
        el('p', { text: 'Paragraph nested inside <section class="box"> — NOT a direct child' }),
      ]),
      el('p', { text: 'Another direct child paragraph' }),
    ]),
    industryUsage:
      'Used to style only the immediate layer of a component without accidentally affecting deeply nested children, e.g. `.menu > li` for top-level menu items only, leaving nested submenu items untouched.',
    interview: {
      q: 'Why might `.menu > li` be preferred over `.menu li` in a nested navigation menu?',
      a: '`.menu li` would match every <li>, including those inside nested submenus, applying the style everywhere. `.menu > li` restricts the rule to only the top-level menu items, leaving nested submenu <li> elements unaffected.',
    },
    keyPoints: [
      'Written as a greater-than sign: `A > B`',
      'Matches B only if it is an immediate child of A',
      'Stricter and more predictable than the descendant selector',
      'Great for component "top layer" styling (e.g. top-level menu items)',
    ],
  },
  {
    id: 'adjacent-sibling-selector',
    name: 'Adjacent Sibling Selector',
    symbol: 'h2 + p',
    definition:
      'The adjacent sibling selector (`+`) matches an element only if it is immediately preceded by a specified sibling element — the very next element at the same level.',
    syntax: `h2 + p {\n  font-size: 1.1rem;\n  margin-top: 0;\n}`,
    explanation:
      "The plus sign means 'the element that comes IMMEDIATELY after'. Here, only the very first paragraph right after an <h2> gets styled — any later paragraphs are skipped, even if they are siblings.",
    selector: 'h2 + p',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('h2', { text: 'Section Heading' }),
      el('p', { text: 'This paragraph is immediately after the heading — matches h2 + p' }),
      el('p', { text: 'This second paragraph is NOT immediately after the heading' }),
      el('span', { text: 'A span sibling' }),
    ]),
    industryUsage:
      'Used for fine-grained spacing tweaks — e.g. removing the top margin of the paragraph that directly follows a heading, or adding spacing after an image that is immediately followed by a caption.',
    interview: {
      q: 'How does `h2 + p` differ from `h2 ~ p`?',
      a: '`h2 + p` matches only the single paragraph that comes immediately after the <h2> (its very next sibling). `h2 ~ p` matches EVERY paragraph that comes after the <h2> at the same level, regardless of how many other elements sit in between.',
    },
    keyPoints: [
      'Written as a plus sign: `A + B`',
      'Matches B only if it is the very next sibling after A',
      'Only ONE element can ever match per A (the immediate next one)',
      'Great for "first paragraph after a heading" style tweaks',
    ],
  },
  {
    id: 'general-sibling-selector',
    name: 'General Sibling Selector',
    symbol: 'h2 ~ p',
    definition:
      'The general sibling selector (`~`) matches all elements that share the same parent as a specified element and come after it in the document — not just the immediate next one.',
    syntax: `h2 ~ p {\n  color: #0d9488;\n}`,
    explanation:
      "The tilde means 'any sibling that comes after, no matter the gap'. Every <p> that appears anywhere after the <h2> — at the same nesting level — gets styled, even if other elements sit between them.",
    selector: 'h2 ~ p',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('h2', { text: 'Section Heading' }),
      el('p', { text: 'First paragraph after the heading — matches h2 ~ p' }),
      el('span', { text: 'An unrelated span in between' }),
      el('p', { text: 'Second paragraph, still matches h2 ~ p' }),
    ]),
    industryUsage:
      'Useful for "everything after X" styling patterns, such as adding top spacing to every element that follows an introductory heading or alert banner within the same container.',
    interview: {
      q: 'If three paragraphs follow an <h2> with other elements mixed in between, how many will `h2 ~ p` match?',
      a: 'All three. The general sibling selector matches every sibling of the matching type that appears after the reference element, regardless of what other elements separate them.',
    },
    keyPoints: [
      'Written as a tilde: `A ~ B`',
      'Matches every B sibling that comes after A (same parent)',
      'Unlike `+`, can match multiple elements at once',
      'Order matters — B must come AFTER A in the markup',
    ],
  },
];
