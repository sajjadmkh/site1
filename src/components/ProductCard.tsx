import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';
import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  featured?: boolean;
};

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const media = (
    <Link
      to={`/products/${product.slug}`}
      aria-label={`مشاهده جزئیات ${product.name}`}
      className={`group/media relative block overflow-hidden bg-cream ${
        featured ? 'h-full min-h-[18rem]' : 'aspect-[4/3]'
      }`}
    >
      <img
        src={product.image}
        alt={product.imageAlt}
        loading="lazy"
        decoding="async"
        width={1200}
        height={900}
        className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:scale-[1.05]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/media:opacity-100" />
      <span className="absolute bottom-5 end-5 flex size-11 translate-y-2 items-center justify-center rounded-full border border-bone/40 bg-charcoal/40 text-bone opacity-0 backdrop-blur-sm transition-all duration-500 group-hover/media:translate-y-0 group-hover/media:opacity-100">
        <ArrowUpLeft className="size-5" strokeWidth={1.6} />
      </span>
    </Link>
  );

  const details = (
    <div className={featured ? 'flex flex-col justify-center p-7 sm:p-10' : 'p-6'}>
      <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-gold">
        {product.category}
      </p>
      <h3
        className={`mt-3 font-black leading-tight text-brown ${
          featured ? 'text-[clamp(1.6rem,3vw,2.4rem)]' : 'text-xl'
        }`}
      >
        {product.name}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-brown/65">{product.shortDescription}</p>

      {featured && (
        <ul className="mt-6 space-y-2.5">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2.5 text-sm text-brown/75">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-gold" />
              {highlight}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
        <Link
          to={`/products/${product.slug}`}
          className="btn btn-outline-dark h-11 px-5 text-[0.85rem]"
        >
          مشاهده جزئیات
        </Link>
        <Link to="/#quote" className="btn btn-gold h-11 px-5 text-[0.85rem]">
          استعلام قیمت
          <ArrowLeft className="size-4" strokeWidth={2} />
        </Link>
      </div>
    </div>
  );

  if (featured) {
    return (
      <article className="group grid overflow-hidden rounded-[3px] border border-brown/10 bg-bone shadow-[0_30px_70px_-52px_rgba(37,40,44,0.6)] lg:grid-cols-[0.95fr_1.05fr]">
        {details}
        <div className="order-first lg:order-last">{media}</div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-brown/10 bg-bone transition-shadow duration-500 hover:shadow-[0_26px_60px_-40px_rgba(37,40,44,0.55)]">
      {media}
      <div className="flex flex-1 flex-col">{details}</div>
    </article>
  );
}
