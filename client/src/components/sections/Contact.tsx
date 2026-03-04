import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useForm } from "react-form";
import { useCreateAuditRequest } from "@/hooks/use-audit-requests";
import { Mic, PenLine, Send, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Contact() {
  const { lang } = useLanguage();
  const [mode, setMode] = useState<'form' | 'voice'>('form');
  const [voiceState, setVoiceState] = useState<'idle' | 'recording' | 'processing' | 'done'>('idle');
  
  const mutation = useCreateAuditRequest();

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    
    mutation.mutate({
      name: fd.get("name") as string,
      email: fd.get("email") as string,
      company: fd.get("company") as string || undefined,
      teamSize: fd.get("teamSize") as string,
      services: fd.getAll("services").join(", "),
      description: fd.get("description") as string,
      channel: fd.get("channel") as string,
      type: "form"
    });
  };

  const handleVoiceSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    mutation.mutate({
      name: "Voice Lead", // Placeholder
      email: fd.get("email") as string,
      description: "Voice recording transcript placeholder.",
      channel: fd.get("channel") as string,
      type: "voice"
    });
  };

  const mockVoiceProcess = () => {
    setVoiceState('recording');
    setTimeout(() => setVoiceState('processing'), 3000);
    setTimeout(() => setVoiceState('done'), 4500);
  };

  const t = {
    badge: lang === 'en' ? 'Free Audit' : 'Gratis analyse',
    title: lang === 'en' ? 'Not sure where to start?' : 'Usikker på hvor du skal begynne?',
    desc: lang === 'en' ? 'Tell us about your business and tasks that eat your time. We will send a proposal within 48 hours.' : 'Fortell oss om bedriften din. Vi sender et forslag innen 48 timer.',
    formLabel: lang === 'en' ? 'Fill in a form' : 'Fyll ut skjema',
    voiceLabel: lang === 'en' ? 'Record voice' : 'Ta opp stemmen'
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-[#0D0D0D] to-background">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6 text-sm text-accent">
            📋 {t.badge}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.title}</h2>
          <p className="text-muted-foreground">{t.desc}</p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-card border border-border p-1 rounded-xl flex gap-1">
            <button 
              onClick={() => setMode('form')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all ${mode === 'form' ? 'bg-white text-black' : 'text-muted-foreground hover:text-white'}`}
            >
              <PenLine className="w-4 h-4" /> {t.formLabel}
            </button>
            <button 
              onClick={() => setMode('voice')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all ${mode === 'voice' ? 'bg-white text-black' : 'text-muted-foreground hover:text-white'}`}
            >
              <Mic className="w-4 h-4" /> {t.voiceLabel}
            </button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-3xl p-8 md:p-12 cinematic-shadow min-h-[500px] relative">
          
          <AnimatePresence mode="wait">
            {mode === 'form' ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {mutation.isSuccess ? (
                   <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                     <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">✓</div>
                     <h3 className="text-2xl font-bold mb-2">Request Received</h3>
                     <p className="text-muted-foreground">We will get back to you within 48 hours.</p>
                   </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Name *</label>
                        <input name="name" required className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="Jane Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email *</label>
                        <input name="email" type="email" required className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="jane@company.com" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Company (Optional)</label>
                      <input name="company" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="Acme AS" />
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium">What takes the most time? *</label>
                      <textarea name="description" required rows={4} className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors resize-none" placeholder="Describe your workflow and pain points..."></textarea>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium">Preferred Contact Channel</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="channel" value="Email" defaultChecked className="accent-white" /> Email
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="channel" value="WhatsApp" className="accent-white" /> WhatsApp
                        </label>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={mutation.isPending}
                      className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 mt-8 disabled:opacity-50"
                    >
                      {mutation.isPending ? <><Loader2 className="w-5 h-5 animate-spin"/> Sending...</> : <><Send className="w-5 h-5"/> Send Request</>}
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="voice"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center justify-center h-full py-10"
              >
                {voiceState === 'idle' && (
                  <>
                    <button onClick={mockVoiceProcess} className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                      <Mic className="w-10 h-10" />
                    </button>
                    <p className="mt-8 text-lg font-medium">Tap to start recording</p>
                    <p className="text-muted-foreground text-sm mt-2">Just talk naturally about your business.</p>
                  </>
                )}
                
                {voiceState === 'recording' && (
                  <>
                    <div className="w-24 h-24 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center relative">
                      <span className="absolute inset-0 rounded-full border border-red-500 animate-ping"></span>
                      <Mic className="w-10 h-10" />
                    </div>
                    <p className="mt-8 text-lg font-medium text-red-400">Listening...</p>
                  </>
                )}

                {voiceState === 'processing' && (
                  <>
                     <Loader2 className="w-16 h-16 text-accent animate-spin" />
                     <p className="mt-8 text-lg font-medium">Processing audio...</p>
                  </>
                )}

                {voiceState === 'done' && (
                  <form onSubmit={handleVoiceSubmit} className="w-full max-w-md space-y-6">
                    <div className="bg-background p-4 rounded-xl border border-border text-sm text-gray-300">
                      "I run a small real estate firm and I spend hours copying leads from our website into a spreadsheet..." <br/><br/>
                      <em className="text-muted-foreground text-xs">(Mock transcript)</em>
                    </div>
                    <input name="email" type="email" required className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none" placeholder="Your Email *" />
                    <input type="hidden" name="channel" value="Email" />
                    <button type="submit" disabled={mutation.isPending} className="w-full py-4 bg-white text-black font-bold rounded-xl">
                      {mutation.isPending ? 'Sending...' : 'Send Recording'}
                    </button>
                    <button type="button" onClick={() => setVoiceState('idle')} className="w-full py-4 bg-transparent text-white font-medium">
                      Retry
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
