interface RateLimitEntry {
  timestamps: number[];
}

interface DuplicateEntry {
  expiresAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const duplicateStore = new Map<string, DuplicateEntry>();

const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 3 * 60 * 1000; // 3 minutes

function pruneOldEntries(now: number): void {
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      const fresh = entry.timestamps.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, { timestamps: fresh });
      }
    }
  }
  if (duplicateStore.size > 500) {
    for (const [key, entry] of duplicateStore.entries()) {
      if (entry.expiresAt <= now) {
        duplicateStore.delete(key);
      }
    }
  }
}

export function checkAndRecordRateLimit(
  clientKey: string,
  now = Date.now(),
): { allowed: boolean; retryAfterSeconds: number } {
  pruneOldEntries(now);
  const existing = rateLimitStore.get(clientKey);
  const validTimestamps = (existing?.timestamps ?? []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS,
  );

  if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = validTimestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  validTimestamps.push(now);
  rateLimitStore.set(clientKey, { timestamps: validTimestamps });
  return { allowed: true, retryAfterSeconds: 0 };
}

export function checkAndRecordDuplicateFingerprint(
  fingerprint: string,
  now = Date.now(),
): { isDuplicate: boolean } {
  pruneOldEntries(now);
  const existing = duplicateStore.get(fingerprint);
  if (existing && existing.expiresAt > now) {
    return { isDuplicate: true };
  }
  duplicateStore.set(fingerprint, { expiresAt: now + DUPLICATE_WINDOW_MS });
  return { isDuplicate: false };
}

export function clearRateLimitStoresForTesting(): void {
  rateLimitStore.clear();
  duplicateStore.clear();
}
