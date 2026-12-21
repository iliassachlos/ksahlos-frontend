import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// If the browser supports scroll restoration, set it to manual to prevent automatic scrolling on navigation
if ("scrollRestoration" in globalThis.history) {
  globalThis.history.scrollRestoration = "manual";
}

const MAX_WAIT_MS = 5000;
const PIN_DURATION_MS = 3000;
const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown", "mousedown"] as const;

const scrollToTop = () => {
  globalThis.scrollTo({ top: 0, left: 0, behavior: "instant" });
};

/**
  * Scrolls to the section with the given ID, waiting for it to exist if necessary
 */
const scrollToSection = (id: string) => {
  const startedAt = performance.now();
  let frame = 0;
  let pinTimeout: ReturnType<typeof setTimeout> | undefined;
  let observer: ResizeObserver | undefined;

  const cleanup = () => {
    cancelAnimationFrame(frame);
    clearTimeout(pinTimeout);
    observer?.disconnect();
    USER_SCROLL_EVENTS.forEach((event) =>
      globalThis.removeEventListener(event, cleanup),
    );
  };

  const findAndScroll = () => {
    const element = document.getElementById(id);

    if (!element) {
      if (performance.now() - startedAt < MAX_WAIT_MS) {
        frame = requestAnimationFrame(findAndScroll);
      }
      return;
    }

    const scroll = () =>
      element.scrollIntoView({ behavior: "instant", block: "start" });

    scroll();
    observer = new ResizeObserver(scroll);
    observer.observe(document.body);
    pinTimeout = setTimeout(cleanup, PIN_DURATION_MS);
    USER_SCROLL_EVENTS.forEach((event) =>
      globalThis.addEventListener(event, cleanup, { passive: true }),
    );
  };

  scrollToTop();
  findAndScroll();

  return cleanup;
};

/**
 * Scrolls to the top of the page on navigation, or to a section if a hash is present in the URL
 */
export const useScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const id = decodeURIComponent(hash.slice(1));

    if (!id) {
      scrollToTop();
      return;
    }

    return scrollToSection(id);
  }, [pathname]);
};
