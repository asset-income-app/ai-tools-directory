export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://asset-income-app.github.io'
).replace(/\/+$/, '');

export const SITE_NAME = 'AI Tools Directory';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '';

export const GITHUB_REPO = 'https://github.com/asset-income-app/ai-tools-directory';

export const CONTACT_EMAIL = '931249697@qq.com';

export function absUrl(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}

export function withBase(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}
