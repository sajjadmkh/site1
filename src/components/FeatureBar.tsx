import { BadgeCheck, Factory, Gem, Headphones } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { features } from '../data/site';
import { Reveal } from './Reveal';

const icons: Record<(typeof features)[number]['icon'], LucideIcon> = {
  factory: Factory,
  quality: BadgeCheck,
  heritage: Gem,
  support: Headphones,
};

export function FeatureBar() {
  return (
    <section id="features" aria-label="مزیت‌های سنگبری فروردین" className="relative z-20 -mt-16 md:-mt-20">
      <div className="container-stone">
        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-[3px] border border-brown/10 bg-brown/10 shadow-[0_34px_80px_-46px_rgba(37,40,44,0.55)] sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = icons[feature.icon];
              return (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 bg-bone/95 px-6 py-7 backdrop-blur-md sm:px-7"
                >
                  <Icon className="mt-0.5 size-7 shrink-0 text-gold" strokeWidth={1.35} />
                  <div>
                    <h2 className="text-[0.95rem] font-bold text-brown">{feature.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-brown/60">{feature.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
