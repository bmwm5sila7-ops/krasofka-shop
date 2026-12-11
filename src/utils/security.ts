/**
 * Strips potentially dangerous HTML/script characters and normalizes whitespace.
 */
export function sanitizeInput(value: string, maxLength = 300): string {
  return value
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Formats integer UZS amounts cleanly with tabular readability.
 */
export function formatPrice(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safeAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;
}

/**
 * Calculates integer discount percentage between oldPrice and current price.
 */
export function getDiscountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/**
 * Validates Uzbekistan phone numbers (+998XXXXXXXXX or 9-12 digits).
 */
export function isValidUzPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d+]/g, '');
  return /^(\+998|998)?\d{9}$/.test(digits);
}

/**
 * Validates email format safely without catastrophic regex backtracking.
 */
export function isValidEmail(email: string): boolean {
  const clean = email.trim();
  if (clean.length < 5 || clean.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

/**
 * Safe localStorage reader with fallback and runtime guard.
 */
export function safeReadStorage<T>(
  key: string,
  fallback: T,
  validator?: (parsed: unknown) => parsed is T
): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (validator && !validator(parsed)) {
      return fallback;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

/**
 * Safe localStorage writer ignoring quota or private-mode exceptions gracefully.
 */
export function safeWriteStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
