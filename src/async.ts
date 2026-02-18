function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Simulates a slow network call with a configurable delay.
 */
export async function fetchWithDelay(url: string, delayMs: number): Promise<{ url: string; status: number }> {
  await delay(delayMs);
  return { url, status: 200 };
}

/**
 * Processes a queue of items sequentially with a delay between each.
 */
export async function processQueue(items: string[]): Promise<string[]> {
  const results: string[] = [];
  for (const item of items) {
    await delay(500);
    results.push(`processed:${item}`);
  }
  return results;
}

/**
 * Simulates an unreliable external service that fails ~50% of the time.
 * This models real-world flakiness from network timeouts, rate limits, etc.
 */
export async function unreliableService(): Promise<{ success: boolean; data: string }> {
  await delay(100);

  if (Math.random() < 0.5) {
    throw new Error('Service temporarily unavailable');
  }

  return { success: true, data: 'response-payload' };
}
