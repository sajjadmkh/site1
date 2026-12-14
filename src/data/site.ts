export const site = {
  name: 'سنگبری فروردین',
  nameEn: 'FARVARDIN STONE',
  tagline: 'اصالت در دل سنگ',
  role: 'تولید و عرضه سنگ مرمریت آباده',
  intro:
    'کیفیت، اصالت و انتخابی ماندگار برای پروژه‌های ساختمانی شما',
  description:
    'تولید و عرضه سنگ ساختمانی با تمرکز بر سنگ مرمریت آباده؛ از استخراج بلوک تا تحویل اسلب و تایل آماده اجرا.',
  // Placeholder contact details — replace with the factory's real numbers.
  phoneLabel: '۰۳۱ - ۰۰۰ ۰۰۰۰',
  phoneHref: 'tel:+98310000000',
  whatsappLabel: '۰۹۱۲ ۰۰۰ ۰۰۰۰',
  whatsappHref: 'https://wa.me/989120000000',
  email: 'info@farvardinstone.ir',
  address: 'اصفهان، شهرک صنعتی رضوانشهر، خیابان ششم غربی',
  addressShort: 'شهرک صنعتی رضوانشهر، خیابان ششم غربی',
  city: 'اصفهان',
  hours: 'شنبه تا پنجشنبه · ۸:۰۰ تا ۱۷:۰۰',
  mapEmbed:
    'https://maps.google.com/maps?q=%D8%B4%D9%87%D8%B1%DA%A9%20%D8%B5%D9%86%D8%B9%D8%AA%DB%8C%20%D8%B1%D8%B6%D9%88%D8%A7%D9%86%D8%B4%D9%87%D8%B1%20%D8%A7%D8%B5%D9%81%D9%87%D8%A7%D9%86&z=12&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=%D8%B4%D9%87%D8%B1%DA%A9+%D8%B5%D9%86%D8%B9%D8%AA%DB%8C+%D8%B1%D8%B6%D9%88%D8%A7%D9%86%D8%B4%D9%87%D8%B1+%D8%A7%D8%B5%D9%81%D9%87%D8%A7%D9%86',
} as const;

export const navItems = [
  { label: 'خانه', href: '/#home' },
  { label: 'محصولات', href: '/#products' },
  { label: 'گالری تصاویر', href: '/#gallery' },
  { label: 'درباره ما', href: '/#about' },
  { label: 'تماس با ما', href: '/#contact' },
] as const;

export const features = [
  {
    icon: 'factory' as const,
    title: 'تولید مستقیم',
    text: 'از معدن تا پروژه، بدون واسطه',
  },
  {
    icon: 'quality' as const,
    title: 'کیفیت تضمینی',
    text: 'کنترل مرحله‌به‌مرحله سنگ',
  },
  {
    icon: 'heritage' as const,
    title: 'اصالت و تجربه',
    text: 'تجربه چند نسل در صنعت سنگ',
  },
  {
    icon: 'support' as const,
    title: 'پشتیبانی حرفه‌ای',
    text: 'همراه شما تا پایان پروژه',
  },
];
