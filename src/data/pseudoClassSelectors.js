import { el } from './treeHelpers';

export const pseudoClassSelectors = [
  {
    id: 'pseudo-hover',
    name: ':hover',
    symbol: ':hover',
    definition:
      "The :hover pseudo-class applies styles to an element while the user's pointer (usually a mouse) is positioned over it — without clicking.",
    syntax: `.btn:hover {\n  background: #7c3aed;\n  color: #fff;\n  transform: translateY(-2px);\n}`,
    explanation:
      "It's a 'live' interaction state: as soon as the cursor moves over the element the styles apply, and as soon as it moves away they revert. Great for signalling that something is clickable.",
    selector: '.btn:hover',
    mode: 'interactive',
    note: "Click 'Apply Selector', then move your mouse over the purple button below to trigger :hover.",
    tree: el('div', { cls: 'container' }, [
      el('button', { cls: 'btn', text: 'Hover Me' }),
      el('button', { cls: 'btn-secondary', text: 'Normal Button' }),
    ]),
    industryUsage:
      'The most common interaction pseudo-class — buttons, links, navbar items, and cards almost always change appearance on hover to confirm they are interactive.',
    interview: {
      q: 'Why does relying only on :hover create accessibility problems?',
      a: 'Touchscreens have no persistent pointer hovering over elements, and keyboard users can’t "hover" at all. Hover-only interactions can become unusable for touch and keyboard users — pair :hover with :focus so keyboard navigation gets the same feedback.',
    },
    keyPoints: [
      'Triggers while the pointer is over the element, no click needed',
      'Reverts immediately when the pointer moves away',
      'Should be paired with :focus for keyboard accessibility',
      'Avoid hiding essential content behind hover-only states',
    ],
  },
  {
    id: 'pseudo-active',
    name: ':active',
    symbol: ':active',
    definition:
      'The :active pseudo-class applies while an element is in the process of being activated — the brief moment between pressing down and releasing a mouse button, touch, or key.',
    syntax: `.btn:active {\n  transform: scale(0.96);\n  background: #6d28d9;\n}`,
    explanation:
      "It's the shortest-lived interaction state. The styles apply only WHILE the mouse button is held down on the element, giving a satisfying 'pressed' feel before releasing.",
    selector: '.btn:active',
    mode: 'interactive',
    note: 'Click and HOLD the button below — the highlight applies only while the mouse button is pressed down.',
    tree: el('div', { cls: 'container' }, [
      el('button', { cls: 'btn', text: 'Press and Hold' }),
      el('button', { cls: 'btn-secondary', text: 'Normal Button' }),
    ]),
    industryUsage:
      'Gives tactile "pressed button" feedback on click, often combined with :hover and :focus to cover every stage of interaction.',
    interview: {
      q: 'What is the LVHA rule and why does it matter for :active?',
      a: 'LVHA stands for the recommended order :link, :visited, :hover, :active. Since rules of equal specificity that come later override earlier ones, writing them out of order can cause :hover or :active to never visually apply on links.',
    },
    keyPoints: [
      'Applies only during activation (mouse-down / key-down)',
      'Very short-lived — releases as soon as the press ends',
      'Follow the LVHA order when combined with :link/:visited/:hover',
      'Ideal for press/click feedback on buttons and touch targets',
    ],
  },
  {
    id: 'pseudo-focus',
    name: ':focus',
    symbol: ':focus',
    definition:
      'The :focus pseudo-class applies to an element while it has keyboard input focus — typically after being clicked, tapped, or navigated to with the Tab key.',
    syntax: `.input-field:focus {\n  outline: none;\n  border-color: #a855f7;\n  box-shadow: 0 0 0 3px rgba(168,85,247,0.3);\n}`,
    explanation:
      "Unlike :hover, :focus follows keyboard navigation too. It's the foundation of accessible forms — it tells every user, including those navigating by keyboard, exactly which field is currently active.",
    selector: '.input-field:focus',
    mode: 'interactive',
    note: 'Click inside the input field below to give it focus and see the glow appear.',
    tree: el('div', { cls: 'container' }, [
      el('label', { text: 'Your Name' }),
      el('input', { cls: 'input-field', attrs: { type: 'text', placeholder: 'Type here...' } }),
    ]),
    industryUsage:
      'Essential for accessible forms — clear focus styles help keyboard and screen-reader users understand exactly which element is active before they type or activate it.',
    interview: {
      q: 'Why should developers never set `outline: none` on :focus without providing a replacement style?',
      a: 'Removing the outline entirely with no substitute makes it impossible for keyboard-only users to see which element is focused — a serious accessibility violation (WCAG 2.4.7). Always replace it with another visible focus indicator like a box-shadow or border color change.',
    },
    keyPoints: [
      'Applies while an element holds keyboard focus',
      'Triggered by click, tap, or Tab navigation',
      'Critical for accessibility — never remove without a replacement',
      ':focus-visible is a newer variant tuned for keyboard-only rings',
    ],
  },
  {
    id: 'pseudo-first-child',
    name: ':first-child',
    symbol: ':first-child',
    definition:
      'The :first-child pseudo-class matches an element only if it is the very first child of its parent — regardless of its tag name.',
    syntax: `li:first-child {\n  font-weight: 700;\n  color: #a855f7;\n}`,
    explanation:
      "It checks POSITION, not type: an element matches :first-child only if no other element comes before it inside the same parent. If a different tag occupies that first slot, nothing of your target type can match.",
    selector: 'li:first-child',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('ul', {}, [
        el('li', { text: 'Item 1' }),
        el('li', { text: 'Item 2' }),
        el('li', { text: 'Item 3' }),
        el('li', { text: 'Item 4' }),
      ]),
    ]),
    industryUsage:
      'Used to remove a leading border/margin from the first item in a list, or to give the first card in a row a unique accent style.',
    interview: {
      q: 'Would `p:first-child` ever match a <p> that is the second element inside its parent?',
      a: "No. :first-child requires the element to literally be the first child node of its parent. If a <div> occupies that first slot, no <p> in that parent can match `p:first-child`, even if it's the first paragraph present.",
    },
    keyPoints: [
      'Matches only if the element is the literal first child of its parent',
      'Type-independent — checks position, not tag name',
      'Equivalent to :nth-child(1)',
      'Great for removing a leading border/margin on lists and grids',
    ],
  },
  {
    id: 'pseudo-last-child',
    name: ':last-child',
    symbol: ':last-child',
    definition:
      'The :last-child pseudo-class matches an element only if it is the very last child of its parent — regardless of its tag name.',
    syntax: `li:last-child {\n  border-bottom: none;\n}`,
    explanation:
      "The mirror image of :first-child. An element matches :last-child only when nothing else follows it inside the same parent — perfect for removing trailing dividers.",
    selector: 'li:last-child',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('ul', {}, [
        el('li', { text: 'Item 1' }),
        el('li', { text: 'Item 2' }),
        el('li', { text: 'Item 3' }),
        el('li', { text: 'Item 4' }),
      ]),
    ]),
    industryUsage:
      'Frequently used to remove a trailing border, margin, or divider from the last item in a list, menu, or table row.',
    interview: {
      q: 'How would you remove the bottom border from every list item except the last one?',
      a: 'Give every `li` a bottom border by default, then override it on the last one: `li { border-bottom: 1px solid #eee; } li:last-child { border-bottom: none; }`.',
    },
    keyPoints: [
      'Matches only the final child element of its parent',
      'Equivalent to :nth-last-child(1)',
      'Ideal for removing trailing borders/dividers',
      'The element must literally be the last child node of its parent',
    ],
  },
  {
    id: 'pseudo-nth-child',
    name: ':nth-child()',
    symbol: ':nth-child(an+b)',
    definition:
      'The :nth-child(an+b) pseudo-class matches elements based on their numeric position among ALL sibling elements, using a formula or keyword such as odd, even, or a plain number.',
    syntax: `li:nth-child(odd) {\n  background: rgba(168, 85, 247, 0.12);\n}`,
    explanation:
      "`:nth-child(odd)` matches the 1st, 3rd, 5th... children — the classic technique for 'zebra striping' rows or list items. You can also use formulas like `3n+1` or pick a single fixed position like `:nth-child(2)`.",
    selector: 'li:nth-child(odd)',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('ul', {}, [
        el('li', { text: 'Item 1' }),
        el('li', { text: 'Item 2' }),
        el('li', { text: 'Item 3' }),
        el('li', { text: 'Item 4' }),
        el('li', { text: 'Item 5' }),
      ]),
    ]),
    industryUsage:
      'Zebra-striping tables and lists, highlighting every Nth item in a grid layout, or selecting specific repeating rows for special styling.',
    interview: {
      q: 'What does `:nth-child(3n+1)` select, and how does it differ from `:nth-of-type(3n+1)`?',
      a: '`:nth-child(3n+1)` selects every 3rd sibling starting from the 1st (positions 1, 4, 7...), counting ALL sibling elements regardless of tag. `:nth-of-type(3n+1)` applies the same formula but counts only siblings that share the same tag name as the target.',
    },
    keyPoints: [
      'Accepts keywords (odd, even) or formulas (an+b)',
      'Counts ALL sibling elements, regardless of tag name',
      '1-indexed — the first child is position 1, not 0',
      'Perfect for zebra-striping and other repeating patterns',
    ],
  },
  {
    id: 'pseudo-nth-of-type',
    name: ':nth-of-type()',
    symbol: ':nth-of-type(an+b)',
    definition:
      ':nth-of-type(an+b) works like :nth-child, but counts only the siblings that share the same element/tag type as the target — ignoring siblings of other tags.',
    syntax: `p:nth-of-type(2) {\n  color: #a855f7;\n  font-weight: 600;\n}`,
    explanation:
      "`p:nth-of-type(2)` finds the SECOND <p> among its <p> siblings — even if, counting every child of the parent (including a heading), that paragraph is actually the third element overall.",
    selector: 'p:nth-of-type(2)',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('h3', { text: 'Article Heading (h3)' }),
      el('p', { text: 'Paragraph A — p:nth-of-type(1)' }),
      el('p', { text: 'Paragraph B — p:nth-of-type(2)' }),
      el('p', { text: 'Paragraph C — p:nth-of-type(3)' }),
    ]),
    industryUsage:
      'Useful in containers that mix element types (headings, images, text) when you need to target only the Nth occurrence of one specific tag — e.g. styling every 2nd image in a gallery.',
    interview: {
      q: 'Given <div><h3>Title</h3><p>A</p><p>B</p><p>C</p></div>, which paragraph does p:nth-of-type(2) select, and would p:nth-child(2) select the same one?',
      a: 'p:nth-of-type(2) selects paragraph B — the 2nd <p> among <p> siblings. p:nth-child(2) instead selects whichever element is the 2nd child overall, which is paragraph A (since <h3> is the 1st child) — a different element entirely.',
    },
    keyPoints: [
      'Counts only siblings that share the SAME tag name',
      'Useful in mixed-content containers (headings + text + images)',
      'Also 1-indexed and supports an+b formulas/keywords',
      'Easy to confuse with :nth-child — always compare carefully',
    ],
  },
];
