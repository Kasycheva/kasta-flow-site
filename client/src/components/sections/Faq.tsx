import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageCircle } from "lucide-react";

export function Faq() {
  const { lang } = useLanguage();

  const t = {
    badge: lang === 'en' ? 'FAQ' : 'Ofte stilte spørsmål',
    title: lang === 'en' ? 'Questions we hear most often' : 'Spørsmål vi hører oftest',
    faqs: [
      {
        q: lang === 'en' ? 'Do I need technical knowledge?' : 'Trenger jeg teknisk kunnskap?',
        a: lang === 'en' ? 'Not at all. We handle all the complexity. You answer a few questions, and we do the rest.' : 'Absolutt ikke. Vi håndterer all kompleksitet. Du svarer på noen spørsmål, og vi gjør resten.'
      },
      {
        q: lang === 'en' ? 'How does it work without calls?' : 'Hvordan fungerer det uten samtaler?',
        a: lang === 'en' ? 'We work entirely in writing (Email/WhatsApp). It saves time and creates a clear paper trail. We deliver via short Loom screen recordings.' : 'Vi jobber utelukkende skriftlig (E-post/WhatsApp). Det sparer tid og skaper et tydelig spor. Vi leverer via korte Loom-skjermopptak.'
      },
      {
        q: lang === 'en' ? 'How long does it take?' : 'Hvor lang tid tar det?',
        a: lang === 'en' ? 'Simple integrations take 3-5 days. Complex setups take 5-10 days. The timeline starts when we get access.' : 'Enkle integrasjoner tar 3-5 dager. Komplekse oppsett tar 5-10 dager. Tidslinjen starter når vi får tilgang.'
      },
      {
        q: lang === 'en' ? 'What are the payment terms?' : 'Hva er betalingsbetingelsene?',
        a: lang === 'en' ? '50% deposit before we start, 50% upon delivery via Vipps or bank invoice.' : '50% depositum før vi starter, 50% ved levering via Vipps eller bankfaktura.'
      }
    ]
  };

  return (
    <section id="faq" className="py-32 bg-[#0A0A0A]">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6 text-sm text-accent">
            ❓ {t.badge}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">{t.title}</h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-16 items-start">
          
          <div className="w-full">
            <Accordion type="single" collapsible className="w-full">
              {t.faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-white/10 py-2">
                  <AccordionTrigger className="text-lg font-display hover:text-accent hover:no-underline text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2 pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Decorative Chat Mockup */}
          <div className="hidden lg:flex flex-col bg-card border border-border rounded-3xl p-6 h-[500px] cinematic-shadow relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-card to-transparent z-10" />
            
            <div className="flex items-center gap-3 mb-8 relative z-20 border-b border-white/5 pb-4">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="font-semibold text-sm">Kasta Flow Support</span>
            </div>

            <div className="flex-grow flex flex-col justify-end space-y-4">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="bg-white/5 p-4 rounded-2xl rounded-bl-none max-w-[85%] self-start text-sm text-gray-300">
                Hi, I run a salon and spend hours on invoicing. Can you help?
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="bg-white text-black p-4 rounded-2xl rounded-br-none max-w-[85%] self-end text-sm font-medium">
                Yes! We can automate Vipps to Fiken directly. No more manual work.
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="bg-white/5 p-4 rounded-2xl rounded-bl-none max-w-[85%] self-start text-sm text-gray-300">
                Sounds perfect. How do we start?
              </motion.div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-muted-foreground justify-center">
              <MessageCircle className="w-4 h-4" /> All communication is written
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
