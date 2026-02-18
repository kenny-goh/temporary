import { fetchWithDelay, processQueue, unreliableService } from '../src/async';

describe('Async Utilities', () => {
  // SLOW: deliberate 2s delay to simulate slow network call
  test('fetchWithDelay returns response after delay', async () => {
    const result = await fetchWithDelay('https://api.example.com/data', 2000);
    expect(result.url).toBe('https://api.example.com/data');
    expect(result.status).toBe(200);
  }, 10000);

  // SLOW: processes 5 items with 500ms delay each = ~2.5s total
  test('processQueue processes all items in order', async () => {
    const items = ['a', 'b', 'c', 'd', 'e'];
    const results = await processQueue(items);
    expect(results).toHaveLength(5);
    expect(results[0]).toBe('processed:a');
    expect(results[4]).toBe('processed:e');
  }, 10000);

  // FLAKY: unreliableService() throws ~50% of the time
  test('unreliableService returns a successful response', async () => {
    const result = await unreliableService();
    expect(result.success).toBe(true);
    expect(result.data).toBe('response-payload');
  });
});
