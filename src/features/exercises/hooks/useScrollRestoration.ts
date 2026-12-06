import { useCallback, useLayoutEffect, useRef } from "react";

interface UseScrollRestorationOptions {
  key: string;
  enabled?: boolean;
  containerId?: string;
}

const STORAGE_PREFIX = "scroll-position:";

export const useScrollRestoration = ({
  key,
  enabled = true,
  containerId,
}: UseScrollRestorationOptions) => {
  const storageKey = `${STORAGE_PREFIX}${key}`;

  const restoredKey = useRef<string | null>(null);

  // Resolve the active scroll container.
  const getContainer = useCallback(() => {
    return containerId ? document.getElementById(containerId) : null;
  }, [containerId]);

  // Save the current scroll position.
  const saveScrollPosition = useCallback(() => {
    const container = getContainer();

    const position = container ? container.scrollTop : window.scrollY;

    try {
      sessionStorage.setItem(storageKey, String(position));
    } catch {
      // Storage may be unavailable.
    }
  }, [getContainer, storageKey]);

  // Restore the position after page content becomes available.
  useLayoutEffect(() => {
    if (!enabled || restoredKey.current === storageKey) {
      return;
    }

    let position = 0;

    try {
      position = Number(sessionStorage.getItem(storageKey) ?? 0);
    } catch {
      return;
    }

    if (!Number.isFinite(position) || position < 0) {
      position = 0;
    }

    const frame = requestAnimationFrame(() => {
      const container = getContainer();

      if (container) {
        container.scrollTop = position;
      } else {
        window.scrollTo({
          top: position,
          behavior: "instant",
        });
      }

      restoredKey.current = storageKey;
    });

    return () => cancelAnimationFrame(frame);
  }, [enabled, storageKey, getContainer]);

  // Remove the saved position when necessary.
  const clearScrollPosition = useCallback(() => {
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      // Storage may be unavailable.
    }
  }, [storageKey]);

  return {
    saveScrollPosition,
    clearScrollPosition,
  };
};
