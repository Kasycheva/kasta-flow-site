import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

export function Support() {
  const { lang } = useLanguage();

  const t = {
    badge: lang === 'en' ? 'Monthly Support' : 'Månedlig support',
    title: lang === 'en' ? 'Your automation keeps working. We make sure of it.' : 'Automatiseringen din fortsetter å jobbe. Vi sørger for det.',
    desc: lang === 'en' ? 'After delivery, subscribe to monthly support. We monitor systems, fix issues and make adjustments so you never worry.' : 'Etter levering kan du abonnere på support. Vi overvåker systemer, fikser problemer og justerer slik at du aldri trenger å bekymre deg.',
    plans: [
      {
        name: 'Mini',
        for: lang === 'en' ? 'For simple integrations' : 'For enkle integrasjoner',
        price: '1 800',
        inc: ['2 hours support / month', 'Error monitoring', 'API key updates'],
        exc: ['New features', 'Architecture changes'],
        btn: lang === 'en' ? 'Get started' : 'Kom i gang',
        featured: false
      },
      {
        name: 'Standard',
        for: lang === 'en' ? 'For CRM and chatbots' : 'For CRM og chatboter',
        price: '3 300',
        inc: ['5 hours support / month', 'Error alerts', 'Content updates', 'Priority email'],
        exc: ['Architecture changes'],
        btn: lang === 'en' ? 'Get started' : 'Kom i gang',
        featured: true
      },
      {
        name: 'Pro',
        for: lang === 'en' ? 'For critical systems' : 'For kritiske systemer',
        price: '7 700',
        inc: ['15 hours support / month', '24/7 monitoring', 'Logic updates', 'Dedicated contact', 'New integrations'],
        exc: ['Full redesigns'],
        btn: lang === 'en' ? 'Get started' : 'Kom i gang',
        featured: false
      }
    ]
  };

  return (
    <section id="support" className="py-32 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6 text-sm text-accent">
            💎 {t.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.desc}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {t.plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`p-8 rounded-3xl border ${plan.featured ? 'border-white/30 bg-[#161616] shadow-[0_0_40px_rgba(255,255,255,0.05)]' : 'border-white/10 bg-card'} relative flex flex-col h-full`}
            >
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  ✦ {lang === 'en' ? 'Most Popular' : 'Mest Populær'}
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.for}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">NOK / mo</span>
                </div>
              </div>

              <div className="space-y-6 flex-grow">
                <ul className="space-y-3">
                  {plan.inc.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-accent shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-3 border-t border-white/10 pt-6">
                  {plan.exc.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm opacity-50">
                      <X className="w-5 h-5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="#contact"
                className={`mt-8 w-full block text-center py-4 rounded-xl font-semibold transition-colors ${plan.featured ? 'bg-white text-black hover:bg-gray-200' : 'bg-transparent border border-white/20 hover:bg-white/5 text-white'}`}
              >
                {plan.btn}
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
