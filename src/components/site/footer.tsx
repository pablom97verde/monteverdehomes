import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="w-full bg-charcoal-black pb-10 pt-section-gap text-stucco-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop">
        <div className="col-span-12 mb-12 md:col-span-4 md:mb-0">
          <span className="mb-6 block font-headline-md text-2xl font-bold uppercase tracking-tighter text-metallic-gold">MONTEVERDE HOMES</span>
          <p className="max-w-xs font-body-md text-body-md leading-relaxed text-on-surface-variant">
            Defining luxury real estate through uncompromising architectural standards and bespoke service since 1994.
          </p>
        </div>
        <div className="col-span-6 space-y-4 md:col-span-2">
          <h4 className="mb-6 font-label-caps text-label-caps uppercase text-metallic-gold">Expertise</h4>
          {["Residential", "Commercial", "Development"].map((item) => (
            <Link className="block text-on-surface-variant underline underline-offset-4 transition-all hover:text-metallic-gold" href="/" key={item}>
              {item}
            </Link>
          ))}
        </div>
        <div className="col-span-6 space-y-4 md:col-span-2">
          <h4 className="mb-6 font-label-caps text-label-caps uppercase text-metallic-gold">Company</h4>
          {["About Us", "Careers", "Press"].map((item) => (
            <Link className="block text-on-surface-variant underline underline-offset-4 transition-all hover:text-metallic-gold" href="/" key={item}>
              {item}
            </Link>
          ))}
        </div>
        <div className="col-span-12 mt-12 md:col-span-4 md:mt-0">
          <h4 className="mb-6 font-label-caps text-label-caps uppercase text-metallic-gold">Newsletter</h4>
          <div className="flex border-b border-stucco-white/20 pb-2">
            <input className="w-full border-none bg-transparent font-body-md text-stucco-white placeholder:text-on-surface-variant focus:ring-0" placeholder="Email for exclusive updates" type="email" />
            <button className="transition-colors hover:text-metallic-gold" aria-label="Subscribe">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-20 flex max-w-[1440px] flex-col items-center justify-between gap-6 border-t border-stucco-white/5 px-margin-mobile pt-10 md:flex-row md:px-margin-desktop">
        <span className="font-body-md text-body-md text-on-surface-variant">© 2026 Monteverde Homes Real Estate. All rights reserved.</span>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"].map((item) => (
            <Link className="font-label-caps text-sm uppercase tracking-widest text-on-surface-variant hover:text-metallic-gold" href="/" key={item}>
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
