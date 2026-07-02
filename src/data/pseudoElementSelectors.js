import { el } from './treeHelpers';

export const pseudoElementSelectors = [
  {
    id: 'pseudo-before',
    name: '::before',
    symbol: '::before',
    definition:
      'The ::before pseudo-element creates a virtual first child inside the selected element, letting you insert generated content via the `content` property without adding extra HTML.',
    syntax: `.quote::before {\n  content: "\\201C";\n  font-size: 1.6em;\n  color: #ec4899;\n}`,
    explanation:
      "::before injects content immediately INSIDE the element, before its existing content. It does nothing on its own — the `content` property is required, even if it's just an empty string.",
    selector: '.quote::before',
    mode: 'pseudo',
    extraCSS: `.quote::before {\n  content: "\\201C ";\n  display: inline-block;\n  font-weight: 800;\n  font-size: 1.3em;\n  color: rgba(var(--accent-rgb), 0.85);\n}`,
    tree: el('blockquote', {
      cls: 'quote',
      text: 'Design is not just what it looks like. Design is how it works.',
    }),
    industryUsage:
      'Used for decorative icons, custom bullet points, quotation marks, tooltips, badges, and the classic "clearfix" hack — all without cluttering the HTML markup.',
    interview: {
      q: "Why won't ::before appear on the page if you forget the `content` property?",
      a: '::before and ::after generate NO box at all unless `content` is explicitly set (even `content: ""` works). Without it, the browser treats the pseudo-element as if it does not exist in the render tree.',
    },
    keyPoints: [
      "Inserts generated content BEFORE an element's real content, inside it",
      'Requires the `content` property to render at all',
      'Cannot be applied to replaced elements like <img> or <input>',
      'Commonly used for icons, decorative quotes, and clearfix',
    ],
  },
  {
    id: 'pseudo-after',
    name: '::after',
    symbol: '::after',
    definition:
      'The ::after pseudo-element creates a virtual last child inside the selected element, letting you append generated content via the `content` property.',
    syntax: `.tag::after {\n  content: " ✨";\n  color: #ec4899;\n}`,
    explanation:
      '::after works just like ::before, but the generated content is placed AFTER the element’s existing content, as its last child — a popular spot for badges, icons, and arrows.',
    selector: '.tag::after',
    mode: 'pseudo',
    extraCSS: `.tag::after {\n  content: " \\2728";\n  display: inline-block;\n  font-size: 1em;\n}`,
    tree: el('div', { cls: 'container' }, [
      el('span', { cls: 'tag', text: 'New Feature' }),
    ]),
    industryUsage:
      'Used for adding badges, "external link" icons after anchors, tooltip arrows, required-field asterisks, and clearing floated layouts.',
    interview: {
      q: 'How do ::before and ::after differ in where they place generated content?',
      a: '::before inserts content as the first child of the element (appearing before its real content). ::after inserts content as the last child (appearing after its real content). Both remain logically inside the element, which matters for layout and accessibility.',
    },
    keyPoints: [
      "Inserts generated content AFTER an element's real content, inside it",
      'Also requires the `content` property to render',
      'Great for badges, icons, arrows, and "external link" indicators',
      'Often used together with ::before for symmetric decoration',
    ],
  },
  {
    id: 'pseudo-first-letter',
    name: '::first-letter',
    symbol: '::first-letter',
    definition:
      'The ::first-letter pseudo-element targets the very first letter of the first line of a block-level element’s text content — the classic "drop cap" effect.',
    syntax: `.story::first-letter {\n  font-size: 2.4em;\n  font-weight: 800;\n  color: #ec4899;\n}`,
    explanation:
      "Only the first character is affected — everything else in the paragraph stays the same. Because it behaves like an inline-level box, ::first-letter can accept font, color, and even float properties for true magazine-style drop caps.",
    selector: '.story::first-letter',
    mode: 'text',
    tree: el('p', {
      cls: 'story',
      text: 'Once upon a time, in a kingdom built entirely of stylesheets, every element knew exactly how it should look.',
    }),
    industryUsage:
      'Used in editorial/blog layouts to create elegant drop-cap intros for articles, similar to printed magazines and newspapers.',
    interview: {
      q: 'What kinds of CSS properties can be applied via ::first-letter that cannot be applied via ::selection?',
      a: '::first-letter behaves like an inline-level box, so it accepts box-related properties such as font-size, font-weight, color, margin, padding, and float. ::selection is far more limited — it only supports color, background-color, text-shadow, and text-decoration-related properties.',
    },
    keyPoints: [
      'Targets only the single first character of a block element',
      'Supports box-like properties: font-size, float, margin, padding',
      'Classic use case: drop caps in articles and editorial design',
      'Only works on block-level (or similar) containers',
    ],
  },
  {
    id: 'pseudo-first-line',
    name: '::first-line',
    symbol: '::first-line',
    definition:
      'The ::first-line pseudo-element styles the first rendered line of text inside a block container — which line that is can change depending on the element’s width.',
    syntax: `.story::first-line {\n  font-weight: 700;\n  color: #ec4899;\n  letter-spacing: 0.02em;\n}`,
    explanation:
      "Unlike ::first-letter, ::first-line affects however much text happens to wrap onto the first visual line. Resize the container and a different amount of text may be styled, because line-wrapping is recalculated.",
    selector: '.story::first-line',
    mode: 'text',
    tree: el('p', {
      cls: 'story',
      text: 'Once upon a time, in a kingdom built entirely of stylesheets, every element knew exactly how it should look and behave on the page.',
    }),
    industryUsage:
      'Used for magazine-style article intros — making the opening line of a story bold, larger, or differently colored to draw readers in.',
    interview: {
      q: 'Why might the text affected by ::first-line change when the browser window is resized?',
      a: '::first-line targets whatever text is rendered on the first line, which is determined by the element’s computed width and word-wrapping. Resizing the viewport can reflow the text, changing exactly which words fall on that first line.',
    },
    keyPoints: [
      'Styles whatever text wraps onto the first rendered line',
      'Only a limited set of (mostly text-related) properties apply',
      'Result can change responsively as the container is resized',
      'Common in editorial/blog "lede" paragraph styling',
    ],
  },
  {
    id: 'pseudo-selection',
    name: '::selection',
    symbol: '::selection',
    definition:
      'The ::selection pseudo-element styles the portion of an element’s content that the user has highlighted (selected) with the mouse, touch, or keyboard.',
    syntax: `.story::selection {\n  background: #ec4899;\n  color: #ffffff;\n}`,
    explanation:
      "Browsers apply a default blue highlight when text is selected — ::selection lets you replace that with colors that match your brand. Only a small set of properties (mostly color and background) actually take effect.",
    selector: '.story::selection',
    mode: 'selection',
    note: 'Try selecting (highlighting) the text below with your mouse or keyboard to see ::selection applied.',
    tree: el('p', {
      cls: 'story',
      text: 'Select some of this text with your mouse to see a custom highlight color in action.',
    }),
    industryUsage:
      "Used to make a site's text-selection highlight match its brand colors, creating a more polished, intentional feel when users copy text.",
    interview: {
      q: 'Which CSS properties can actually be applied via ::selection?',
      a: 'Only a limited set: color, background-color, text-shadow, and -webkit-text-stroke (plus some text-decoration properties). Layout-affecting properties like font-size, padding, or margin have no effect when applied through ::selection.',
    },
    keyPoints: [
      'Styles user-highlighted (selected) text',
      'Limited to color, background-color, text-shadow, text-stroke',
      'Great for matching text-selection color to brand identity',
      'Cannot change layout, spacing, or font size',
    ],
  },
];
