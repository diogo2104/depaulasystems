import { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Header } from './components/Header';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-white focus:text-black focus:p-3">Pular para o conteúdo</a>
      <Header scrolled={scrolled} />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}
