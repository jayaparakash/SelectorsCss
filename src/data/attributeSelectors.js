import { el } from './treeHelpers';

export const attributeSelectors = [
  {
    id: 'attr-presence',
    name: 'Attribute Presence Selector',
    symbol: '[attribute]',
    definition:
      'Matches any element that has the specified attribute set, regardless of what value (if any) that attribute holds.',
    syntax: `[title] {\n  border-bottom: 1px dotted #f97316;\n}`,
    explanation:
      "Wrap an attribute name in square brackets to select every element that simply HAS that attribute — the value doesn't matter at all, even an empty string counts.",
    selector: '[data-tooltip]',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('button', { attrs: { 'data-tooltip': 'Save your work' }, text: 'Save' }),
      el('button', { text: 'Cancel' }),
      el('a', { attrs: { 'data-tooltip': 'Opens in new tab' }, text: 'Docs link' }),
    ]),
    industryUsage:
      'Frequently used to style elements based on framework/JS hooks, e.g. `[data-tooltip]` to show a tooltip icon, or `[disabled]` to grey out form controls.',
    interview: {
      q: 'How would you select every <input> that is required, without using a class?',
      a: 'Use the attribute presence selector: `input[required] { border-color: red; }`. It matches any <input> with a `required` attribute, regardless of its value.',
    },
    keyPoints: [
      'Syntax: `[attr]` — brackets around the attribute name only',
      'Matches regardless of the attribute’s value',
      'Specificity = (0,1,0), same as a class selector',
      'Great for targeting `data-*` attributes and HTML boolean attributes',
    ],
  },
  {
    id: 'attr-exact',
    name: 'Exact Value Selector',
    symbol: '[attribute=value]',
    definition:
      'Matches an element only if the specified attribute’s value is EXACTLY equal to the given string (case-sensitivity depends on the attribute).',
    syntax: `[type="submit"] {\n  background: #f97316;\n  color: white;\n}`,
    explanation:
      "Use `[attribute=\"value\"]` to match only when the attribute's full value is an exact match — not a partial one. `[type=\"submit\"]` matches `type=\"submit\"` but not `type=\"submit-btn\"`.",
    selector: '[type="submit"]',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('input', { attrs: { type: 'text', placeholder: 'Your name' } }),
      el('input', { attrs: { type: 'submit', value: 'Send' } }),
      el('input', { attrs: { type: 'reset', value: 'Clear' } }),
    ]),
    industryUsage:
      'Common for form styling, e.g. distinguishing `input[type="submit"]` buttons from `input[type="text"]` fields, or targeting `a[target="_blank"]` external links.',
    interview: {
      q: 'What is the difference between `[lang=en]` and `[lang|=en]`?',
      a: '`[lang="en"]` matches only the exact value "en". `[lang|="en"]` matches "en" AND any value that starts with "en-" (like "en-US" or "en-GB") — used for language subcode matching.',
    },
    keyPoints: [
      'Syntax: `[attr="value"]` — exact, full-string match',
      'Quotes around the value are recommended (required if it contains spaces)',
      'Case sensitivity depends on the attribute/HTML spec',
      'Specificity = (0,1,0)',
    ],
  },
  {
    id: 'attr-word-match',
    name: 'Whitespace-Separated Match',
    symbol: '[attribute~=value]',
    definition:
      'Matches an element whose attribute value is a space-separated list of words, where ONE of those words is exactly the given value.',
    syntax: `[class~="featured"] {\n  outline: 2px solid #f97316;\n}`,
    explanation:
      "If an element has `class=\"card featured new\"`, then `[class~=\"featured\"]` matches because 'featured' appears as a whole word in that space-separated list — even though it isn't the only class.",
    selector: '[class~="featured"]',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('div', { cls: 'card featured new', text: 'Card: class="card featured new"' }),
      el('div', { cls: 'card', text: 'Card: class="card"' }),
      el('div', { cls: 'card-featured', text: 'Card: class="card-featured" (no match!)' }),
    ]),
    industryUsage:
      'Useful when matching against multi-value attributes like `class` or `rel`, especially in environments where you can’t rewrite markup to use a dedicated class selector.',
    interview: {
      q: 'Why does `[class~="featured"]` NOT match `class="card-featured"`?',
      a: 'The `~=` matcher checks for an exact WORD within a whitespace-separated list. "card-featured" is a single word/token different from "featured", so it does not match — only an exact whole-word match counts.',
    },
    keyPoints: [
      'Syntax: `[attr~="word"]` — tilde-equals',
      'Matches one whole word inside a space-separated attribute value',
      'Commonly applied to the `class` attribute',
      'Different from `*=` which matches substrings, not whole words',
    ],
  },
  {
    id: 'attr-lang-match',
    name: 'Hyphen-Separated Match',
    symbol: '[attribute|=value]',
    definition:
      'Matches an element whose attribute value is EXACTLY the given string, or begins with that string immediately followed by a hyphen (-).',
    syntax: `[lang|="en"] {\n  font-style: italic;\n}`,
    explanation:
      "Designed for language codes: `[lang|=\"en\"]` matches `lang=\"en\"`, `lang=\"en-US\"`, and `lang=\"en-GB\"` — but not `lang=\"english\"`, because there must be a hyphen separating the prefix.",
    selector: '[lang|="en"]',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('p', { attrs: { lang: 'en' }, text: 'Hello (lang="en")' }),
      el('p', { attrs: { lang: 'en-US' }, text: 'Howdy (lang="en-US")' }),
      el('p', { attrs: { lang: 'fr' }, text: 'Bonjour (lang="fr")' }),
    ]),
    industryUsage:
      'Mainly used for internationalisation (i18n) — styling content differently based on the `lang` attribute’s primary language code and its regional variants.',
    interview: {
      q: 'Would `[lang|="en"]` match an element with `lang="english"`?',
      a: 'No. The match requires the value to be exactly "en", OR to start with "en" followed immediately by a hyphen ("en-..."). "english" does not have a hyphen after "en", so it fails to match.',
    },
    keyPoints: [
      'Syntax: `[attr|="value"]` — pipe-equals',
      'Matches the exact value OR "value-" as a prefix',
      'Designed primarily for the `lang` attribute',
      'The hyphen after the prefix is required for partial matches',
    ],
  },
  {
    id: 'attr-starts-with',
    name: 'Starts-With Selector',
    symbol: '[attribute^=value]',
    definition:
      'Matches an element whose attribute value begins with the specified substring (a "starts with" match, like a prefix).',
    syntax: `a[href^="https"] {\n  padding-right: 1.2em;\n}`,
    explanation:
      "The caret `^` means 'starts with'. `a[href^=\"https\"]` matches any link whose `href` begins with \"https\", regardless of what comes after — handy for marking secure or external links.",
    selector: 'a[href^="https"]',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('a', { attrs: { href: 'https://example.com' }, text: 'https://example.com' }),
      el('a', { attrs: { href: 'https://docs.example.com' }, text: 'https://docs.example.com' }),
      el('a', { attrs: { href: '/local/page' }, text: '/local/page (relative link)' }),
    ]),
    industryUsage:
      'Very common for styling external/secure links automatically, e.g. adding an icon after every `a[href^="https"]` or `a[href^="mailto:"]` link.',
    interview: {
      q: 'How would you add a small icon after every link that points to an external https URL?',
      a: 'Target it with `a[href^="https"]::after { content: " ↗"; }` — the `^=` selector catches any href starting with "https", and `::after` appends a visual icon without changing the markup.',
    },
    keyPoints: [
      'Syntax: `[attr^="value"]` — caret-equals means "starts with"',
      'Matches based on the BEGINNING of the attribute value',
      'Commonly paired with `href`, `src`, and `class` prefixes',
      'Case sensitivity follows the attribute’s underlying rules',
    ],
  },
  {
    id: 'attr-ends-with',
    name: 'Ends-With Selector',
    symbol: '[attribute$=value]',
    definition:
      'Matches an element whose attribute value ends with the specified substring (a "ends with" match, like a file extension).',
    syntax: `a[href$=".pdf"] {\n  color: #dc2626;\n}`,
    explanation:
      "The dollar sign `$` means 'ends with'. `a[href$=\".pdf\"]` matches links pointing to a file ending in \".pdf\", no matter what the rest of the URL looks like — great for download indicators.",
    selector: 'a[href$=".pdf"]',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('a', { attrs: { href: '/files/report.pdf' }, text: 'report.pdf' }),
      el('a', { attrs: { href: '/files/summary.pdf' }, text: 'summary.pdf' }),
      el('a', { attrs: { href: '/files/photo.png' }, text: 'photo.png (not pdf)' }),
    ]),
    industryUsage:
      'Used to automatically flag downloadable file types — e.g. showing a PDF icon for `a[href$=".pdf"]` or a spreadsheet icon for `a[href$=".xlsx"]`, without needing JS or extra markup.',
    interview: {
      q: 'How could you visually flag every link that downloads a Word or PDF document?',
      a: 'Group them with a comma: `a[href$=".pdf"], a[href$=".doc"], a[href$=".docx"] { ... }` and optionally add a `content` icon via `::after` for each.',
    },
    keyPoints: [
      'Syntax: `[attr$="value"]` — dollar-equals means "ends with"',
      'Matches based on the END of the attribute value',
      'Popular for file-extension based styling (.pdf, .zip, .csv)',
      'Often paired with `::after` to inject file-type icons',
    ],
  },
  {
    id: 'attr-contains',
    name: 'Contains Selector',
    symbol: '[attribute*=value]',
    definition:
      'Matches an element whose attribute value contains the specified substring ANYWHERE within it — a general "contains" match.',
    syntax: `[class*="col-"] {\n  padding: 0 0.5rem;\n}`,
    explanation:
      "The asterisk `*` means 'contains'. `[class*=\"col-\"]` matches any element whose `class` attribute includes the text \"col-\" somewhere, such as \"col-6\" or \"my-col-wrapper\".",
    selector: '[class*="col-"]',
    mode: 'default',
    tree: el('div', { cls: 'container' }, [
      el('div', { cls: 'col-6', text: 'class="col-6"' }),
      el('div', { cls: 'my-col-wrapper', text: 'class="my-col-wrapper"' }),
      el('div', { cls: 'sidebar', text: 'class="sidebar" (no match)' }),
    ]),
    industryUsage:
      'Useful for grid systems or icon libraries where utility classes follow naming patterns, e.g. matching any class containing "col-" or "icon-" without listing every possible value.',
    interview: {
      q: 'Of `^=`, `$=`, and `*=`, which would you use to match `class="icon-search-bold"` when looking for anything containing "search"?',
      a: '`*=` (contains). `icon-search-bold` neither starts nor ends with "search", but it does contain it, so `[class*="search"]` is the correct choice.',
    },
    keyPoints: [
      'Syntax: `[attr*="value"]` — asterisk-equals means "contains"',
      'Matches the substring anywhere in the attribute value',
      'Most flexible (and most "greedy") of the substring matchers',
      'Use carefully — can unintentionally match unrelated values',
    ],
  },
];
