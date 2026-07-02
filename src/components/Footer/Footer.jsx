import { LuCodeXml, LuHeart } from 'react-icons/lu';
import { navSections } from '../../data/categories';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <a href="#introduction" className={styles.brand}>
          <LuCodeXml />
          <span>CSS Selectors Lab</span>
        </a>
        <nav className={styles.links}>
          {navSections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>
      </div>
      <div className={styles.bottom}>
        <p>
          Built with React + Vite, designed for classrooms &amp; self-paced learning.
        </p>
        <p className={styles.made}>
          Made with <LuHeart className={styles.heart} /> for CSS learners everywhere.
        </p>
      </div>
    </footer>
  );
}
