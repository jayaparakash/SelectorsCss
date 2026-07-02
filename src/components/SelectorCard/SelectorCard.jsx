import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuLightbulb, LuBriefcase, LuCircleHelp, LuChevronDown, LuCheck } from 'react-icons/lu';
import VisualDemo from '../VisualDemo/VisualDemo';
import styles from './SelectorCard.module.css';

export default function SelectorCard({ item }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <motion.article
      id={item.id}
      className={`glass ${styles.card}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <header className={styles.header}>
        <span className={styles.symbol}>{item.symbol}</span>
        <div>
          <h3 className={styles.name}>{item.name}</h3>
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.info}>
          <section className={styles.block}>
            <h4 className={styles.blockTitle}>Definition</h4>
            <p>{item.definition}</p>
          </section>

          <section className={styles.block}>
            <h4 className={styles.blockTitle}>Syntax</h4>
            <pre className="code-block">{item.syntax}</pre>
          </section>

          <section className={styles.block}>
            <h4 className={styles.blockTitle}>
              <LuLightbulb /> Explanation
            </h4>
            <p>{item.explanation}</p>
          </section>

          <section className={styles.block}>
            <h4 className={styles.blockTitle}>
              <LuBriefcase /> Industry Usage
            </h4>
            <p>{item.industryUsage}</p>
          </section>

          <section className={styles.block}>
            <button
              type="button"
              className={styles.interviewToggle}
              onClick={() => setShowAnswer((s) => !s)}
              aria-expanded={showAnswer}
            >
              <span className={styles.blockTitle}>
                <LuCircleHelp /> Interview Question
              </span>
              <LuChevronDown className={`${styles.chevron} ${showAnswer ? styles.chevronOpen : ''}`} />
            </button>
            <p className={styles.interviewQ}>{item.interview.q}</p>
            <AnimatePresence initial={false}>
              {showAnswer && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={styles.interviewAWrap}
                >
                  <p className={styles.interviewA}>{item.interview.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          <section className={styles.block}>
            <h4 className={styles.blockTitle}>Key Points</h4>
            <ul className={styles.keyPoints}>
              {item.keyPoints.map((point) => (
                <li key={point}>
                  <LuCheck className={styles.checkIcon} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.demoCol}>
          <h4 className={styles.blockTitle}>Visual Target Demonstration</h4>
          <VisualDemo
            tree={item.tree}
            selector={item.selector}
            mode={item.mode}
            note={item.note}
            extraCSS={item.extraCSS}
          />
        </div>
      </div>
    </motion.article>
  );
}
