export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  logoBg: string;
  logoSoft: string;
  logoBorder: string;
  logoInk: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  shortMark: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  featuredProductId: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE_URL = import.meta.env.BASE_URL ?? '/';

export const BRAND: BrandConfig = {
  id: 'el_beauty_shop',
  persianName: 'ال بیوتی شاپ',
  latinName: 'EL BEAUTY SHOP',
  shortMark: 'EL',
  domainTitle: 'آرایشی، بهداشتی و مراقبت از پوست',
  slogan: 'زیبایی طبیعی، با مراقبت آگاهانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی ال بیوتی شاپ برای نمایش محصولات آرایشی، بهداشتی و روتین مراقبت از پوست؛ مناسب بانوان، علاقه‌مندان به زیبایی و میکاپ‌آرتیست‌ها با تجربه انتخاب شفاف تنوع و رنگ.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط خرید نمونه هستند.',
  logoUrl: `${BASE_URL}assets/aistudio/467335706_2043574929500950_5576035620168106064_n_854601c7.jpg`,
  featuredProductId: 'el-hyaluronic-serum',
  palette: {
    primary: '#166e8c',
    primaryHover: '#0f546c',
    primarySoft: '#d1f3fc',
    secondary: '#0f766e',
    logoBg: '#d1f3fc',
    logoSoft: '#e8f7fd',
    logoBorder: '#a3bcc4',
    logoInk: '#04080b',
    background: '#f4fbfe',
    surface: '#ffffff',
    surfaceAlt: '#e8f7fd',
    text: '#04080b',
    muted: '#54656b',
    border: '#cbe5f0',
    dark: '#161f25',
    darkElevated: '#2f3c44',
  },
  searchKeywords: [
    'سرم هیالورونیک اسید',
    'رژ لب مخملی',
    'ضدآفتاب SPF50',
    'کرم ترمیم‌کننده',
    'پالت سایه چشم',
    'میسلار واتر',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-logo', palette.logoBg);
  root.style.setProperty('--brand-logo-soft', palette.logoSoft);
  root.style.setProperty('--brand-logo-border', palette.logoBorder);
  root.style.setProperty('--brand-logo-ink', palette.logoInk);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
