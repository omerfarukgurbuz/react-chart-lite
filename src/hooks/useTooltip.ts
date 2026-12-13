import React from 'react';
import type { TooltipApi, TooltipState } from './useTooltip.types';

const hidden: TooltipState = { visible: false, x: 0, y: 0, content: '' };

function createTooltipStore() {
  let state = hidden;
  const listeners = new Set<() => void>();
  const update = (next: TooltipState) => {
    if (state.visible === next.visible && state.x === next.x && state.y === next.y && state.content === next.content) return;
    state = next;
    listeners.forEach(listener => listener());
  };
  return {
    getSnapshot: () => state,
    getServerSnapshot: () => hidden,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    update,
    hide: () => update(hidden),
  };
}

export function useTooltip({ enabled }: { enabled: boolean }): TooltipApi {
  const [store] = React.useState(createTooltipStore);
  const frame = React.useRef<number | null>(null);
  const pending = React.useRef<TooltipState | null>(null);
  const cancel = React.useCallback(() => {
    if (frame.current !== null && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame.current);
    frame.current = null;
    pending.current = null;
  }, []);
  const hide = React.useCallback(() => {
    cancel();
    store.hide();
  }, [cancel, store]);
  React.useEffect(() => {
    if (!enabled) hide();
    return cancel;
  }, [enabled, hide, cancel]);

  const showAtEvent = React.useCallback((evt: React.MouseEvent, content: string, bodyEl?: HTMLDivElement | null) => {
    if (!enabled || !bodyEl) return;
    const rect = bodyEl.getBoundingClientRect();
    const next = {
      visible: true,
      x: Math.max(0, Math.min(evt.clientX - rect.left + 12, rect.width - 8)),
      y: Math.max(0, Math.min(evt.clientY - rect.top + 12, rect.height - 8)),
      content,
    };
    if (!store.getSnapshot().visible || store.getSnapshot().content !== content || typeof requestAnimationFrame !== 'function') {
      cancel();
      store.update(next);
      return;
    }
    pending.current = next;
    if (frame.current === null) frame.current = requestAnimationFrame(() => {
      frame.current = null;
      if (pending.current) store.update(pending.current);
      pending.current = null;
    });
  }, [enabled, store, cancel]);

  const showAtElement = React.useCallback((el: Element, content: string, bodyEl?: HTMLDivElement | null) => {
    if (!enabled || !bodyEl) return;
    cancel();
    const bodyRect = bodyEl.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    store.update({
      visible: true,
      x: Math.max(0, Math.min(elRect.left - bodyRect.left + elRect.width / 2, bodyRect.width - 8)),
      y: Math.max(0, Math.min(elRect.top - bodyRect.top + elRect.height / 2, bodyRect.height - 8)),
      content,
    });
  }, [enabled, store, cancel]);

  return React.useMemo(() => ({
    getSnapshot: store.getSnapshot, getServerSnapshot: store.getServerSnapshot,
    subscribe: store.subscribe, showAtEvent, showAtElement, hide,
  }), [store, showAtEvent, showAtElement, hide]);
}
