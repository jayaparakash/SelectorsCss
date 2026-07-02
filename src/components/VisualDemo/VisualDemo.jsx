import { useId, useState } from 'react';
import { LuPlay, LuRotateCcw } from 'react-icons/lu';
import { renderNode } from './renderNode';
import { scopeCss, buildHighlightRule } from './cssUtils';
import styles from './VisualDemo.module.css';

export default function VisualDemo({ tree, selector, mode = 'default', note, extraCSS }) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const scopeClass = `demo-${rawId}`;
  const [applied, setApplied] = useState(false);

  const baseCss = scopeCss(scopeClass, extraCSS);
  const highlightCss = applied
    ? scopeCss(scopeClass, buildHighlightRule(selector, mode))
    : '';

  return (
    <div className={styles.wrapper}>
      <style>{`${baseCss}\n${highlightCss}`}</style>

      <div className={styles.toolbar}>
        <code className={styles.selectorCode}>{selector}</code>
        <button
          type="button"
          className={`${styles.applyBtn} ${applied ? styles.applied : ''}`}
          onClick={() => setApplied((a) => !a)}
        >
          {applied ? (
            <>
              <LuRotateCcw /> Reset
            </>
          ) : (
            <>
              <LuPlay /> Apply Selector
            </>
          )}
        </button>
      </div>

      <div className={`${styles.stage} ${scopeClass}`}>{renderNode(tree, 'root')}</div>

      {note && (
        <p className={`${styles.note} ${applied ? styles.noteActive : ''}`}>💡 {note}</p>
      )}
    </div>
  );
}
