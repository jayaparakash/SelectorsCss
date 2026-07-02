import { motion } from 'framer-motion';
import SelectorCard from '../SelectorCard/SelectorCard';
import styles from './CategorySection.module.css';

export default function CategorySection({ category }) {
  const Icon = category.icon;

  return (
    <section
      id={category.navId}
      className={styles.section}
      style={{ '--accent-rgb': `var(--c-${category.theme})` }}
    >
      <motion.div
        className={styles.heading}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.iconBadge}>
          <Icon />
        </div>
        <div>
          <span className="section-kicker">Selector Category</span>
          <h2 className="section-heading">{category.title}</h2>
          <p className={styles.description}>{category.description}</p>
        </div>
      </motion.div>

      <div className={styles.cards}>
        {category.items.map((item) => (
          <SelectorCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
