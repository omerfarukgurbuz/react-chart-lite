// @vitest-environment jsdom
import React, { act } from 'react';
import { describe, it, expect } from 'vitest';
import { createRoot } from 'react-dom/client';
import { useTooltip } from '@/hooks/useTooltip';
import { ChartTooltip } from '@/components/ui/shared/chart/parts/ChartTooltip';

type TooltipApi = ReturnType<typeof useTooltip>;

function Harness({ onUpdate }: { onUpdate: (api: TooltipApi, el: HTMLDivElement) => void }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const tooltip = useTooltip({ enabled: true });
  React.useEffect(() => {
    if (ref.current) onUpdate(tooltip, ref.current);
  }, [tooltip, onUpdate]);
  return <div ref={ref}><ChartTooltip tooltip={tooltip} /></div>;
}

describe('useTooltip hook', () => {
  it('shows at a clamped position and hides correctly', async () => {
    const env = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };
    const previous = env.IS_REACT_ACT_ENVIRONMENT;
    env.IS_REACT_ACT_ENVIRONMENT = true;
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    let renderCount = 0;
    let current: { api: TooltipApi; el: HTMLDivElement } | undefined;

    try {
      await act(async () => {
        root.render(<Harness onUpdate={(api, el) => { renderCount++; current = { api, el }; }} />);
      });
      if (!current) throw new Error('Harness did not mount');
      const el = current.el;
      el.getBoundingClientRect = () => ({
        x: 0, y: 0, left: 0, top: 0, right: 200, bottom: 100,
        width: 200, height: 100, toJSON: () => ({}),
      } as DOMRect);
      await act(async () => {
        current!.api.showAtEvent({ clientX: 190, clientY: 95 } as React.MouseEvent, 'Hello', el);
      });
      expect(renderCount).toBe(1);
      expect(container.querySelector('[role=status]')?.textContent).toBe('Hello');
      expect(current.api.getSnapshot()).toEqual({ visible: true, content: 'Hello', x: 192, y: 92 });
      await act(async () => { current!.api.hide(); });
      expect(current.api.getSnapshot().visible).toBe(false);
      expect(container.querySelector('[role=status]')).toBeNull();
      expect(renderCount).toBe(1);
    } finally {
      try {
        await act(async () => { root.unmount(); });
      } finally {
        container.remove();
        env.IS_REACT_ACT_ENVIRONMENT = previous;
      }
    }
  });
});
