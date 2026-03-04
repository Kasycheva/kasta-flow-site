import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import useEmblaCarousel from 'embla-carousel-react';
import { Quote, Star } from "lucide-react";

export function CaseStudies() {
  const { lang } = useLanguage();
  const [emblaRef] = useEmblaCarousel({ align: 'start', loop: true });

  const t = {
    badge: lang === 'en' ? 'Case Studies' : 'Prosjekter',
    title: lang === 'en' ? 'Real automations. Real results.' : 'Ekte automatiseringer. Ekte resultater.',
    cases: [
      {
        badge: 'Integration',
        title: lang === 'en' ? 'Booking automation for a local restaurant' : 'Bookingautomasjon for en lokal restaurant',
        metrics: ['0 Double bookings', '3h Saved per day']
      },
      {
        badge: 'CRM Flow',
        title: lang === 'en' ? 'Lead capture system for a consultant' : 'Lead-fangst system for en konsulent',
        metrics: ['+40% Conversion', '5h Saved per week']
      },
      {
        badge: 'Vipps + Fiken',
        title: lang === 'en' ? 'Payment automation for a beauty salon' : 'Betalingsautomasjon for en salong',
        metrics: ['6h Saved per week', 'Instant invoices']
      }
    ],
    testiBadge: lang === 'en' ? 'What clients say' : 'Hva kunder sier',
    testiTitle: lang === 'en' ? 'Trusted by businesses across Norway' : 'Klarert av bedrifter over hele Norge',
    testimonials: [
      { quote: "Everything just works now — no more phone calls, no more double bookings. Fast delivery.", author: "Erik A.", role: "Restaurant Owner" },
      { quote: "I don't even think about invoicing anymore. It just runs in the background. Worth every krone.", author: "Marte O.", role: "Consultant" },
      { quote: "Clean, professional and exactly what a small business needs. Excellent written communication.", author: "Jonas B.", role: "Real Estate" },
      { quote: "Zero technical knowledge needed. They set up our CRM and trained the team. Game changer.", author: "Silje H.", role: "CEO" }
    ]
  };

  return (
    <section id="cases" className="py-32 bg-gradient-to-b from-[#0A0A0A] to-[#0D0D0D]">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Cases */}
        <div className="mb-32">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6 text-sm text-accent">
              ✦ {t.badge}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">{t.title}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.cases.map((c, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="cinematic-card group"
              >
                <div className="h-48 bg-white/5 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10" />
                  {/* landing page hero scenic minimal abstract dark shapes */}
                  <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500" alt="Abstract" />
                  <span className="absolute bottom-4 left-6 z-20 px-3 py-1 bg-black/80 backdrop-blur text-xs font-semibold rounded-md border border-white/10">
                    {c.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-6">{c.title}</h3>
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    {c.metrics.map((m, j) => (
                      <div key={j} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{m.split(' ')[0]}</span>
                        <span className="font-medium">{m.substring(m.indexOf(' ') + 1)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">{t.testiBadge}</span>
            <h2 className="text-3xl font-bold mt-4">{t.testiTitle}</h2>
          </div>

          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex gap-6 pb-8">
              {t.testimonials.map((testi, i) => (
                <div key={i} className="flex-[0_0_100%] md:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0">
                  <div className="cinematic-card p-8 h-full flex flex-col">
                    <Quote className="w-10 h-10 text-white/10 mb-6" />
                    <p className="text-lg leading-relaxed mb-8 flex-grow">"{testi.quote}"</p>
                    <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                        {testi.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{testi.author}</div>
                        <div className="text-xs text-muted-foreground">{testi.role}</div>
                      </div>
                      <div className="ml-auto flex text-accent">
                        {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
