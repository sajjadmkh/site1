import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { galleryCategories, galleryItems, type GalleryCategory } from '../data/gallery';
import { Lightbox } from './Lightbox';
import { Tilt3D } from './motion/Tilt3D';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type Filter = GalleryCategory | 'all';

const ratios = [
  'aspect-[4/5]',
  'aspect-[3/2]',
  'aspect-square',
  'aspect-[3/2]',
  'aspect-[4/5]',
  'aspect-[3/2]',
  'aspect-square',
  'aspect-[3/2]',
];

export function GallerySection() {
  const [filter, setFilter] = useState<Filter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <section id="gallery" className="section-pad bg-sand">
      <div className="container-stone">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="گالری تصاویر"
            title="نگاهی به سنگ و کارخانه"
            subtitle="تصاویری از کارخانه، سالن تولید و اسلب‌های مرمریت آباده در فروردین."
          />
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="دسته‌بندی تصاویر"
          >
            {galleryCategories.map((category) => {
              const isActive = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setFilter(category.id);
                    setActiveIndex(null);
                  }}
                  aria-pressed={isActive}
                  className={`min-h-11 rounded-[2px] border px-4 text-[0.8rem] font-medium transition-colors duration-300 ${
                    isActive
                      ? 'border-brand bg-brand text-white'
                      : 'border-ink/15 text-ink/65 hover:border-brand/50 hover:text-ink'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-12">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {items.map((item, index) => (
              <Tilt3D
                key={item.id}
                max={7}
                depth={14}
                className="mb-5 break-inside-avoid"
              >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`بزرگ‌نمایی تصویر: ${item.caption}`}
                className="group relative block w-full overflow-hidden rounded-[3px] bg-bone text-start"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                    ratios[index % ratios.length]
                  }`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-4 bottom-4 flex translate-y-2 items-center justify-between gap-3 text-bone opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[0.82rem] font-medium">{item.caption}</span>
                  <Maximize2 className="size-4 shrink-0 text-gold-soft" strokeWidth={1.6} />
                </span>
              </button>
              </Tilt3D>
            ))}
          </div>
        </Reveal>
      </div>

      <Lightbox
        items={items}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </section>
  );
}
