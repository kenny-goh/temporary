import { capitalize, reverse, truncate } from '../src/string';

describe('String Utilities', () => {
  test('capitalize uppercases the first character', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('world')).toBe('World');
    expect(capitalize('')).toBe('');
  });

  test('reverse returns the string in reverse order', () => {
    expect(reverse('abc')).toBe('cba');
    expect(reverse('hello')).toBe('olleh');
    expect(reverse('')).toBe('');
  });

  test('truncate shortens string and appends ellipsis', () => {
    expect(truncate('hello world', 5)).toBe('hello...');
    expect(truncate('hi', 10)).toBe('hi');
    expect(truncate('abcdef', 3)).toBe('abc...');
  });
});
