import { motion } from 'framer-motion';
import { LuArrowRight, LuSparkles } from 'react-icons/lu';
import { introCards, heroStats } from '../../data/introContent';
import { el } from '../../data/treeHelpers';
import VisualDemo from '../VisualDemo/VisualDemo';
import styles from './Hero.module.css';

const showcaseTree = el('div', { cls: 'container' }, [
  el('button', { cls: 'btn-primary', text: 'Primary Button' }),
  el('button', { text: 'Secondary Button' }),
  el('p', { cls: 'btn-primary', text: 'A paragraph sharing the same class' }),
]);

export default function Hero() {
  return (
    <section id="introduction" className={styles.hero} style={{ '--accent-rgb': 'var(--c-intro)' }}>
      <div className={styles.heroTop}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.heroText}
        >
          <span className={`pill ${styles.kicker}`}>
            <LuSparkles /> Interactive CSS Lab
          </span>
          <h1 className={styles.title}>
            Master <span className="gradient-text">CSS Selectors</span> Through Live,
            Visual Demos
          </h1>
          <p className={styles.subtitle}>
            From the universal selector to advanced pseudo-elements — click, hover, and
            experiment with real elements to see exactly what every selector targets and why.
            Built for self-study and classroom teaching alike.
          </p>
          <div className={styles.ctaRow}>
            <a href="#simple-selectors" className={styles.ctaPrimary}>
              Start Learning <LuArrowRight />
            </a>
            <a href="#playground" className={styles.ctaSecondary}>
              Open Playground
            </a>
          </div>

          <div className={styles.stats}>
            {heroStats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`glass ${styles.showcase}`}
        >
          <p className={styles.showcaseLabel}>Try it — click "Apply Selector" below</p>
          <VisualDemo
            tree={showcaseTree}
            selector=".btn-primary"
            mode="default"
            note="Notice how .btn-primary highlights BOTH the button and the paragraph — class selectors don't care about the tag type."
          />
        </motion.div>
      </div>

      <div className={styles.cardsGrid}>
        {introCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glass ${styles.card}`}
            >
              <div className={styles.cardIcon}>
                <Icon />
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
