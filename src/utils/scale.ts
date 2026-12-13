export type ChartScale = {
  min: number;
  max: number;
  intervals: number;
  formatter?: (value: number) => string;
};

export function normalizeScale(scale: ChartScale): ChartScale {
  const min = Number.isFinite(scale.min) ? scale.min : 0;
  const max = Number.isFinite(scale.max) && scale.max > min ? scale.max : min + Math.max(1, Math.abs(min) * 0.01);
  const intervals = Number.isFinite(scale.intervals) ? Math.max(1, Math.min(100, Math.floor(scale.intervals))) : 5;
  if (!Number.isFinite(max - min) || max <= min) return { ...scale, min: 0, max: 100, intervals };
  return { ...scale, min, max, intervals };
}

export function calculateNiceScale(values: number[], provided?: ChartScale, options?: { minBase?: number; intervals?: number }): ChartScale {
  if (provided) return normalizeScale(provided);
  const base = Number.isFinite(options?.minBase) ? options!.minBase! : 0;
  let min = base, max = base;
  for (const value of values) {
    if (Number.isFinite(value)) { min = Math.min(min, value); max = Math.max(max, value); }
  }
  if (min === max) max = min + Math.max(100, Math.abs(min) * 0.01);
  else {
    const magnitude = Math.pow(10, Math.floor(Math.log10(Math.max(Math.abs(min), Math.abs(max)))));
    if (magnitude > 0 && Number.isFinite(magnitude)) {
      if (min < base) min = Math.floor(min / magnitude) * magnitude;
      if (max > base) max = Math.ceil(max / magnitude) * magnitude;
    }
  }
  return normalizeScale({ min, max, intervals: options?.intervals ?? 5, formatter: String });
}

export function valuePercentage(value: number, scale: ChartScale): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, (Math.max(scale.min, Math.min(scale.max, value)) - scale.min) / (scale.max - scale.min) * 100));
}

export function getBarGeometry(value: number, scale: ChartScale) {
  const baseline = valuePercentage(0, scale);
  const endpoint = Number.isFinite(value) ? valuePercentage(value, scale) : baseline;
  return { offset: Math.min(baseline, endpoint), length: Math.abs(endpoint - baseline) };
}

export function getGridLines(scale: ChartScale): Array<{ value: number; position: number }> {
  const { min, max, intervals } = normalizeScale(scale);
  return Array.from({ length: intervals + 1 }, (_, i) => ({
    value: i === intervals ? max : min + (max - min) * (i / intervals),
    position: i / intervals * 100,
  }));
}
