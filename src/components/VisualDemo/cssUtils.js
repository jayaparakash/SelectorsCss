// Prefixes every selector found in a small CSS rule-set with the given
// scope class, so each demo's injected styles never leak into others.
export function scopeCss(scopeClass, cssText) {
  if (!cssText) return '';
  return cssText
    .split('}')
    .map((rule) => rule.trim())
    .filter(Boolean)
    .map((rule) => {
      const idx = rule.indexOf('{');
      if (idx === -1) return '';
      const selectorPart = rule.slice(0, idx).trim();
      const body = rule.slice(idx);
      const scoped = selectorPart
        .split(',')
        .map((s) => `.${scopeClass} ${s.trim()}`)
        .join(',\n');
      return `${scoped} ${body}\n}`;
    })
    .join('\n\n');
}

// Builds the "highlight" rule applied to whatever the selector matches.
// `mode` controls which visual treatment makes sense for that selector type.
export function buildHighlightRule(selector, mode) {
  switch (mode) {
    case 'text':
      return `${selector} {
  background: rgba(var(--accent-rgb), 0.28);
  color: rgb(var(--accent-rgb));
  border-radius: 4px;
  animation: selectionFlash 1.4s ease-in-out infinite;
}`;
    case 'selection':
      return `${selector} {
  background-color: rgb(var(--accent-rgb));
  color: #07080d;
}`;
    case 'pseudo':
      return `${selector} {
  background: rgba(var(--accent-rgb), 0.2) !important;
  outline: 2px dashed rgb(var(--accent-rgb));
  outline-offset: 4px;
  border-radius: 6px;
  transform: scale(1.18);
  animation: selectorGlow 1.4s ease-in-out infinite, popIn 0.3s ease;
}`;
    case 'interactive':
      return `${selector} {
  outline: 3px solid rgb(var(--accent-rgb));
  outline-offset: 3px;
  box-shadow: 0 0 0 6px rgba(var(--accent-rgb), 0.2);
  transform: scale(1.06) translateY(-2px);
  position: relative;
  z-index: 5;
  animation: selectorGlow 1s ease-in-out infinite;
}`;
    default:
      return `${selector} {
  outline: 3px solid rgb(var(--accent-rgb));
  outline-offset: 3px;
  box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.18);
  background: rgba(var(--accent-rgb), 0.12);
  transform: scale(1.05);
  position: relative;
  z-index: 5;
  animation: selectorGlow 1.4s ease-in-out infinite, popIn 0.3s ease;
}`;
  }
}
