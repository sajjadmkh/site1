export const galleryCategories = [
  { id: 'all', label: 'همه' },
  { id: 'factory', label: 'کارخانه' },
  { id: 'products', label: 'محصولات سنگی' },
  { id: 'process', label: 'فرآیند تولید' },
  { id: 'blocks', label: 'بلوک‌های سنگ' },
] as const;

export type GalleryCategory = Exclude<(typeof galleryCategories)[number]['id'], 'all'>;

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

/**
 * Only photographs of Farvardin Stone itself belong here — the factory
 * entrance, the production hall and the Abadeh marble inventory.
 * Add new items to this list as more official photographs arrive.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'factory-entrance',
    src: '/images/real/factory-entrance.webp',
    alt: 'سردر کارخانه سنگبری فروردین در شهرک صنعتی رضوانشهر اصفهان',
    caption: 'سردر کارخانه سنگبری فروردین',
    category: 'factory',
  },
  {
    id: 'factory-hall',
    src: '/images/real/factory-hall-1.webp',
    alt: 'سالن تولید کارخانه با اسلب‌های سنگ مرمریت روی پالت',
    caption: 'سالن تولید و اسلب‌های آماده',
    category: 'factory',
  },
  {
    id: 'slabs-polished',
    src: '/images/real/slabs-1.webp',
    alt: 'اسلب‌های صیقلی سنگ مرمریت آباده در سالن کارخانه',
    caption: 'اسلب‌های صیقلی مرمریت آباده',
    category: 'products',
  },
  {
    id: 'slabs-close',
    src: '/images/real/slabs-2.webp',
    alt: 'نمای نزدیک از بافت و رگه‌های اسلب مرمریت آباده',
    caption: 'بافت و رگه‌های مرمریت',
    category: 'products',
  },
  {
    id: 'cutting',
    src: '/images/real/factory-hall-2.webp',
    alt: 'اپراتور در حال برش اسلب سنگ با دستگاه اره صنعتی',
    caption: 'برش اسلب با اره صنعتی',
    category: 'process',
  },
  {
    id: 'quarry-blocks',
    src: '/images/real/quarry.webp',
    alt: 'بلوک‌های سنگ مرمریت در محوطه معدن با کوهستان در پس‌زمینه',
    caption: 'بلوک‌های استخراج‌شده مرمریت',
    category: 'blocks',
  },
];
