export const galleryCategories = [
  { id: 'all', label: 'همه' },
  { id: 'blocks', label: 'بلوک‌های سنگ' },
  { id: 'products', label: 'محصولات' },
  { id: 'factory', label: 'محیط کارخانه' },
  { id: 'process', label: 'فرآیند تولید' },
] as const;

export type GalleryCategory = Exclude<(typeof galleryCategories)[number]['id'], 'all'>;

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

export const galleryItems: GalleryItem[] = [
  {
    id: 'blocks-dawn',
    src: '/images/blocks-dawn.webp',
    alt: 'بلوک‌های بزرگ سنگ مرمریت در محوطه معدن هنگام طلوع',
    caption: 'بلوک‌های سنگ در محوطه معدن',
    category: 'blocks',
  },
  {
    id: 'blocks-yard',
    src: '/images/hero-quarry.webp',
    alt: 'انبوه بلوک‌های سنگ کرم‌رنگ با کوهستان در پس‌زمینه',
    caption: 'بلوک‌های استخراج‌شده آباده',
    category: 'blocks',
  },
  {
    id: 'marble-macro',
    src: '/images/marble-macro.webp',
    alt: 'بافت نزدیک سنگ مرمریت با رگه‌های طبیعی',
    caption: 'بافت و رگه‌های مرمریت آباده',
    category: 'products',
  },
  {
    id: 'lobby',
    src: '/images/lobby.webp',
    alt: 'لابی مدرن با سنگ مرمریت کرم‌رنگ در کف و میز',
    caption: 'کاربرد مرمریت در فضای معماری',
    category: 'products',
  },
  {
    id: 'bathroom',
    src: '/images/bathroom.webp',
    alt: 'سرویس بهداشتی لوکس با سنگ مرمریت کرم‌رنگ',
    caption: 'مرمریت در فضای داخلی',
    category: 'products',
  },
  {
    id: 'factory-hall',
    src: '/images/factory-hall.webp',
    alt: 'سالن کارخانه سنگبری با اسلب‌های ایستاده و نور طبیعی',
    caption: 'سالن نگهداری اسلب‌ها',
    category: 'factory',
  },
  {
    id: 'showroom',
    src: '/images/showroom.webp',
    alt: 'اسلب‌های صیقلی سنگ در نمایشگاه سنگ',
    caption: 'نمایشگاه اسلب سنگ',
    category: 'factory',
  },
  {
    id: 'process-saw',
    src: '/images/process-saw.webp',
    alt: 'دستگاه برش صنعتی در حال برش بلوک سنگ با پاشش آب',
    caption: 'برش بلوک با دستگاه اره',
    category: 'process',
  },
];
