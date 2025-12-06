import { sort } from '../src/sorter';

describe('sort', () => {
  test.each([
    { width: 10, height: 10, length: 10, mass: 5, expected: 'STANDARD', description: 'normal package' },
    { width: 149, height: 10, length: 10, mass: 5, expected: 'STANDARD', description: 'at edge of bulky threshold' },
    { width: 150, height: 10, length: 10, mass: 5, expected: 'SPECIAL', description: 'bulky width' },
    { width: 100, height: 100, length: 100, mass: 5, expected: 'SPECIAL', description: 'bulky volume' },
    { width: 10, height: 10, length: 10, mass: 20, expected: 'SPECIAL', description: 'heavy package' },
    { width: 150, height: 10, length: 10, mass: 20, expected: 'REJECTED', description: 'bulky and heavy' },
  ])('$description: sort($width, $height, $length, $mass) = $expected', ({ width, height, length, mass, expected }) => {
    expect(sort(width, height, length, mass)).toBe(expected);
  });
});

