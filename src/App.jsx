import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Hero from './components/Hero/Hero';
import CategorySection from './components/CategorySection/CategorySection';
import ComparisonSection from './components/ComparisonSection/ComparisonSection';
import Playground from './components/Playground/Playground';
import Footer from './components/Footer/Footer';
import { categories, navSections } from './data/categories';
import './App.css';

function App() {
  const [activeId, setActiveId] = useState(navSections[0].id);

  useEffect(() => {
    const ids = navSections.map((s) => s.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <Sidebar activeId={activeId} />
      <main className="app-main">
        <Hero />
        {categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
        <ComparisonSection />
        <Playground />
        <Footer />
      </main>
    </div>
  );
}

export default App;
