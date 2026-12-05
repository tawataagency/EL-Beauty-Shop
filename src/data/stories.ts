import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'droplets'
  | 'heart'
  | 'sun'
  | 'sparkles'
  | 'palette'
  | 'wind'
  | 'shield'
  | 'feather';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-serum',
    title: 'سرم آبرسان',
    icon: 'droplets',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'آبرسانی چندلایه با سرم هیالورونیک B5',
        caption: 'جذب سریع بدون حس چسبندگی؛ مناسب استفاده پیش از مرطوب‌کننده و ضدآفتاب.',
        accentLabel: 'مراقبت پوست',
        targetProductId: 'el-hyaluronic-serum',
        gradientClass: 'from-[#16181d] via-[#133547] to-[#0c6e94]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب فرمول خالص یا نیاسینامید',
        caption: 'در صفحه محصول می‌توانید نسخه متناسب با نوع پوست خود و موجودی نمونه را ببینید.',
        accentLabel: 'انتخاب نسخه',
        targetProductId: 'el-hyaluronic-serum',
        gradientClass: 'from-[#16181d] via-[#1c2a36] to-[#0f766e]',
      },
    ],
  },
  {
    id: 'story-lipstick',
    title: 'رژ مخملی',
    icon: 'heart',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'رنگ‌های مخملی Velvet Rose',
        caption: 'پوشش یکنواخت با کدهای ۰۴ رزوود، ۰۷ آجری گرم و ۱۱ نود صورتی.',
        accentLabel: 'آرایش لب',
        targetProductId: 'el-velvet-lipstick',
        gradientClass: 'from-[#16181d] via-[#342124] to-[#7a3f37]',
      },
    ],
  },
  {
    id: 'story-sunscreen',
    title: 'ضدآفتاب سبک',
    icon: 'sun',
    slides: [
      {
        id: 'st-3-1',
        headline: 'فلوئید نامرئی SPF50 بدون رد سفیدی',
        caption: 'محافظت روزانه در دو نسخه بی‌رنگ و بژ روشن، مناسب زیر میکاپ.',
        accentLabel: 'روتین صبح',
        targetProductId: 'el-sunscreen-fluid',
        gradientClass: 'from-[#16181d] via-[#18384a] to-[#0c6e94]',
      },
    ],
  },
  {
    id: 'story-palette',
    title: 'پالت سایه',
    icon: 'palette',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پالت ۴ رنگ کاربردی Studio Nude',
        caption: 'ترکیب ۳ سایه مات و ۱ شیمر شامپاینی در هارمونی‌های گرم و سرد.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'el-eyeshadow-palette',
        gradientClass: 'from-[#16181d] via-[#2e2426] to-[#6e4640]',
      },
    ],
  },
  {
    id: 'story-barrier',
    title: 'کرم سرامید',
    icon: 'shield',
    slides: [
      {
        id: 'st-5-1',
        headline: 'تقویت سد دفاعی پوست با سرامیدها',
        caption: 'قابل انتخاب در دو بافت کرمی غنی و ژل-کرم سبک برای روتین شب و روز.',
        accentLabel: 'ترمیم و نرمی',
        targetProductId: 'el-barrier-cream',
        gradientClass: 'from-[#16181d] via-[#1b3038] to-[#0f766e]',
      },
    ],
  },
  {
    id: 'story-cleanser',
    title: 'پاک‌کننده',
    icon: 'wind',
    slides: [
      {
        id: 'st-6-1',
        headline: 'روتین پاکسازی دو مرحله‌ای ملایم',
        caption: 'میسلار واتر التیام‌بخش و فوم آمینواسید با pH متعادل برای شروع پاک روتین.',
        accentLabel: 'پاکسازی پوست',
        targetProductId: 'el-micellar-cleanser',
        gradientClass: 'from-[#16181d] via-[#163442] to-[#0c6e94]',
      },
    ],
  },
  {
    id: 'story-mask',
    title: 'ماسک فوری',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'طراوت ۱۵ دقیقه‌ای پیش از میکاپ',
        caption: 'ماسک ورقه‌ای هیدروژلی B5 برای آماده‌سازی و نرمی فوری پوست.',
        accentLabel: 'مراقبت سریع',
        targetProductId: 'el-hydrogel-mask',
        gradientClass: 'from-[#16181d] via-[#1d3240] to-[#0c6e94]',
      },
    ],
  },
  {
    id: 'story-brushes',
    title: 'ست براش',
    icon: 'feather',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ابزارهای نرم برای فید یکدست',
        caption: 'ست براش الیاف مصنوعی لطیف همراه با اسفنج بلندر بدون لاتکس.',
        accentLabel: 'ابزار میکاپ',
        targetProductId: 'el-makeup-brushes',
        gradientClass: 'from-[#16181d] via-[#252c36] to-[#3f596b]',
      },
    ],
  },
];
