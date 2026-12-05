import type { CategoryId } from './categories';

import heroSkincareImg from '../assets/images/hero_skincare_collection_1796491091077.jpg';
import hyaluronicSerumImg from '../assets/images/product_hyaluronic_serum_1796491090759.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796491090647.jpg';
import sunscreenFluidImg from '../assets/images/product_sunscreen_fluid_1796491090984.jpg';
import barrierCreamImg from '../assets/images/product_barrier_cream_1796491091434.jpg';
import eyeshadowPaletteImg from '../assets/images/product_eyeshadow_palette_1796491094281.jpg';
import micellarCleanserSvg from '../assets/images/product_micellar_cleanser.svg';
import makeupBrushesSvg from '../assets/images/product_makeup_brushes.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-skincare-routine',
    eyebrow: 'کلکسیون منتخب مراقبت پوست ال بیوتی شاپ',
    title: 'زیبایی طبیعی، با مراقبت آگاهانه',
    subtitle: 'سرم‌های آبرسان هیالورونیک، کرم‌های ترمیم‌کننده و لوازم آرایشی با بافت سبک و انتخاب شفاف',
    ctaLabel: 'مشاهده سرم آبرسان',
    targetProductId: 'el-hyaluronic-serum',
    image: heroSkincareImg,
    gradientBg: 'from-[#161f25] via-[#2f3c44] to-[#166e8c]',
  },
  {
    id: 'slide-velvet-makeup',
    eyebrow: 'آرایش صورت و لب با رنگ‌های مدرن',
    title: 'رژ لب‌های مخملی و پالت‌های نود',
    subtitle: 'رنگ‌های کاربردی رزوود، مرجانی و کارامل مناسب استفاده روزانه و میکاپ حرفه‌ای',
    ctaLabel: 'بررسی رژ لب Velvet Rose',
    targetProductId: 'el-velvet-lipstick',
    image: velvetLipstickImg,
    gradientBg: 'from-[#161f25] via-[#2f3c44] to-[#633630]',
  },
  {
    id: 'slide-sun-protection',
    eyebrow: 'گام پایانی روتین صبحگاهی',
    title: 'محافظت سبک روزانه با SPF50',
    subtitle: 'فلوئیدهای زودجذب بدون رد سفیدی، کاملاً هماهنگ با کرم‌پودر و پوست‌های حساس',
    ctaLabel: 'مشاهده دسته ضدآفتاب',
    targetCategory: 'suncare',
    image: sunscreenFluidImg,
    gradientBg: 'from-[#161f25] via-[#213844] to-[#166e8c]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-skincare',
    tag: 'روتین روز و شب',
    title: 'سرم و کرم مراقبت پوست',
    subtitle: 'آبرسانی و تقویت سد دفاعی',
    categoryId: 'skincare',
    image: hyaluronicSerumImg,
    surfaceGradient: 'from-[#161f25] via-[#2f3c44] to-[#166e8c]',
  },
  {
    id: 'quad-makeup',
    tag: 'رنگ و درخشش',
    title: 'رژ لب و پالت سایه',
    subtitle: 'بافت مخملی و پیگمنت یکنواخت',
    categoryId: 'makeup',
    image: eyeshadowPaletteImg,
    surfaceGradient: 'from-[#1c1b1d] via-[#373032] to-[#7d443c]',
  },
  {
    id: 'quad-cleansing',
    tag: 'شروع روتین سالم',
    title: 'میسلار واتر و فوم شست‌وشو',
    subtitle: 'پاکسازی ملایم بدون خشکی',
    categoryId: 'cleansing',
    image: micellarCleanserSvg,
    surfaceGradient: 'from-[#161f25] via-[#243942] to-[#0f766e]',
  },
  {
    id: 'quad-tools',
    tag: 'ابزار و ریکاوری',
    title: 'براش میکاپ و ماسک ورقه‌ای',
    subtitle: 'تکمیل تجربه آرایش و مراقبت',
    categoryId: 'tools',
    image: makeupBrushesSvg,
    surfaceGradient: 'from-[#161f25] via-[#2f3c44] to-[#37484f]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-laroche', name: 'La Roche-Posay', subtitle: 'مراقبت تخصصی پوست حساس' },
  { id: 'b-cerave', name: 'CeraVe', subtitle: 'ترمیم‌کننده‌های حاوی سرامید' },
  { id: 'b-ordinary', name: 'The Ordinary', subtitle: 'فرمولاسیون‌های هدفمند فعال' },
  { id: 'b-charlotte', name: 'Charlotte Tilbury', subtitle: 'میکاپ درخشان و کلاسیک' },
  { id: 'b-bioderma', name: 'Bioderma', subtitle: 'میسلار واتر و پاک‌کننده‌ها' },
  { id: 'b-mac', name: 'MAC Cosmetics', subtitle: 'رنگ‌های حرفه‌ای میکاپ' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-laneige', name: 'Laneige', subtitle: 'آبرسانی و مراقبت لب و خواب' },
  { id: 'b-clinique', name: 'Clinique', subtitle: 'مراقبت و آرایش بدون اسانس' },
  { id: 'b-nars', name: 'NARS', subtitle: 'رژگونه و محصولات پوشش‌دهنده' },
  { id: 'b-rare', name: 'Rare Beauty', subtitle: 'آرایش سبک و طبیعی روزمره' },
  { id: 'b-eucerin', name: 'Eucerin', subtitle: 'ضدآفتاب و مراقبت درماتولوژیک' },
  { id: 'b-estee', name: 'Estée Lauder', subtitle: 'سرم‌های شب و کرم‌پودر' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-skincare',
    title: 'روتین آبرسانی و ترمیم پوست',
    subtitle: 'سرم‌های هیالورونیک، کرم سرامید و تونر ویتامین C',
    categoryId: 'skincare',
    image: barrierCreamImg,
  },
  {
    id: 'spot-makeup',
    title: 'مجموعه آرایش صورت، چشم و لب',
    subtitle: 'رژ لب‌های مخملی، پالت نود و ریمل تفکیک‌کننده',
    categoryId: 'makeup',
    image: velvetLipstickImg,
  },
];
