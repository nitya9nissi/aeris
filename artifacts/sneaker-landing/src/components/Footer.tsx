import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-24 pb-12 px-6 md:px-12 border-t border-border/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-6">
              Never Stand Still.
            </h2>
            <p className="text-background/60 max-w-sm mb-8 text-lg">
              Join the collective. Get early access to drops, exclusive colorways, and events.
            </p>
            <form className="flex gap-0 w-full max-w-md border-b border-background/20 focus-within:border-accent transition-colors pb-2">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="bg-transparent border-none outline-none w-full text-background placeholder:text-background/40 uppercase tracking-widest text-sm font-medium"
                data-testid="input-newsletter-email"
                required
              />
              <button
                type="submit"
                className="text-accent hover:text-white transition-colors"
                data-testid="button-newsletter-submit"
                aria-label="Subscribe"
              >
                <ArrowUpRight className="w-6 h-6" />
              </button>
            </form>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase text-background/40 tracking-widest text-sm mb-6">Shop</h3>
            <ul className="space-y-4">
              <li><Link href="#collections" className="hover:text-accent transition-colors font-medium text-lg uppercase" data-testid="footer-link-all">All Sneakers</Link></li>
              <li><Link href="#collections" className="hover:text-accent transition-colors font-medium text-lg uppercase" data-testid="footer-link-core">The Core</Link></li>
              <li><Link href="#collections" className="hover:text-accent transition-colors font-medium text-lg uppercase" data-testid="footer-link-aero">Aero-X</Link></li>
              <li><Link href="#collections" className="hover:text-accent transition-colors font-medium text-lg uppercase" data-testid="footer-link-accessories">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold uppercase text-background/40 tracking-widest text-sm mb-6">Connect</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-accent transition-colors font-medium text-lg uppercase flex items-center gap-1" data-testid="footer-link-instagram">Instagram <ArrowUpRight className="w-4 h-4"/></a></li>
              <li><a href="#" className="hover:text-accent transition-colors font-medium text-lg uppercase flex items-center gap-1" data-testid="footer-link-twitter">X (Twitter) <ArrowUpRight className="w-4 h-4"/></a></li>
              <li><a href="#" className="hover:text-accent transition-colors font-medium text-lg uppercase flex items-center gap-1" data-testid="footer-link-tiktok">TikTok <ArrowUpRight className="w-4 h-4"/></a></li>
              <li><a href="#" className="hover:text-accent transition-colors font-medium text-lg uppercase flex items-center gap-1" data-testid="footer-link-support">Support <ArrowUpRight className="w-4 h-4"/></a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-background/10 gap-6">
          <div className="font-display font-black text-6xl md:text-9xl tracking-tighter text-background/5 select-none pointer-events-none">
            AERIS
          </div>
          <div className="flex flex-col items-end gap-2 text-background/40 text-sm font-medium uppercase tracking-wider text-right">
            <p>© {new Date().getFullYear()} AERIS INC.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-background transition-colors" data-testid="footer-link-terms">Terms</a>
              <a href="#" className="hover:text-background transition-colors" data-testid="footer-link-privacy">Privacy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}