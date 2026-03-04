import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Blocks, Receipt, Users, MessageSquare, BrainCircuit, Globe } from "lucide-react";

export function Services() {
  const { lang } = useLanguage();

  const t = {
    badge: lang === 'en' ? 'Services' : 'Tjenester',
    title: lang === 'en' ? 'What we build' : 'Hva vi bygger',
    desc: lang === 'en' ? 'We focus on practical solutions that deliver immediate ROI. No complex enterprise software — just tools that work.' : 'Vi fokuserer på praktiske løsninger som gir umiddelbar ROI. Ingen kompleks enterprise-programvare — bare verktøy som fungerer.',
    cards: [
      {
        icon: <Blocks className="w-6 h-6" />,
        title: lang === 'en' ? 'Simple Integrations' : 'Enkle Integrasjoner',
        desc: lang === 'en' ? 'Connect the tools you already use to pass data automatically.' : 'Koble sammen verktøyene du allerede bruker for å sende data automatisk.',
        price: 'Fra 4 800 NOK',
        features: ['Data sync', 'Webhooks', 'No maintenance']
      },
      {
        icon: <Receipt className="w-6 h-6" />,
        title: lang === 'en' ? 'Vipps + Fiken Auto' : 'Vipps + Fiken Auto',
        desc: lang === 'en' ? 'Automatic invoicing and receipts for every Vipps payment.' : 'Automatisk fakturering og kvitteringer for hver Vipps-betaling.',
        price: 'Fra 7 500 NOK',
        features: ['Instant invoices', 'Zero manual entry', 'Tax compliant']
      },
      {
        icon: <Users className="w-6 h-6" />,
        title: lang === 'en' ? 'CRM & Lead Flow' : 'CRM & Lead Flyt',
        desc: lang === 'en' ? 'Capture leads from anywhere and organize them cleanly.' : 'Fang leads fra hvor som helst og organiser dem ryddig.',
        price: 'Fra 12 000 NOK',
        features: ['HubSpot/Pipedrive', 'Email sequences', 'Notifications']
      },
      {
        icon: <MessageSquare className="w-6 h-6" />,
        title: lang === 'en' ? 'FAQ Chatbot' : 'FAQ Chatbot',
        desc: lang === 'en' ? 'An AI assistant that answers common customer questions 24/7.' : 'En AI-assistent som svarer på vanlige kundespørsmål 24/7.',
        price: 'Fra 8 500 NOK',
        features: ['Trained on your data', 'Website widget', 'Lead capture']
      },
      {
        icon: <BrainCircuit className="w-6 h-6" />,
        title: lang === 'en' ? 'Smart AI Agent' : 'Smart AI Agent',
        desc: lang === 'en' ? 'Advanced AI that can perform tasks, not just answer questions.' : 'Avansert AI som kan utføre oppgaver, ikke bare svare på spørsmål.',
        price: 'Fra 25 000 NOK',
        features: ['API access', 'Complex logic', 'Multi-step flows']
      },
      {
        icon: <Globe className="w-6 h-6" />,
        title: lang === 'en' ? 'Landing Page + Flow' : 'Landingsside + Flyt',
        desc: lang === 'en' ? 'A fast, converting page wired directly to your CRM.' : 'En rask, konverterende side koblet direkte til din CRM.',
        price: 'Fra 9 600 NOK',
        features: ['High performance', 'Responsive', 'Analytics ready']
      }
    ]
  };

  return (
    <section id="services" className="py-32 bg-card relative">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-background mb-6 text-sm text-accent">
            ✦ {t.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.title}</h2>
          <p className="text-muted-foreground text-lg">{t.desc}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="cinematic-card p-8 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2">{card.desc}</p>
              
              <ul className="space-y-2 mb-8">
                {card.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="text-accent">✓</span> {f}
                  </li>
                ))}
              </ul>
              
              <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
                <span className="text-sm font-medium">{card.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
