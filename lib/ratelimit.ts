import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

// Create a new ratelimiter, that allows 5 requests per 15 minutes
export const ratelimit = new Ratelimit({
  redis: redis,
  limiter: Ratelimit.slidingWindow(5, "15 m"),
  analytics: true,
});

export async function checkRateLimit(ip: string): Promise<{ success: boolean }> {
  try {
    const { success } = await ratelimit.limit(ip);
    return { success };
  } catch (error) {
    console.error("[ratelimit] Redis error:", error);
    // Fail open or fail closed depending on preference. 
    // Usually fail closed to stop abuse if Redis goes down, or fail open to avoid breaking legitimate traffic.
    // Given the context of bot spam, failing closed might be safer, but failing open is standard for UX.
    // We will fail closed (return false) to be aggressive against spam.
    return { success: false };
  }
}
