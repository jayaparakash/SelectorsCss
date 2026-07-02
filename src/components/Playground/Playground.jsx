import { useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LuFlaskConical, LuPlay, LuRotateCcw, LuTriangleAlert, LuCheck } from 'react-icons/lu';
import { renderNode } from '../VisualDemo/renderNode';
import { scopeCss, buildHighlightRule } from '../VisualDemo/cssUtils';
import { playgroundTree, playgroundExamples } from '../../data/playgroundData';
import demoStyles from '../VisualDemo/VisualDemo.module.css';
import styles from './Playground.module.css';

// Strip anything that could load external resources or break out of the
// injected <style> tag's intent — selectors never legitimately need these.
function sanitizeSelector(value) {
  return value.replace(/@import/gi, '').replace(/url\s*\(/gi, '').replace(/<\/style/gi, '');
}

export default function Playground() {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const scopeClass = `playground-${rawId}`;
  const stageRef = useRef(null);

  const [input, setInput] = useState('.card p');
  const [appliedSelector, setAppliedSelector] = useState('');
  const [result, setResult] = useState(null);

  const runSelector = (rawValue) => {
    const value = sanitizeSelector(rawValue ?? input).trim();
    if (!value) return;

    setAppliedSelector(value);

    try {
      const matches = stageRef.current.querySelectorAll(value);
      setResult({ ok: true, count: matches.length });
    } catch {
      setResult({ ok: false, count: 0 });
    }
  };

  const reset = () => {
    setAppliedSelector('');
    setResult(null);
  };

  const highlightCss = appliedSelector
    ? scopeCss(scopeClass, buildHighlightRule(appliedSelector, 'default'))
    : '';

  return (
    <section
      id="playground"
      className={styles.section}
      style={{ '--accent-rgb': 'var(--c-playground)' }}
    >
      <motion.div
        className={styles.heading}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.iconBadge}>
          <LuFlaskConical />
        </div>
        <div>
          <span className="section-kicker">CSS Selector Playground</span>
          <h2 className="section-heading">Write a Selector. Watch It Match.</h2>
          <p className={styles.description}>
            Type any CSS selector and click <strong>Run</strong> — every matching element in
            the mini page below will glow instantly. Try the examples to get started.
          </p>
        </div>
      </motion.div>

      <div className={`glass ${styles.panel}`}>
        <div className={styles.controls}>
          <div className={styles.inputRow}>
            <span className={styles.prompt}>selector:</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && runSelector()}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              className={styles.input}
              placeholder="e.g. .container p"
            />
            <button type="button" className={styles.runBtn} onClick={() => runSelector()}>
              <LuPlay /> Run
            </button>
            <button type="button" className={styles.resetBtn} onClick={reset}>
              <LuRotateCcw /> Reset
            </button>
          </div>

          <div className={styles.examples}>
            {playgroundExamples.map((ex) => (
              <button
                key={ex}
                type="button"
                className={styles.chip}
                onClick={() => {
                  setInput(ex);
                  runSelector(ex);
                }}
              >
                {ex}
              </button>
            ))}
          </div>

          {result && (
            <div className={`${styles.result} ${result.ok ? styles.resultOk : styles.resultErr}`}>
              {result.ok ? (
                <>
                  <LuCheck />
                  {result.count === 0
                    ? 'Valid selector, but it matched 0 elements.'
                    : `Matched ${result.count} element${result.count === 1 ? '' : 's'} — highlighted below.`}
                </>
              ) : (
                <>
                  <LuTriangleAlert /> That doesn't look like a valid CSS selector.
                </>
              )}
            </div>
          )}
        </div>

        <style>{highlightCss}</style>
        <div ref={stageRef} className={`${demoStyles.stage} ${styles.stage} ${scopeClass}`}>
          {renderNode(playgroundTree, 'playground-root')}
        </div>
      </div>
    </section>
  );
}
