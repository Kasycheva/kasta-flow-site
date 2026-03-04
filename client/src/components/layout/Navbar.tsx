import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const t = {
    services: lang === 'en' ? 'Services' : 'Tjenester',
    calculator: lang === 'en' ? 'Calculator' : 'Kalkulator',
    support: lang === 'en' ? 'Support' : 'Support',
    cases: lang === 'en' ? 'Cases' : 'Prosjekter',
    faq: lang === 'en' ? 'FAQ' : 'FAQ',
    contact: lang === 'en' ? 'Start Project' : 'Start Prosjekt',
  };

  const navLinks = [
    { href: "#services", label: t.services },
    { href: "#calculator", label: t.calculator },
    { href: "#support", label: t.support },
    { href: "#cases", label: t.cases },
    { href: "#faq", label: t.faq },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-display font-bold text-xl transition-transform group-hover:scale-105">
            K
          </div>
          <span className="font-display font-semibold text-lg tracking-wider hidden sm:block">KASTA FLOW</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
            <button 
              onClick={() => setLang('en')}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${lang === 'en' ? 'bg-white text-black' : 'text-muted-foreground hover:text-white'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLang('no')}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${lang === 'no' ? 'bg-white text-black' : 'text-muted-foreground hover:text-white'}`}
            >
              NO
            </button>
          </div>
          <a 
            href="#contact"
            className="px-5 py-2.5 bg-white text-black font-semibold text-sm rounded-full hover:bg-gray-200 transition-colors"
          >
            {t.contact}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-card border-b border-border p-6 flex flex-col gap-4 shadow-2xl md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-lg font-medium text-foreground py-2 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-4 mt-4">
            <button 
              onClick={() => { setLang('en'); setMobileOpen(false); }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg ${lang === 'en' ? 'bg-white text-black' : 'bg-white/5 text-white'}`}
            >
              English
            </button>
            <button 
              onClick={() => { setLang('no'); setMobileOpen(false); }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg ${lang === 'no' ? 'bg-white text-black' : 'bg-white/5 text-white'}`}
            >
              Norsk
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
