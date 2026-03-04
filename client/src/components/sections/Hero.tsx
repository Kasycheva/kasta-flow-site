import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { ArrowRight, Bot, Zap, Clock, ShieldCheck } from "lucide-react";

export function Hero() {
  const { lang } = useLanguage();

  const t = {
    badge: lang === 'en' ? 'Studio' : 'Studio',
    h1_1: lang === 'en' ? 'Stop doing' : 'Slutt å gjøre',
    h1_2: lang === 'en' ? 'robot work.' : 'robotarbeid.',
    p: lang === 'en' ? 'We build smart automations, AI agents, and integrations for ambitious Norwegian businesses. Save time, eliminate errors, and scale without hiring.' : 'Vi bygger smarte automasjoner, AI-agenter og integrasjoner for ambisiøse norske bedrifter. Spar tid, eliminer feil og skaler uten å ansette.',
    cta1: lang === 'en' ? 'Get a Free Audit' : 'Få en Gratis Analyse',
    cta2: lang === 'en' ? 'See Services' : 'Se Tjenester',
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start gap-6"
          >
            <div className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium flex items-center gap-2 text-accent">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Kasta Flow {t.badge}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] text-balance">
              {t.h1_1} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
                {t.h1_2}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              {t.p}
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <a 
                href="#contact" 
                className="px-8 py-4 bg-white text-black rounded-full font-semibold flex items-center gap-2 hover:bg-gray-200 transition-colors hover:scale-105 duration-200"
              >
                {t.cta1} <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#services" 
                className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-semibold hover:bg-white/5 transition-colors"
              >
                {t.cta2}
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-transparent z-10" />
            <DotLottieReact
              src="https://lottie.host/6736fad7-3348-473d-89d7-29fa57fce136/VqnXUbDwSr.lottie"
              loop
              autoplay
              className="w-full h-full object-contain"
            />
          </motion.div>

        </div>
      </div>

      {/* Infinite Ticker */}
      <div className="mt-24 border-y border-white/5 bg-white/[0.02] py-6 overflow-hidden flex">
        <div className="flex animate-ticker whitespace-nowrap min-w-full">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 px-8 items-center text-muted-foreground font-medium text-sm">
              <span className="flex items-center gap-2"><Bot className="w-4 h-4"/> AI Agents</span>
              <span className="flex items-center gap-2"><Zap className="w-4 h-4"/> Zapier & n8n</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4"/> Time Saved</span>
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> GDPR Compliant</span>
              <span className="flex items-center gap-2">Vipps Integration</span>
              <span className="flex items-center gap-2">Fiken Accounting</span>
              <span className="flex items-center gap-2">HubSpot CRM</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
