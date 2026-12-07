import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import PieChart from '@/components/ui/PieChart/PieChart';
import type { PieChartProps } from '@/components/ui/PieChart/PieChart.types';

const legends = [
  { id: 'zero', label: 'Zero', color: '#aaa' },
  { id: 'negative', label: 'Negative', color: '#bbb' },
  { id: 'small', label: 'Small', color: '#ccc' },
  { id: 'large', label: 'Large', color: '#123456' },
];

const renderChart = (data: PieChartProps['data'], props: Partial<PieChartProps> = {}) =>
  renderToStaticMarkup(createElement(PieChart, { data, legends, showLegend: false, ...props }));

describe('PieChart visible slices', () => {
  it.each([0, 0.6])('omits zero and negative slices for inner radius ratio %s', (innerRadiusRatio) => {
    const markup = renderChart([
      { value: 0, legendId: 'zero' },
      { value: -5, legendId: 'negative' },
      { value: 10, legendId: 'large' },
    ], { innerRadiusRatio });

    expect(markup.match(/<path\b/g)).toHaveLength(1);
    expect(markup.match(/<text\b/g)).toHaveLength(1);
    expect(markup.match(/tabindex="0"/gi)).toHaveLength(1);
    expect(markup).toContain('aria-label="Large: 100.0%"');
    expect(markup).not.toContain('aria-label="Zero:');
    expect(markup).not.toContain('aria-label="Negative:');
  });

  it('omits slices consumed by padding without changing the remaining percentage', () => {
    const labelFormatter = vi.fn((fraction: number, _value: number, label: string) =>
      `${label}: ${Math.round(fraction * 100)}%`
    );
    const markup = renderChart([
      { value: 1, legendId: 'small' },
      { value: 99, legendId: 'large' },
    ], { padAngle: 5, labelFormatter });

    expect(markup.match(/<path\b/g)).toHaveLength(1);
    expect(markup.match(/<text\b/g)).toHaveLength(1);
    expect(markup).toContain('aria-label="Large: 99.0%"');
    expect(labelFormatter).toHaveBeenCalledTimes(1);
    expect(labelFormatter).toHaveBeenCalledWith(0.99, 99, 'Large');
  });

  it('renders no slice labels or focus targets for an all-zero dataset', () => {
    const markup = renderChart([
      { value: 0, legendId: 'zero' },
      { value: 0, legendId: 'large' },
    ]);

    expect(markup).not.toMatch(/<path\b/);
    expect(markup).not.toMatch(/<text\b/);
    expect(markup).not.toMatch(/tabindex="0"/i);
  });
});
