import { motion } from 'framer-motion';
import { LuScale } from 'react-icons/lu';
import { comparisons } from '../../data/comparisons';
import styles from './ComparisonSection.module.css';

export default function ComparisonSection() {
  return (
    <section id="comparisons" className={styles.section} style={{ '--accent-rgb': 'var(--c-intro)' }}>
      <motion.div
        className={styles.heading}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.iconBadge}>
          <LuScale />
        </div>
        <div>
          <span className="section-kicker">Side-by-Side</span>
          <h2 className="section-heading">Selector Comparisons</h2>
          <p className={styles.description}>
            Quick reference tables for the comparisons students mix up most often.
          </p>
        </div>
      </motion.div>

      <div className={styles.grid}>
        {comparisons.map((comp, i) => (
          <motion.div
            key={comp.id}
            className={`glass ${styles.card}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
          >
            <h3 className={styles.title}>{comp.title}</h3>
            <p className={styles.subtitle}>{comp.subtitle}</p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th className={styles.colA}>{comp.colA}</th>
                    <th className={styles.colB}>{comp.colB}</th>
                  </tr>
                </thead>
                <tbody>
                  {comp.rows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.feature}>{row.feature}</td>
                      <td className={styles.colA}>{row.a}</td>
                      <td className={styles.colB}>{row.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
