export type Product = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  applications: string[];
};

/**
 * Product catalogue. New stones only need a new entry here — the products
 * section and the product page are driven entirely by this list.
 * Farvardin currently offers Abadeh marble only; travertine and other stones
 * are not part of the current inventory.
 */
export const products: Product[] = [
  {
    slug: 'abadeh-marble',
    name: 'سنگ مرمریت آباده',
    category: 'مرمریت · آباده',
    shortDescription:
      'سنگ مرمریت آباده با کیفیت بالا، رنگ و بافت یکدست و رگه‌های طبیعی طلایی؛ مناسب برای نما، کف و پروژه‌های ساختمانی.',
    description:
      'سنگ مرمریت آباده یکی از شناخته‌شده‌ترین سنگ‌های ساختمانی ایران است. این سنگ با زمینه کرم روشن و رگه‌های طبیعی طلایی و خاکستری، در برابر شرایط جوی مقاوم است و برای نمای ساختمان، کف‌سازی، دیوار و کانتر انتخاب می‌شود. در سنگبری فروردین، بلوک‌های منتخب آباده با دستگاه‌های دقیق برش داده می‌شوند و در مراحل ساب و پرداخت، کیفیت سطح به‌صورت مرحله‌به‌مرحله کنترل می‌شود.',
    image: '/images/real/slabs-1.webp',
    imageAlt: 'اسلب‌های صیقلی سنگ مرمریت آباده در سالن کارخانه فروردین',
    highlights: ['رگه‌های طبیعی و یکتا', 'مقاومت بالا در برابر شرایط جوی', 'پرداخت و ابعاد سفارشی'],
    specs: [
      { label: 'رنگ', value: 'کرم روشن با رگه‌های طلایی و خاکستری' },
      { label: 'بافت', value: 'یکدست با رگه‌های طبیعی' },
      { label: 'ضخامت', value: '۲ و ۳ سانتی‌متر' },
      { label: 'ابعاد', value: 'تایل و اسلب — قابل سفارش' },
      { label: 'پرداخت', value: 'ساب، هوند و براش' },
      { label: 'استخراج', value: 'معدن آباده، استان فارس' },
    ],
    applications: ['نمای ساختمان', 'کف‌سازی', 'دیوار و پله', 'کانتر و میز'],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
