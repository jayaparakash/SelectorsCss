import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuMenu, LuX, LuCodeXml } from 'react-icons/lu';
import { navSections } from '../../data/categories';
import styles from './Sidebar.module.css';

export default function Sidebar({ activeId }) {
  const [open, setOpen] = useState(false);

  const handleNavClick = () => setOpen(false);

  return (
    <>
      <header className={styles.mobileBar}>
        <a href="#introduction" className={styles.brand}>
          <LuCodeXml />
          <span>CSS Selectors Lab</span>
        </a>
        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          {open ? <LuX /> : <LuMenu />}
        </button>
      </header>

      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`}>
        <a href="#introduction" className={styles.brand}>
          <LuCodeXml />
          <span>CSS Selectors Lab</span>
        </a>

        <p className={styles.tagline}>From your first selector to advanced pseudo-magic.</p>

        <nav className={styles.nav}>
          {navSections.map((section) => {
            const Icon = section.icon;
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={handleNavClick}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                style={{ '--accent-rgb': `var(--c-${section.theme})` }}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className={styles.activePill}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={styles.navIcon} />
                <span>{section.label}</span>
              </a>
            );
          })}
        </nav>

        <div className={styles.footerNote}>
          <p>Built for classrooms &amp; workshops 🎓</p>
        </div>
      </aside>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
