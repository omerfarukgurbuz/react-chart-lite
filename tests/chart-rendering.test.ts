import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { HorizontalBarChart, VerticalBarChart, PieChart, RadarChart } from '@/index';
import { calculateNiceScale } from '@/utils/scale';

const legends = [
  { id: 'bar', label: 'Bar', color: '#123456' },
  { id: 'line', label: 'Line', color: '#654321' },
];
const data = [{ category: 'Jan', bars: [{ value: 10, legendId: 'bar' }] }];

describe('chart rendering regressions', () => {
  it('includes only visible line values belonging to rendered categories in the automatic scale', () => {
    const props = { data, legends, lineSeries: [{ legendId: 'line', values: [90, 9999] }] };
    const visible = renderToStaticMarkup(createElement(VerticalBarChart, { ...props, showLine: true }));
    const hidden = renderToStaticMarkup(createElement(VerticalBarChart, { ...props, showLine: false }));
    expect(visible).toContain('>90</span>');
    expect(visible).not.toContain('>9999</span>');
    expect(hidden).not.toContain('>90</span>');
    expect(hidden).not.toContain('>Line</span>');
  });

  it('preserves an explicitly supplied scale', () => {
    const markup = renderToStaticMarkup(createElement(VerticalBarChart, {
      data, legends, showLine: true, lineSeries: [{ legendId: 'line', values: [90] }],
      scale: { min: 0, max: 20, intervals: 2, formatter: String },
    }));
    expect(markup).toContain('>20</span>');
    expect(markup).not.toContain('>90</span>');
  });

  it('preserves small positive pie slices and omits invalid slices', () => {
    const markup = renderToStaticMarkup(createElement(PieChart, {
      data: [
        { value: 0, legendId: 'bar' },
        { value: -5, legendId: 'bar' },
        { value: NaN, legendId: 'bar' },
        { value: Infinity, legendId: 'bar' },
        { value: 1, legendId: 'bar' },
        { value: 99, legendId: 'line' },
      ], legends, padAngle: 5, showLegend: false,
    }));
    expect(markup.match(/<path\b/g)).toHaveLength(2);
    expect(markup.match(/<text\b/g)).toHaveLength(2);
    expect(markup).toContain('aria-label="Line: 99.0%"');
    expect(markup).not.toContain('NaN');
  });

  it('omits invisible donut focus targets and invokes the formatter only for visible slices', () => {
    const labelFormatter = vi.fn((fraction: number, _value: number, label: string) =>
      `${label}: ${Math.round(fraction * 100)}%`
    );
    const markup = renderToStaticMarkup(createElement(PieChart, {
      data: [
        { value: 0, legendId: 'bar' },
        { value: -5, legendId: 'bar' },
        { value: 1, legendId: 'bar' },
        { value: 99, legendId: 'line' },
      ], legends, padAngle: 5, innerRadiusRatio: 0.6, showLegend: false, labelFormatter,
    }));
    expect(markup.match(/<path\b/g)).toHaveLength(2);
    expect(markup.match(/<text\b/g)).toHaveLength(2);
    expect(markup.match(/tabindex="0"/gi)).toHaveLength(2);
    expect(labelFormatter).toHaveBeenCalledTimes(2);
    expect(labelFormatter).toHaveBeenCalledWith(0.99, 99, 'Line');
  });

  it('does not generate pie paths for all-zero input', () => {
    const markup = renderToStaticMarkup(createElement(PieChart, {
      data: [{ value: 0, legendId: 'bar' }], legends,
    }));
    expect(markup.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0]).not.toMatch(/<path\b|<text\b|tabindex="0"/i);
  });

  it('keeps zero as the upper bound for negative baseline data', () => {
    expect(calculateNiceScale([0], undefined, { minBase: -10 }).max).toBe(0);
  });

  it('ignores non-finite data when calculating a scale', () => {
    expect(calculateNiceScale([NaN, Infinity, 17]).max).toBe(20);
  });

  it('renders finite radar geometry for non-finite data', () => {
    const markup = renderToStaticMarkup(createElement(RadarChart, {
      axes: ['A', 'B', 'C'], legends,
      series: [{ legendId: 'bar', values: [NaN, Infinity, 17] }],
    }));
    expect(markup).not.toMatch(/(?:d|cx|cy)="[^"]*(?:NaN|Infinity)/);
    expect(markup).toContain('>20</text>');
  });

  it('sets inline geometry for unstyled bars with default animation enabled', () => {
    const props = { data, legends, unstyled: true, scale: { min: 0, max: 20, intervals: 2 } };
    const horizontal = renderToStaticMarkup(createElement(HorizontalBarChart, props));
    const vertical = renderToStaticMarkup(createElement(VerticalBarChart, props));
    expect(horizontal.match(/<button[^>]+>/)?.[0]).toContain('width:50%');
    expect(vertical.match(/<button[^>]+>/)?.[0]).toContain('height:50%');
  });
  it('renders signed bars from the zero baseline', () => {
    const props = { data: [{ category: 'A', bars: [-25, 0, 25].map(value => ({ value, legendId: 'bar' })) }], legends, animated: false, scale: { min: -50, max: 50, intervals: 4 } };
    const horizontal = renderToStaticMarkup(createElement(HorizontalBarChart, props));
    const vertical = renderToStaticMarkup(createElement(VerticalBarChart, props));
    expect(horizontal).toContain('margin-left:25%');
    expect(horizontal).toContain('width:0%');
    expect(vertical).toContain('bottom:25%');
    expect(vertical).toContain('height:0%');
  });
  it('does not invent zero-valued radar points for missing data', () => {
    const markup = renderToStaticMarkup(createElement(RadarChart, {
      axes: ['A', 'B', 'C'], legends, showGrid: false, showAxes: false,
      series: [{ legendId: 'bar', values: [5, NaN] }],
    }));
    expect(markup.match(/<circle\b/g)).toHaveLength(1);
    expect(markup).not.toMatch(/<path\b/);
  });
  it('caps staggered animation delay for large datasets', () => {
    const props = { data: Array.from({ length: 100 }, (_, i) => ({ category: String(i), bars: [{ value: 10, legendId: 'bar' }] })), legends };
    for (const Component of [HorizontalBarChart, VerticalBarChart] as const) {
      const markup = renderToStaticMarkup(createElement(Component as typeof VerticalBarChart, props));
      const delays = Array.from(markup.matchAll(/animation-delay:(\d+)ms/g), match => Number(match[1]));
      expect(delays).toHaveLength(100);
      expect(Math.max(...delays)).toBe(300);
    }
  });
  it('omits shared default CSS classes for unstyled charts', () => {
    for (const Component of [HorizontalBarChart, VerticalBarChart] as const) {
      const markup = renderToStaticMarkup(createElement(Component as typeof VerticalBarChart, { data, legends, unstyled: true, title: 'Title', showCategoryGrid: true }));
      expect(markup).not.toMatch(/class="[^"]+"/);
      expect(markup).toContain('tabindex="0"');
    }
  });
});
