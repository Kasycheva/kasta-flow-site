import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function Footer() {
  const [openModal, setOpenModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-bold text-xl">K</div>
                <span className="font-display font-semibold tracking-wider">KASTA FLOW</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Automation studio for small and medium businesses in Norway.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Services</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#services" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Vipps + Fiken</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">AI Agents</a></li>
                <li><a href="#support" className="hover:text-white transition-colors">Monthly Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Company</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#cases" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#calculator" className="hover:text-white transition-colors">ROI Calculator</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Contact</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li>kontakt@kastaflow.no</li>
                <li>Norway · Remote</li>
                <li>Response within 48h</li>
                <li className="mt-4 inline-block px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full text-xs font-medium">
                  ● Accepting new clients
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div>© 2026 Kasta Flow Studio. All rights reserved.</div>
            <div className="flex gap-6">
              <button onClick={() => setOpenModal('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
              <button onClick={() => setOpenModal('terms')} className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals using Shadcn Dialog */}
      <Dialog open={openModal !== null} onOpenChange={(open) => !open && setOpenModal(null)}>
        <DialogContent className="bg-card border-border text-foreground max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display mb-4">
              {openModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-sm leading-relaxed space-y-4 text-left">
              {openModal === 'privacy' ? (
                <>
                  <p>1. Who we are — Kasta Flow Studio is registered in Norway.</p>
                  <p>2. What data we collect — name, email, company from form.</p>
                  <p>3. Storage — Data kept secure and not shared with 3rd parties for marketing.</p>
                  <p>4. Contact — kontakt@kastaflow.no</p>
                </>
              ) : (
                <>
                  <p>1. Services — Delivered as described in proposals.</p>
                  <p>2. Payment — 50% deposit, 50% on delivery.</p>
                  <p>3. Warranty — 30-day free bug fix for our implementations.</p>
                  <p>4. Governing law — Norwegian law applies.</p>
                </>
              )}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
