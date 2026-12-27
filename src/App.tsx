import { useEffect, useState } from 'react';
import { CONTENT, type Locale } from './content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Contact } from './components/Contact';
import { AnimationProvider } from './animation/AnimationContext';
import { CursorCanvas } from './animation/CursorCanvas';
import { IntroOverlay } from './animation/IntroOverlay';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'fr';
  const saved = window.localStorage.getItem('portfolio-locale');
  if (saved === 'fr' || saved === 'en') return saved;
  return 'fr';
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const content = CONTENT[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', content.meta.description);
    }
    window.localStorage.setItem('portfolio-locale', locale);
  }, [locale, content.meta.title, content.meta.description]);

  return (
    <AnimationProvider>
      <div className="relative min-h-screen">
        <Navbar content={content.nav} locale={locale} onToggleLocale={setLocale} />
        <main id="main-content">
          <Hero content={content.hero} availability={content.nav.availability} />
          <About content={content.about} />
          <Projects content={content.projects} />
          <SkillsMatrix content={content.skills} />
        </main>
        <Contact content={content.contact} />

        {/* Collaborative construction engine: single <canvas> & short intro overlay */}
        <IntroOverlay scanningLabel={content.animation.scanning} />
        <CursorCanvas />
      </div>
    </AnimationProvider>
  );
}

export default App;
