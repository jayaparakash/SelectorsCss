import {
  LuBookOpenText,
  LuTarget,
  LuGitBranch,
  LuTags,
  LuMousePointerClick,
  LuSparkles,
  LuScale,
  LuFlaskConical,
} from 'react-icons/lu';

import { simpleSelectors } from './simpleSelectors';
import { combinatorSelectors } from './combinatorSelectors';
import { attributeSelectors } from './attributeSelectors';
import { pseudoClassSelectors } from './pseudoClassSelectors';
import { pseudoElementSelectors } from './pseudoElementSelectors';

export const categories = [
  {
    id: 'simple',
    navId: 'simple-selectors',
    title: 'Simple Selectors',
    shortTitle: 'Simple Selectors',
    theme: 'simple',
    icon: LuTarget,
    description:
      'The foundation of CSS — target elements by tag, class, ID, or grab everything at once.',
    items: simpleSelectors,
  },
  {
    id: 'combinator',
    navId: 'combinator-selectors',
    title: 'Combinator Selectors',
    shortTitle: 'Combinators',
    theme: 'combinator',
    icon: LuGitBranch,
    description:
      'Combine selectors to describe RELATIONSHIPS between elements — descendants, children, and siblings.',
    items: combinatorSelectors,
  },
  {
    id: 'attribute',
    navId: 'attribute-selectors',
    title: 'Attribute Selectors',
    shortTitle: 'Attributes',
    theme: 'attribute',
    icon: LuTags,
    description:
      'Target elements based on the attributes they carry — and even match patterns within attribute values.',
    items: attributeSelectors,
  },
  {
    id: 'pseudo-class',
    navId: 'pseudo-class-selectors',
    title: 'Pseudo-Classes',
    shortTitle: 'Pseudo-Classes',
    theme: 'pseudo-class',
    icon: LuMousePointerClick,
    description:
      'Style elements based on STATE — user interaction, position among siblings, and more.',
    items: pseudoClassSelectors,
  },
  {
    id: 'pseudo-element',
    navId: 'pseudo-element-selectors',
    title: 'Pseudo-Elements',
    shortTitle: 'Pseudo-Elements',
    theme: 'pseudo-element',
    icon: LuSparkles,
    description:
      'Style specific PARTS of an element — generated content, first letters, lines, and user selections.',
    items: pseudoElementSelectors,
  },
];

export const navSections = [
  { id: 'introduction', label: 'Introduction', icon: LuBookOpenText, theme: 'intro' },
  ...categories.map((c) => ({ id: c.navId, label: c.shortTitle, icon: c.icon, theme: c.theme })),
  { id: 'comparisons', label: 'Comparisons', icon: LuScale, theme: 'intro' },
  { id: 'playground', label: 'Playground', icon: LuFlaskConical, theme: 'playground' },
];
