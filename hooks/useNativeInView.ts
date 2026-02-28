import { useEffect, useRef, useState } from "react";

/**
 * Shared native IntersectionObserver hook.
 * Replaces framer-motion's useInView to eliminate React context subscriptions
 * and heavy abstraction overhead.
 *
 * @param rootMargin - IntersectionObserver rootMargin (default: "0px 0px -100px 0px")
 * @returns { ref, isInView }
 */
export function useNativeInView(rootMargin = "0px 0px -100px 0px") {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isInView };
}
