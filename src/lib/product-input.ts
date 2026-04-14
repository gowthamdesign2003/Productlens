import type { ProductInputMeta } from '@/lib/types';

const URL_PROTOCOL_PATTERN = /^https?:\/\//i;
const STOP_WORDS = new Set([
  'products',
  'product',
  'shop',
  'store',
  'buy',
  'item',
  'items',
  'collections',
  'catalog',
  'dp',
  'gp',
  'p',
  'c',
]);

function titleCase(value: string) {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function cleanToken(value: string) {
  return value
    .replace(/[-_]+/g, ' ')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isLikelyProductToken(value: string) {
  if (!value) return false;
  if (STOP_WORDS.has(value.toLowerCase())) return false;
  return /[a-zA-Z]/.test(value);
}

function normalizeFromUrl(rawInput: string): ProductInputMeta {
  const url = new URL(rawInput);
  const hostname = url.hostname.replace(/^www\./i, '');
  const hostParts = hostname.split('.').filter(Boolean);
  const brand = hostParts.length >= 2 ? hostParts[hostParts.length - 2] : hostParts[0];

  const productTokens = url.pathname
    .split('/')
    .map((segment) => cleanToken(decodeURIComponent(segment)))
    .filter(Boolean)
    .flatMap((segment) => segment.split(' '))
    .filter(isLikelyProductToken);

  const finalTokens = productTokens.slice(-4);
  const normalizedProduct = titleCase(finalTokens.join(' ') || cleanToken(brand) || hostname);
  const searchQuery = [normalizedProduct, cleanToken(brand)]
    .filter(Boolean)
    .filter((value, index, array) => array.indexOf(value) === index)
    .join(' ');

  return {
    rawInput,
    normalizedProduct,
    searchQuery,
    sourceType: 'url',
    sourceUrl: url.toString(),
  };
}

export function normalizeProductInput(rawInput: string): ProductInputMeta {
  const input = rawInput.trim();

  if (URL_PROTOCOL_PATTERN.test(input)) {
    try {
      return normalizeFromUrl(input);
    } catch {
      return {
        rawInput: input,
        normalizedProduct: input,
        searchQuery: input,
        sourceType: 'name',
      };
    }
  }

  return {
    rawInput: input,
    normalizedProduct: input,
    searchQuery: input,
    sourceType: 'name',
  };
}
