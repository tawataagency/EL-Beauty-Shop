import type { CategoryId } from './categories';

import hyaluronicSerumImg from '../assets/images/product_hyaluronic_serum_1796491090759.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796491090647.jpg';
import sunscreenFluidImg from '../assets/images/product_sunscreen_fluid_1796491090984.jpg';
import barrierCreamImg from '../assets/images/product_barrier_cream_1796491091434.jpg';
import eyeshadowPaletteImg from '../assets/images/product_eyeshadow_palette_1796491094281.jpg';
import micellarCleanserSvg from '../assets/images/product_micellar_cleanser.svg';
import volumeMascaraSvg from '../assets/images/product_volume_mascara.svg';
import vitaminTonerSvg from '../assets/images/product_vitamin_toner.svg';
import foamWashSvg from '../assets/images/product_foam_wash.svg';
import makeupBrushesSvg from '../assets/images/product_makeup_brushes.svg';
import sheetMaskSvg from '../assets/images/product_sheet_mask.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  colorGroupLabel?: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'el-hyaluronic-serum',
    title: 'سرم آبرسان هیالورونیک اسید و ویتامین B5 ال بیوتی',
    englishModel: 'EL Hydra-Pure B5 Serum',
    brandName: 'EL Beauty Lab',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    colorGroupLabel: 'فرمولاسیون و نسخه',
    image: hyaluronicSerumImg,
    gallery: [hyaluronicSerumImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرم سبک بر پایه آب با جذب سریع برای آبرسانی عمیق لایه‌های سطحی پوست و کاهش حس کشیدگی.',
    fullDescription:
      'این محصول نمونه در پیش‌نمایش ال بیوتی شاپ برای نمایش نحوه انتخاب حجم و نوع فرمولاسیون در دسته مراقبت از پوست طراحی شده است. بافت ژلی-مایع آن بدون ایجاد چسبندگی برای استفاده پیش از کرم مرطوب‌کننده و ضدآفتاب مناسب است.',
    variants: [
      {
        id: 'serum-pure-30',
        label: 'آبرسان خالص B5 · ۳۰ میلی‌لیتر',
        colorName: 'نسخه شفاف کلاسیک (B5)',
        colorHex: '#7cc4e2',
        optionGroupLabel: 'حجم و نوع نسخه',
        optionValue: '30 ml · Hyaluron + B5',
        price: 785000,
        originalPrice: 920000,
        stock: 14,
        image: hyaluronicSerumImg,
      },
      {
        id: 'serum-niacin-30',
        label: 'آبرسان + نیاسینامید · ۳۰ میلی‌لیتر',
        colorName: 'نسخه متعادل‌کننده (Niacinamide)',
        colorHex: '#0c6e94',
        optionGroupLabel: 'حجم و نوع نسخه',
        optionValue: '30 ml · + 5% Niacinamide',
        price: 840000,
        originalPrice: 960000,
        stock: 7,
        image: hyaluronicSerumImg,
      },
      {
        id: 'serum-pro-50',
        label: 'حجم اقتصادی · ۵۰ میلی‌لیتر',
        colorName: 'نسخه اقتصادی سالنی',
        colorHex: '#3b8ea5',
        optionGroupLabel: 'حجم و نوع نسخه',
        optionValue: '50 ml · Salon Size',
        price: 1190000,
        stock: 0,
        image: hyaluronicSerumImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم آبرسان صورت (اطلاعات نمونه پیش‌نمایش)' },
      { label: 'ترکیبات کلیدی', value: 'هیالورونیک اسید چندمولکولی · پانتنول (B5)' },
      { label: 'بافت و جذب', value: 'مایع سبک بر پایه آب بدون حس چربی' },
      { label: 'مناسب برای', value: 'انواع پوست به‌ویژه پوست دهیدراته و حساس' },
      { label: 'حجم بسته‌بندی', value: '۳۰ یا ۵۰ میلی‌لیتر با قطره‌چکان شیشه‌ای' },
    ],
    faqs: [
      {
        question: 'بهترین زمان استفاده از سرم آبرسان در روتین پوستی چه زمانی است؟',
        answer:
          'معمولاً بلافاصله پس از شست‌وشو یا تونر روی پوست کمی مرطوب استفاده می‌شود و سپس با کرم مرطوب‌کننده رطوبت آن تثبیت می‌گردد.',
      },
      {
        question: 'آیا مشخصات این سرم نهایی است؟',
        answer:
          'مشخصات، موجودی و قیمت‌های نمایش‌داده‌شده در این نسخه به‌عنوان داده نمونه طراحی پیش‌نمایش درج شده‌اند.',
      },
    ],
  },
  {
    id: 'el-velvet-lipstick',
    title: 'رژ لب جامد مخملی و مات ال بیوتی مدل Velvet Rose',
    englishModel: 'EL Velvet Rose Lipstick',
    brandName: 'EL Cosmetics',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    colorGroupLabel: 'کد و طیف رنگ',
    image: velvetLipstickImg,
    gallery: [velvetLipstickImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب میکاپ',
    bestSellerRank: 2,
    shortDescription:
      'رژ لب با پیگمنت یکنواخت، بافت نرم مخملی و جلوه نیمه‌مات بدون ایجاد خشکی روی لب.',
    fullDescription:
      'مدل نمونه Velvet Rose برای نمایش انتخاب کد رنگ و جلوه در محصولات آرایشی طراحی شده است. فرمولاسیون غنی از موم‌های گیاهی نمونه، پوشش‌دهی روان در یک حرکت و ماندگاری متعادل در طول روز را شبیه‌سازی می‌کند.',
    variants: [
      {
        id: 'lip-04-rosewood',
        label: 'کد ۰۴ رزوود مرجانی · مات مخملی',
        colorName: '۰۴ رزوود مرجانی',
        colorHex: '#b85a4e',
        optionGroupLabel: 'جلوه و وزن',
        optionValue: 'Velvet Matte · 3.8g',
        price: 560000,
        originalPrice: 650000,
        stock: 18,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-07-terracotta',
        label: 'کد ۰۷ آجری گرم · مات مخملی',
        colorName: '۰۷ آجری گرم',
        colorHex: '#9e473b',
        optionGroupLabel: 'جلوه و وزن',
        optionValue: 'Velvet Matte · 3.8g',
        price: 560000,
        originalPrice: 650000,
        stock: 9,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-11-nude',
        label: 'کد ۱۱ نود صورتی · ساتین ملایم',
        colorName: '۱۱ نود صورتی',
        colorHex: '#c87d74',
        optionGroupLabel: 'جلوه و وزن',
        optionValue: 'Soft Satin · 3.8g',
        price: 590000,
        stock: 5,
        image: velvetLipstickImg,
      },
    ],
    specs: [
      { label: 'جلوه نهایی', value: 'مخملی نیمه‌مات / ساتین نرم' },
      { label: 'کدهای رنگ نمونه', value: '۰۴ رزوود · ۰۷ آجری گرم · ۱۱ نود صورتی' },
      { label: 'وزن خالص', value: '۳.۸ گرم' },
      { label: 'بسته‌بندی', value: 'بدنه فلزی مات با درپوش مگنتی' },
    ],
    faqs: [
      {
        question: 'پیش از زدن رژ لب مات چه آماده‌سازی پیشنهاد می‌شود؟',
        answer:
          'استفاده از بالم لب سبک و لایه‌برداری ملایم پیش از میکاپ به یکدست‌تر نشستن رنگ‌های مخملی کمک می‌کند.',
      },
    ],
  },
  {
    id: 'el-sunscreen-fluid',
    title: 'فلوئید ضدآفتاب سبک و بی‌رنگ SPF50 ال بیوتی',
    englishModel: 'EL Invisible Sun Fluid SPF50',
    brandName: 'EL Derm Care',
    categoryId: 'suncare',
    categoryLabel: 'ضدآفتاب و محافظت',
    colorGroupLabel: 'رنگ و پوشش',
    image: sunscreenFluidImg,
    gallery: [sunscreenFluidImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ضدآفتاب فلوئیدی فوق‌سبک با محافظت طیف گسترده، بدون رد سفیدی و مناسب زیر میکاپ.',
    fullDescription:
      'فلوئید ضدآفتاب نمونه در دو نسخه بی‌رنگ نامرئی و رنگی بژ طبیعی طراحی شده است تا در روتین روزانه صبحگاهی بدون احساس سنگینی یا براقیت اضافه روی پوست قرار بگیرد.',
    variants: [
      {
        id: 'sun-invisible-50',
        label: 'نسخه بی‌رنگ · ۵۰ میلی‌لیتر',
        colorName: 'بی‌رنگ نامرئی',
        colorHex: '#b8dcf0',
        optionGroupLabel: 'حجم و فاکتور حفاظتی',
        optionValue: '50 ml · SPF50+ PA++++',
        price: 695000,
        originalPrice: 790000,
        stock: 22,
        image: sunscreenFluidImg,
      },
      {
        id: 'sun-tinted-50',
        label: 'نسخه رنگی بژ روشن · ۵۰ میلی‌لیتر',
        colorName: 'بژ طبیعی روشن',
        colorHex: '#dfb99f',
        optionGroupLabel: 'حجم و فاکتور حفاظتی',
        optionValue: '50 ml · Tinted Light Beige',
        price: 735000,
        stock: 8,
        image: sunscreenFluidImg,
      },
    ],
    specs: [
      { label: 'فاکتور حفاظتی نمونه', value: 'SPF50+ با پوشش UVA / UVB' },
      { label: 'بافت', value: 'فلوئید رقیق و زودجذب بدون رد سفیدی' },
      { label: 'سازگاری با میکاپ', value: 'عدم لوله‌شدن زیر کرم‌پودر و کانسیلر' },
      { label: 'حجم', value: '۵۰ میلی‌لیتر' },
    ],
    faqs: [
      {
        question: 'آیا برای پوست مختلط و مستعد چربی مناسب است؟',
        answer:
          'بله، این مدل نمونه با بافت فلوئیدی فاقد چربی سنگین برای پوست‌های نرمال تا مختلط طراحی شده است.',
      },
    ],
  },
  {
    id: 'el-barrier-cream',
    title: 'کرم ترمیم‌کننده و آبرسان سرامید ال بیوتی',
    englishModel: 'EL Ceramide Barrier Cream',
    brandName: 'EL Derm Care',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    colorGroupLabel: 'بافت کرم',
    image: barrierCreamImg,
    gallery: [barrierCreamImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'مرطوب‌کننده غنی حاوی سرامیدهای گیاهی برای تسکین پوست خشک، حساس و تقویت سد دفاعی.',
    fullDescription:
      'کرم Ceramide Barrier برای قفل کردن رطوبت در پایان روتین شب و روز طراحی شده است. بافت ابریشمی آن به‌سرعت حس زبری و التهاب سطحی پوست را آرام می‌کند.',
    variants: [
      {
        id: 'cream-rich-50',
        label: 'بافت غنی (پوست خشک) · ۵۰ میلی‌لیتر',
        colorName: 'بافت کرمی غنی',
        colorHex: '#ede9e2',
        optionGroupLabel: 'نوع بافت و وزن',
        optionValue: '50 ml · Rich Ceramide',
        price: 820000,
        originalPrice: 950000,
        stock: 11,
        image: barrierCreamImg,
      },
      {
        id: 'cream-gel-50',
        label: 'ژل-کرم سبک (پوست مختلط) · ۵۰ میلی‌لیتر',
        colorName: 'ژل‌کرم سبک',
        colorHex: '#d4effb',
        optionGroupLabel: 'نوع بافت و وزن',
        optionValue: '50 ml · Light Gel-Cream',
        price: 790000,
        stock: 15,
        image: barrierCreamImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کرم مرطوب‌کننده و ترمیم‌کننده (نمونه)' },
      { label: 'ترکیبات شاخص', value: 'کمپلکس ۳ سرامید · اسکوالان · نیاسینامید' },
      { label: 'رایحه', value: 'بدون اسانس افزوده (Fragrance-Free)' },
      { label: 'حجم', value: '۵۰ میلی‌لیتر در ظرف شیشه‌ای مات' },
    ],
    faqs: [
      {
        question: 'تفاوت نسخه غنی و ژل-کرم چیست؟',
        answer:
          'نسخه غنی برای پوست‌های خشک و هوای سرد مناسب‌تر است و ژل-کرم برای پوست‌های مختلط یا فصل گرم انتخاب سبک‌تری محسوب می‌شود.',
      },
    ],
  },
  {
    id: 'el-eyeshadow-palette',
    title: 'پالت سایه چشم ۴ رنگ ال بیوتی مدل Studio Nude',
    englishModel: 'EL Studio Nude Quad',
    brandName: 'EL Cosmetics',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    colorGroupLabel: 'هارمونی رنگ پالت',
    image: eyeshadowPaletteImg,
    gallery: [eyeshadowPaletteImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'پالت ۴ رنگ ترکیبی شامل ۳ سایه مات و ۱ شیمر شامپاینی با قابلیت فید آسان برای آرایش روزانه و مجلسی.',
    fullDescription:
      'پالت Studio Nude با ترکیب رنگ‌های کاربردی رز چوبی، موو ملایم، کارامل گرم و شیمر درخشان شامپاینی، یک انتخاب جمع‌وجور برای کیف آرایش روزمره و کار میکاپ‌آرتیست‌ها است.',
    variants: [
      {
        id: 'pal-warm-rose',
        label: 'هارمونی رز و کارامل گرم',
        colorName: 'رز و کارامل گرم',
        colorHex: '#b46a55',
        optionGroupLabel: 'جلوه و وزن پالت',
        optionValue: '3 Matte + 1 Shimmer · 8g',
        price: 940000,
        originalPrice: 1120000,
        stock: 9,
        image: eyeshadowPaletteImg,
      },
      {
        id: 'pal-cool-mauve',
        label: 'هارمونی موو و دودی ملایم',
        colorName: 'موو و دودی ملایم',
        colorHex: '#8b6d76',
        optionGroupLabel: 'جلوه و وزن پالت',
        optionValue: '3 Matte + 1 Shimmer · 8g',
        price: 940000,
        stock: 6,
        image: eyeshadowPaletteImg,
      },
    ],
    specs: [
      { label: 'تعداد رنگ', value: '۴ پن سایه چشم فشرده همراه آینه داخلی' },
      { label: 'بافت پودر', value: 'میکرونايزد نرم با ریزش حداقلی' },
      { label: 'وزن مجموع', value: '۸ گرم' },
    ],
    faqs: [
      {
        question: 'آیا پالت همراه آینه داخلی عرضه می‌شود؟',
        answer: 'بله، بدنه پالت دارای آینه تمام‌قد داخلی برای استفاده در سفر است.',
      },
    ],
  },
  {
    id: 'el-micellar-cleanser',
    title: 'میسلار واتر التیام‌بخش صورت و چشم ال بیوتی ۴۰۰ میل',
    englishModel: 'EL Calm Micellar Water',
    brandName: 'EL Derm Care',
    categoryId: 'cleansing',
    categoryLabel: 'پاک‌کننده و شست‌وشو',
    colorGroupLabel: 'نوع پوست',
    image: micellarCleanserSvg,
    gallery: [micellarCleanserSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پاک‌کننده ملایم آرایش صورت، چشم و لب بدون نیاز به سایش و مناسب پوست‌های حساس.',
    fullDescription:
      'میسلار واتر نمونه ال بیوتی آلودگی‌های روزمره، ضدآفتاب و آرایش سبک را به‌آرامی با پد پنبه‌ای پاک می‌کند و به حفظ تعادل رطوبت پوست کمک می‌نماید.',
    variants: [
      {
        id: 'mic-sensitive-400',
        label: 'پوست حساس (درپوش آبی) · ۴۰۰ میلی‌لیتر',
        colorName: 'پوست حساس و خشک',
        colorHex: '#5fa8c9',
        optionGroupLabel: 'حجم',
        optionValue: '400 ml · Gentle Formula',
        price: 420000,
        originalPrice: 495000,
        stock: 20,
        image: micellarCleanserSvg,
      },
      {
        id: 'mic-oily-400',
        label: 'پوست چرب و مختلط · ۴۰۰ میلی‌لیتر',
        colorName: 'پوست مختلط و چرب',
        colorHex: '#0f766e',
        optionGroupLabel: 'حجم',
        optionValue: '400 ml · Balancing Formula',
        price: 435000,
        stock: 13,
        image: micellarCleanserSvg,
      },
    ],
    specs: [
      { label: 'کاربرد', value: 'پاک‌کننده مرحله اول روتین (صورت و دور چشم)' },
      { label: 'حجم', value: '۴۰۰ میلی‌لیتر' },
      { label: 'ویژگی نمونه', value: 'فاقد الکل و پارابن' },
    ],
    faqs: [
      {
        question: 'آیا پس از استفاده از میسلار واتر نیاز به شست‌وشو با آب هست؟',
        answer:
          'در روتین دوشست‌وشو (Double Cleansing) توصیه می‌شود پس از میسلار واتر، پوست را با فوم یا ژل ملایم و آب ولرم بشویید.',
      },
    ],
  },
  {
    id: 'el-volume-mascara',
    title: 'ریمل حجم‌دهنده و حالت‌دهنده مژه ال بیوتی مدل Lash Lift',
    englishModel: 'EL Lash Lift Mascara',
    brandName: 'EL Cosmetics',
    categoryId: 'makeup',
    categoryLabel: 'آرایش صورت و لب',
    colorGroupLabel: 'رنگدانه',
    image: volumeMascaraSvg,
    gallery: [volumeMascaraSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ریمل مشکی عمیق با برس مویی مخروطی برای تفکیک تارهای مژه و ایجاد حجم بدون چسبندگی.',
    fullDescription:
      'ریمل نمونه Lash Lift برای تکمیل آرایش روزانه و حرفه‌ای چشم طراحی شده است؛ فرمول سبک آن بدون ریزش زیر چشم در طول روز حالت طبیعی و پرپشت به مژه‌ها می‌بخشد.',
    variants: [
      {
        id: 'masc-ultra-black',
        label: 'مشکی پررنگ · ۱۰ میلی‌لیتر',
        colorName: 'مشکی عمیق',
        colorHex: '#16181d',
        optionGroupLabel: 'جلوه و حجم',
        optionValue: 'Volume & Curl · 10 ml',
        price: 495000,
        originalPrice: 580000,
        stock: 17,
        image: volumeMascaraSvg,
      },
    ],
    specs: [
      { label: 'رنگ', value: 'مشکی عمیق (Carbon Black)' },
      { label: 'نوع برس', value: 'برس مخروطی تفکیک‌کننده مژه' },
      { label: 'حجم', value: '۱۰ میلی‌لیتر' },
    ],
    faqs: [
      {
        question: 'آیا به‌راحتی با میسلار واتر پاک می‌شود؟',
        answer: 'بله، این نسخه بدون ایجاد کشیدگی روی مژه با پاک‌کننده دوفاز یا میسلار واتر پاک می‌شود.',
      },
    ],
  },
  {
    id: 'el-vitamin-toner',
    title: 'تونر روشن‌کننده ویتامین C و عصاره پرتقال خونی ال بیوتی',
    englishModel: 'EL Glow-C Brightening Toner',
    brandName: 'EL Beauty Lab',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    colorGroupLabel: 'نسخه',
    image: vitaminTonerSvg,
    gallery: [vitaminTonerSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'تونر تنظیم‌کننده pH پوست با مشتق پایدار ویتامین C برای شادابی و یکدست‌تر شدن بافت پوست.',
    fullDescription:
      'این تونر پس از شست‌وشوی صورت پوست را برای جذب بهتر سرم‌ها آماده می‌کند و با بسته‌بندی شیشه کهربایی از ترکیبات روشن‌کننده در برابر نور محافظت می‌نماید.',
    variants: [
      {
        id: 'toner-vitc-150',
        label: 'بطری کهربایی ۱۵۰ میلی‌لیتر',
        colorName: 'ویتامین C روشن‌کننده',
        colorHex: '#d98a4e',
        optionGroupLabel: 'حجم',
        optionValue: '150 ml · Stable Vitamin C',
        price: 620000,
        stock: 12,
        image: vitaminTonerSvg,
      },
    ],
    specs: [
      { label: 'ماده موثره نمونه', value: 'مشتق پایدار ویتامین C + آلانتوئین' },
      { label: 'حجم', value: '۱۵۰ میلی‌لیتر' },
      { label: 'بسته‌بندی', value: 'بطری محافظت‌شده در برابر نور UV' },
    ],
    faqs: [
      {
        question: 'آیا در روتین صبح می‌توان از این تونر استفاده کرد؟',
        answer: 'بله، استفاده در روتین صبح در کنار ضدآفتاب مناسب کمک‌کننده به شادابی پوست است.',
      },
    ],
  },
  {
    id: 'el-amino-foam-wash',
    title: 'فوم شست‌وشوی ملایم صورت آمینواسید ال بیوتی',
    englishModel: 'EL Amino Gentle Foam',
    brandName: 'EL Derm Care',
    categoryId: 'cleansing',
    categoryLabel: 'پاک‌کننده و شست‌وشو',
    colorGroupLabel: 'فرمولاسیون',
    image: foamWashSvg,
    gallery: [foamWashSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'شوینده پمپی با کف لطیف و pH سازگار با پوست برای شست‌وشوی روزانه بدون ایجاد خشکی.',
    fullDescription:
      'فوم شست‌وشوی آمینواسید با سری پمپی، کف نرم و یکدستی تولید می‌کند که آلودگی‌ها و چربی اضافه سطح پوست را بدون آسیب به سد دفاعی پاک می‌نماید.',
    variants: [
      {
        id: 'foam-amino-150',
        label: 'پمپی ۱۵۰ میلی‌لیتر',
        colorName: 'نسخه ملایم روزانه',
        colorHex: '#7cc4e2',
        optionGroupLabel: 'حجم و نوع پمپ',
        optionValue: '150 ml · pH 5.5 Balanced',
        price: 465000,
        originalPrice: 540000,
        stock: 24,
        image: foamWashSvg,
      },
    ],
    specs: [
      { label: 'سطح pH', value: '۵.۵ متعادل و هم‌تراز با پوست' },
      { label: 'مناسب برای', value: 'شست‌وشوی صبح و شب انواع پوست' },
      { label: 'حجم', value: '۱۵۰ میلی‌لیتر' },
    ],
    faqs: [
      {
        question: 'آیا پس از شست‌وشو حس کشیدگی ایجاد می‌کند؟',
        answer: 'خیر، شوینده‌های بر پایه آمینواسید با هدف حفظ نرمی پوست پس از آبکشی طراحی می‌شوند.',
      },
    ],
  },
  {
    id: 'el-makeup-brushes',
    title: 'ست ۳ عددی براش آرایشی و بیوتی بلندر ال بیوتی',
    englishModel: 'EL Pro Artistry Brush Set',
    brandName: 'EL Studio Tools',
    categoryId: 'tools',
    categoryLabel: 'ماسک و ابزار آرایش',
    colorGroupLabel: 'رنگ دسته و بلندر',
    image: makeupBrushesSvg,
    gallery: [makeupBrushesSvg],
    hasVariants: true,
    shortDescription:
      'مجموعه براش پودر، رژگونه و اسفنج بلندر بدون لاتکس با موهای مصنوعی متراکم و فوق‌نرم.',
    fullDescription:
      'ست ابزار میکاپ ال بیوتی برای پخش یکنواخت محصولات کرمی و پودری طراحی شده است. الیاف مصنوعی باکیفیت و اسفنج نرم آن برای استفاده شخصی و کیف کار میکاپ‌آرتیست‌ها ایده‌آل است.',
    variants: [
      {
        id: 'brush-ice-coral',
        label: 'دسته آبی پاستلی و ذغالی · ست ۳ عددی',
        colorName: 'آبی پاستلی و رزوود',
        colorHex: '#0c6e94',
        optionGroupLabel: 'اقلام بسته',
        optionValue: '2 Brushes + 1 Blender Sponge',
        price: 710000,
        originalPrice: 840000,
        stock: 10,
        image: makeupBrushesSvg,
      },
      {
        id: 'brush-charcoal',
        label: 'ست کلاسیک ذغالی',
        colorName: 'ذغالی مات',
        colorHex: '#22252c',
        optionGroupLabel: 'اقلام بسته',
        optionValue: '2 Brushes + 1 Blender Sponge',
        price: 710000,
        stock: 6,
        image: makeupBrushesSvg,
      },
    ],
    specs: [
      { label: 'جنس الیاف', value: 'تاکلون مصنوعی نرم (Cruelty-Free)' },
      { label: 'اقلام مجموعه', value: 'براش پودر · براش رژگونه · اسفنج بلندر' },
      { label: 'نگهداری', value: 'قابل شست‌وشو با شوینده ملایم براش' },
    ],
    faqs: [
      {
        question: 'اسفنج بلندر را به‌صورت خشک استفاده کنیم یا مرطوب؟',
        answer:
          'برای پخش طبیعی کرم‌پودر و کانسیلر، اسفنج را زیر آب مرطوب کرده و آب اضافی آن را با حوله تمیز بگیرید.',
      },
    ],
  },
  {
    id: 'el-hydrogel-mask',
    title: 'ماسک ورقه‌ای هیدروژلی آبرسان فوری B5 ال بیوتی',
    englishModel: 'EL Hydrogel B5 Sheet Mask',
    brandName: 'EL Beauty Lab',
    categoryId: 'tools',
    categoryLabel: 'ماسک و ابزار آرایش',
    colorGroupLabel: 'نوع عصاره',
    image: sheetMaskSvg,
    gallery: [sheetMaskSvg],
    hasVariants: false,
    shortDescription:
      'ماسک ورقه‌ای سرشار از اسانس هیالورونیک اسید و پانتنول برای خنک‌کنندگی و طراوت فوری پوست.',
    fullDescription:
      'ماسک هیدروژلی ال بیوتی با چسبندگی کامل روی خطوط صورت، رطوبت را در ۱۵ تا ۲۰ دقیقه به پوست منتقل می‌کند و پیش از میکاپ یا در روتین ریکاوری شبانه کاربرد دارد.',
    variants: [
      {
        id: 'mask-b5-single',
        label: 'تک‌عدد ۲۵ میلی‌لیتر',
        colorName: 'هیدروژل آبرسان B5',
        colorHex: '#84cce8',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: '1 Sheet · 25 ml Essence',
        price: 145000,
        stock: 35,
        image: sheetMaskSvg,
      },
    ],
    specs: [
      { label: 'زمان نگهداری روی پوست', value: '۱۵ تا ۲۰ دقیقه' },
      { label: 'حجم اسانس داخل ساشه', value: '۲۵ میلی‌لیتر' },
      { label: 'نتیجه مورد انتظار نمونه', value: 'آبرسانی سریع و آماده‌سازی پوست پیش از آرایش' },
    ],
    faqs: [
      {
        question: 'آیا پس از برداشتن ماسک باید صورت را شست؟',
        answer: 'خیر، اسانس باقی‌مانده را به آرامی با نوک انگشت روی پوست ماساژ دهید تا جذب شود.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
