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

/** Full-width beige promise band, split into hairline-separated segments. */
export function FeatureBar() {
  return (
    <section
      id="features"
      aria-label="مزیت‌های سنگبری فروردین"
      className="relative z-20 -mt-16 bg-beige md:-mt-20"
    >
      <div className="container-stone">
        <div className="grid divide-y divide-ink/10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon];
            return (
              <Reveal key={feature.title} variant="tilt" delay={index * 0.06}>
                <div className="group flex h-full items-start gap-4 px-6 py-7 transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-bone/45 sm:px-7">
                  <Icon
                    className="mt-0.5 size-7 shrink-0 text-brand transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110"
                    strokeWidth={1.35}
                  />
                  <div>
                    <h2 className="text-[0.95rem] font-bold text-ink">{feature.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink/60">{feature.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
