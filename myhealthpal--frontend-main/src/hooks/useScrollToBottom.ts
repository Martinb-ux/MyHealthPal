"use client";

import { useEffect, useRef } from "react";

/**
 * Returns a ref to attach to a container element.
 * Automatically scrolls to the bottom whenever `deps` change —
 * useful for chat windows that should follow new messages.
 */
export function useScrollToBottom<T extends HTMLElement>(deps: unknown[]) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
