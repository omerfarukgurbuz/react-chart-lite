import { describe, it, expect } from 'vitest';
import { calculateNiceScale, getGridLines, getBarGeometry, normalizeScale } from '@/utils/scale';

describe('scale utils', () => {
  it('calculateNiceScale returns nice max and defaults', () => {
    const s = calculateNiceScale([3, 17]);
    expect(s.min).toBe(0);
    expect(s.max).toBe(20);
    expect(s.intervals).toBe(5);
    expect(typeof s.formatter).toBe('function');
  });

  it('calculateNiceScale handles empty inputs', () => {
    const s = calculateNiceScale([]);
    expect(s.min).toBe(0);
    expect(s.max).toBe(100);
  });

  it('keeps a positive scale span for flat data at a non-zero baseline', () => {
    const s = calculateNiceScale([10, 10], undefined, { minBase: 10 });
    expect(s.min).toBe(10);
    expect(s.max).toBe(110);
    const lines = getGridLines(s);
    expect(lines[0].position).toBe(0);
    expect(lines.at(-1)?.position).toBe(100);
  });

  it('keeps a positive scale span for values below a negative baseline', () => {
    const s = calculateNiceScale([-110, -120], undefined, { minBase: -100 });
    expect(s.min).toBeLessThanOrEqual(-120);
    expect(s.max).toBe(-100);
  });

  it('calculateNiceScale handles large datasets without exceeding the argument limit', () => {
    const values = Array<number>(250_000).fill(3);
    values[125_000] = 17;

    const s = calculateNiceScale(values);

    expect(s.min).toBe(0);
    expect(s.max).toBe(20);
    expect(s.intervals).toBe(5);
  });

  it('calculateNiceScale respects provided scale', () => {
    const provided = { min: 10, max: 50, intervals: 4, formatter: (v: number) => `${v}` };
    const s = calculateNiceScale([1, 2, 3], provided);
    expect(s).toEqual(provided);
  });

  it('getGridLines returns intervals+1 lines with positions 0..100', () => {
    const s = { min: 0, max: 100, intervals: 5, formatter: (v: number) => `${v}` };
    const lines = getGridLines(s);
    expect(lines).toHaveLength(6);
    expect(lines[0].position).toBe(0);
    expect(lines.at(-1)?.position).toBe(100);
  });
  it('handles signed values and invalid scale parameters', () => {
    const scale = calculateNiceScale([-50, 50]);
    expect(scale).toMatchObject({ min: -50, max: 50 });
    expect(getBarGeometry(-25, scale)).toEqual({ offset: 25, length: 25 });
    expect(getBarGeometry(0, scale)).toEqual({ offset: 50, length: 0 });
    expect(getBarGeometry(25, scale)).toEqual({ offset: 50, length: 25 });
    expect(normalizeScale({ min: 0, max: 0, intervals: 0 })).toMatchObject({ min: 0, max: 1, intervals: 1 });
    expect(getGridLines({ min: 0, max: 100, intervals: 100000 })).toHaveLength(101);
  });
});

