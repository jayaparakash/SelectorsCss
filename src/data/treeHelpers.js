// Lightweight description of an HTML element used by <VisualDemo />.
// `cls` / `id` / `attrs` are rendered as REAL DOM attributes so that the
// live CSS selector engine (an injected <style> tag) can match them exactly
// the same way it would in a real stylesheet.
export const el = (tag, opts = {}, children = []) => ({
  tag,
  cls: opts.cls,
  id: opts.id,
  attrs: opts.attrs || {},
  text: opts.text,
  children: Array.isArray(children) ? children : children ? [children] : [],
});
