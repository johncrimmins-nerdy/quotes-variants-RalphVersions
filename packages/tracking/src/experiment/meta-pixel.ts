const META_VIEW_CONTENT_KEY = 'meta_view_content_fired';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: {
      (...args: unknown[]): void;
      loaded?: boolean;
    };
  }
}

export interface MetaUserData {
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
}

/**
 * Hashes a string using SHA-256 (Meta requires lowercase hex output)
 */
async function sha256Hash(value: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Normalizes and hashes user data fields according to Meta requirements:
 * - email: lowercase, trimmed, then SHA-256 hashed
 * - firstName (fn): lowercase, trimmed, then SHA-256 hashed
 * - lastName (ln): lowercase, trimmed, then SHA-256 hashed
 * - phone (ph): digits only, then SHA-256 hashed
 */
export async function hashMetaUserData(userData: MetaUserData): Promise<Record<string, string>> {
  const hashed: Record<string, string> = {};

  if (userData.email) {
    const normalized = userData.email.trim().toLowerCase();
    hashed.em = await sha256Hash(normalized);
  }

  if (userData.firstName) {
    const normalized = userData.firstName.trim().toLowerCase();
    hashed.fn = await sha256Hash(normalized);
  }

  if (userData.lastName) {
    const normalized = userData.lastName.trim().toLowerCase();
    hashed.ln = await sha256Hash(normalized);
  }

  if (userData.phone) {
    const normalized = userData.phone.replace(/\D/g, '');
    if (normalized) {
      hashed.ph = await sha256Hash(normalized);
    }
  }

  return hashed;
}

function generateMetaEventId(): string {
  const timestamp = Math.floor(Date.now() / 1000)
    .toString(16)
    .padStart(8, '0');
  const random = Array.from({ length: 5 }, () =>
    Math.floor(Math.random() * 256)
      .toString(16)
      .padStart(2, '0')
  ).join('');
  const counter = Math.floor(Math.random() * 16777216)
    .toString(16)
    .padStart(6, '0');
  return timestamp + random + counter;
}

// Standard Meta Pixel events that should use fbq('track', ...)
// Custom events should use fbq('trackCustom', ...)
const STANDARD_META_EVENTS = [
  'AddPaymentInfo',
  'AddToCart',
  'AddToWishlist',
  'CompleteRegistration',
  'Contact',
  'CustomizeProduct',
  'Donate',
  'FindLocation',
  'InitiateCheckout',
  'Lead',
  'PageView',
  'Purchase',
  'Schedule',
  'Search',
  'StartTrial',
  'SubmitApplication',
  'Subscribe',
  'ViewContent',
];

interface TrackMetaViewContentOptions {
  additionalData?: Record<string, unknown>;
  userData?: MetaUserData;
}

export async function trackMetaQuoteViewed(
  options: TrackMetaViewContentOptions = {}
): Promise<string | null> {
  const { additionalData = {}, userData } = options;

  if (typeof window === 'undefined') return null;

  // Check if already fired this session to prevent duplicates
  try {
    const existingEventId = sessionStorage.getItem(META_VIEW_CONTENT_KEY);
    if (existingEventId) {
      return existingEventId;
    }
  } catch (e) {
    // sessionStorage unavailable, proceed without dedup
  }

  const eventName = 'QuoteViewed';
  const isStandardEvent = STANDARD_META_EVENTS.includes(eventName);
  const fbqMethod = isStandardEvent ? 'track' : 'trackCustom';

  const eventId = generateMetaEventId();

  // Hash user data if provided
  const hashedUserData = userData ? await hashMetaUserData(userData) : {};

  const eventData = {
    content_type: 'quote',
    ...additionalData,
  };

  const hasDirectPixel = typeof window.fbq === 'function' && window.fbq?.loaded;

  if (hasDirectPixel) {
    try {
      window.fbq?.(fbqMethod, eventName, eventData, { eventID: eventId, ...hashedUserData });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(`[Meta Pixel] Error tracking ${eventName}:`, error);
    }
  } else {
    console.warn(`[Meta Pixel] Pixel not available, skipping event: ${eventName}`);
  }

  // Store flag to prevent duplicate fires
  try {
    sessionStorage.setItem(META_VIEW_CONTENT_KEY, eventId);
  } catch (e) {
    // Ignore storage errors
  }

  return eventId;
}
