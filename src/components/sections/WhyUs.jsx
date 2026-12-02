import { ShieldCheck, Clock, Layers, Wallet, Cpu, HardHat } from 'lucide-react';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import SectionHeading from '../ui/SectionHeading';

const items = [
  { icon: HardHat, title: 'Experienced Team', text: 'In-house architects, engineers and craftsmen with decades of combined site experience.' },
  { icon: Layers, title: 'Quality Materials', text: 'Specified, tested and approved — we do not substitute.' },
  { icon: Clock, title: 'On-Time Delivery', text: 'Programmes are realistic. Progress is measured weekly, not promised quarterly.' },
  { icon: Wallet, title: 'Transparent Pricing', text: 'Detailed estimates, no hidden line items, and monthly reconciliation.' },
  { icon: Cpu, title: 'Modern Technology', text: 'BIM coordination, 5D cost modelling and site-level digital reporting.' },
  { icon: ShieldCheck, title: 'Safety Standards', text: 'Zero-harm policy, audited monthly, with independent site inspections.' },
];

export default function WhyUs() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-ink py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionHeading
          eyebrow="Why Atlas"
          title={<>The details<br />are the difference.</>}
        />
        <div className="mt-16 grid gap-px overflow-hidden bg-warmwhite/10 md:mt-24 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-reveal
                className="group bg-ink p-8 transition-colors duration-500 hover:bg-charcoal md:p-10"
              >
                <Icon size={32} className="text-orange" strokeWidth={1.5} />
                <h3 className="mt-8 font-display text-xl font-bold text-warmwhite md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-concrete">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}