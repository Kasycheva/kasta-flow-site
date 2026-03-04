import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

export function RoiCalculator() {
  const { lang } = useLanguage();
  
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(500);
  const [employees, setEmployees] = useState(1);

  const weeklyCost = hours * rate * employees;
  const monthlyCost = Math.round(weeklyCost * 4.3);
  const annualCost = monthlyCost * 12;
  const paybackMonths = monthlyCost > 0 ? (25000 / monthlyCost).toFixed(1) : "0";

  const formatCurrency = (num: number) => new Intl.NumberFormat('no-NO').format(num);

  const t = {
    badge: lang === 'en' ? 'ROI Calculator' : 'ROI-kalkulator',
    title: lang === 'en' ? 'How much is your routine actually costing you?' : 'Hva koster rutinearbeidet ditt egentlig?',
    desc: lang === 'en' ? 'Every hour spent on manual tasks is money you could invest in growth. Calculate your real cost in 30 seconds.' : 'Hver time brukt på manuelle oppgaver er penger du kunne investert i vekst. Beregn din reelle kostnad på 30 sekunder.',
    labels: {
      hours: lang === 'en' ? 'Hours per week' : 'Timer per uke',
      rate: lang === 'en' ? 'Hourly cost (NOK)' : 'Timekostnad (NOK)',
      emp: lang === 'en' ? 'Employees doing this' : 'Ansatte som gjør dette',
      weekly: lang === 'en' ? 'Weekly waste' : 'Ukentlig sløsing',
      monthly: lang === 'en' ? 'Monthly waste' : 'Månedlig sløsing',
      annual: lang === 'en' ? 'Annual waste' : 'Årlig sløsing',
      payback: lang === 'en' ? 'Payback period' : 'Tilbakebetalingstid',
      months: lang === 'en' ? 'months' : 'måneder',
      cta: lang === 'en' ? "Let's automate your business" : 'La oss automatisere bedriften din'
    }
  };

  return (
    <section id="calculator" className="py-32 bg-gradient-to-b from-background to-[#0F0F0F]">
      <div className="container mx-auto px-6 max-w-5xl">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6 text-sm text-accent">
            📊 {t.badge}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{t.title}</h2>
          <p className="text-muted-foreground">{t.desc}</p>
        </div>

        <div className="bg-card border border-border rounded-3xl p-8 md:p-12 cinematic-shadow grid md:grid-cols-2 gap-12">
          
          {/* Sliders */}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm font-medium">{t.labels.hours}</label>
                <span className="text-sm text-accent">{hours} {t.labels.hours.split(' ')[0]}</span>
              </div>
              <input 
                type="range" min="1" max="40" step="1" 
                value={hours} onChange={(e) => setHours(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm font-medium">{t.labels.rate}</label>
                <span className="text-sm text-accent">{rate} NOK</span>
              </div>
              <input 
                type="range" min="200" max="1200" step="50" 
                value={rate} onChange={(e) => setRate(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm font-medium">{t.labels.emp}</label>
                <span className="text-sm text-accent">{employees}</span>
              </div>
              <input 
                type="range" min="1" max="10" step="1" 
                value={employees} onChange={(e) => setEmployees(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>
          </div>

          {/* Results */}
          <div className="bg-background rounded-2xl p-8 border border-white/5 flex flex-col justify-center space-y-6">
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <span className="text-muted-foreground">{t.labels.weekly}</span>
              <span className="text-xl font-semibold">{formatCurrency(weeklyCost)} NOK</span>
            </div>
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <span className="text-muted-foreground">{t.labels.monthly}</span>
              <motion.span 
                key={monthlyCost}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-accent"
              >
                {formatCurrency(monthlyCost)} NOK
              </motion.span>
            </div>
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <span className="text-muted-foreground">{t.labels.annual}</span>
              <span className="text-3xl font-bold">{formatCurrency(annualCost)} NOK</span>
            </div>
            <div className="flex justify-between items-end pt-2">
              <span className="text-muted-foreground font-medium">{t.labels.payback}</span>
              <span className="text-xl font-bold text-green-400">&lt; {paybackMonths} {t.labels.months}</span>
            </div>
          </div>

        </div>

        <div className="mt-12 text-center">
          <a 
            href="#contact" 
            className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform"
          >
            {t.labels.cta}
          </a>
        </div>

      </div>
    </section>
  );
}
