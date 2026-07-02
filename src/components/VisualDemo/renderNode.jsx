import styles from './VisualDemo.module.css';

const VOID_TAGS = new Set(['input', 'img', 'br', 'hr']);

function nodeLabel(node) {
  let label = `<${node.tag}`;
  if (node.id) label += ` id="${node.id}"`;
  if (node.cls) label += ` class="${node.cls}"`;
  Object.entries(node.attrs || {}).forEach(([k, v]) => {
    label += ` ${k}="${v}"`;
  });
  label += '>';
  return label;
}

export function renderNode(node, key) {
  const { tag = 'div', cls, id, attrs = {}, text, children = [] } = node;
  const Tag = tag;

  const className = [styles.node, styles[`tag-${tag}`], cls].filter(Boolean).join(' ');
  const props = { className };
  if (id) props.id = id;
  Object.entries(attrs).forEach(([k, v]) => {
    props[k] = v;
  });

  if (VOID_TAGS.has(tag)) {
    return (
      <div key={key} className={styles.voidWrapper}>
        <span className={styles.label}>{nodeLabel(node)}</span>
        <Tag {...props} />
      </div>
    );
  }

  return (
    <Tag key={key} {...props}>
      <span className={styles.label}>{nodeLabel(node)}</span>
      {text}
      {children.map((child, i) => renderNode(child, i))}
    </Tag>
  );
}
