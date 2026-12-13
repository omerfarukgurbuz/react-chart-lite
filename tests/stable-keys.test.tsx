// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it } from 'vitest';
import { HorizontalBarChart, VerticalBarChart, PieChart } from '@/index';
import { identityKey, stableKeys } from '@/utils/stableKeys';

describe('stable chart data identities', () => {
  it('disambiguates duplicate fallbacks and namespaces explicit IDs', () => {
    const keys = stableKeys([{ id: 'x' }, {}, {}], item => identityKey(item.id, 'x'));
    expect(new Set(keys).size).toBe(3);
  });

  it('preserves bar and slice DOM nodes when data is reordered', async () => {
    const env = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };
    const previous = env.IS_REACT_ACT_ENVIRONMENT;
    env.IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    const legends = [{ id: 'a', label: 'A', color: '#123456' }, { id: 'b', label: 'B', color: '#654321' }];
    const data = [
      { id: 'first', category: 'First', bars: [{ id: 'a', legendId: 'a', value: 20 }] },
      { id: 'second', category: 'Second', bars: [{ id: 'b', legendId: 'b', value: 80 }] },
    ];
    try {
      for (const Chart of [HorizontalBarChart, VerticalBarChart] as const) {
        await act(async () => root.render(<Chart data={data} legends={legends} animated={false} />));
        const before = Array.from(host.querySelectorAll('button[data-tooltip]'));
        expect(before).toHaveLength(2);
        await act(async () => root.render(<Chart data={[...data].reverse()} legends={legends} animated={false} />));
        const after = Array.from(host.querySelectorAll('button[data-tooltip]'));
        expect(after[0]).toBe(before[1]);
        expect(after[1]).toBe(before[0]);
      }
      const slices = [{ id: 'first', legendId: 'a', value: 20 }, { id: 'second', legendId: 'b', value: 80 }];
      await act(async () => root.render(<PieChart data={slices} legends={legends} />));
      const before = Array.from(host.querySelectorAll('svg path[tabindex="0"]'));
      expect(before).toHaveLength(2);
      await act(async () => root.render(<PieChart data={[...slices].reverse()} legends={legends} />));
      const after = Array.from(host.querySelectorAll('svg path[tabindex="0"]'));
      expect(after[0]).toBe(before[1]);
      expect(after[1]).toBe(before[0]);
    } finally {
      await act(async () => root.unmount());
      host.remove();
      env.IS_REACT_ACT_ENVIRONMENT = previous;
    }
  });
});
