import { LuLightbulb, LuTrendingUp, LuCrosshair, LuGlobe } from 'react-icons/lu';

export const introCards = [
  {
    icon: LuLightbulb,
    title: 'What is a CSS Selector?',
    body:
      "A CSS selector is a pattern used to 'find' and 'select' the HTML element(s) you want to style. It's the bridge between your markup and your design — from a single button to every paragraph on a page.",
  },
  {
    icon: LuTrendingUp,
    title: 'Why Selectors Are Important',
    body:
      'Selectors are the foundation of every stylesheet. Mastering them means writing cleaner, reusable, maintainable CSS instead of inline styles everywhere — and they are one of the most common topics in front-end interviews.',
  },
  {
    icon: LuCrosshair,
    title: 'How CSS Targets HTML Elements',
    body:
      'The browser builds a DOM tree from your HTML, then checks every CSS rule against that tree. When a selector matches an element, its styles apply — and specificity plus source order decide the winner when multiple rules match.',
  },
  {
    icon: LuGlobe,
    title: 'Real-World Usage',
    body:
      "From resetting defaults with *, to zebra-striping tables with :nth-child(), to flagging external links with [href^='http']::after — selectors power nearly every visual decision on the modern web.",
  },
];

export const heroStats = [
  { value: '28+', label: 'Selectors Explained' },
  { value: '5', label: 'Selector Categories' },
  { value: '100%', label: 'Live & Interactive' },
  { value: '1', label: 'CSS Playground' },
];
