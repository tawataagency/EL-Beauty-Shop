export type CategoryId =
  | 'all'
  | 'skincare'
  | 'makeup'
  | 'cleansing'
  | 'suncare'
  | 'tools';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام محصولات آرایشی، بهداشتی و مراقبت از پوست در فروشگاه نمونه ال بیوتی شاپ',
  },
  {
    id: 'skincare',
    title: 'مراقبت از پوست',
    shortTitle: 'مراقبت پوست',
    description: 'سرم‌های آبرسان، کرم‌های ترمیم‌کننده و تونرهای تقویت سد دفاعی پوست',
  },
  {
    id: 'makeup',
    title: 'آرایش صورت و لب',
    shortTitle: 'آرایشی',
    description: 'رژ لب‌های مخملی، پالت‌های سایه و ریمل‌های مناسب میکاپ روزانه و حرفه‌ای',
  },
  {
    id: 'cleansing',
    title: 'پاک‌کننده و شست‌وشو',
    shortTitle: 'شست‌وشو',
    description: 'فوم‌های شست‌وشوی ملایم و میسلار واترهای پاک‌کننده آرایش',
  },
  {
    id: 'suncare',
    title: 'ضدآفتاب و محافظت',
    shortTitle: 'ضدآفتاب',
    description: 'فلوئیدهای سبک ضدآفتاب با بافت نامرئی و مناسب استفاده زیر آرایش',
  },
  {
    id: 'tools',
    title: 'ماسک و ابزار آرایش',
    shortTitle: 'ابزار و ماسک',
    description: 'ماسک‌های ورقه‌ای هیدروژلی و ست براش و بلندر میکاپ',
  },
];
