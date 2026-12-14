"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const currentTargetRef = useRef<Element | null>(null);

  useEffect(() => {
    // 1. Check if we have a fine pointer (skip initialization if coarse)
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    if (coarsePointerQuery.matches) return;

    const finePointerQuery = window.matchMedia("(pointer: fine)");

    const updateNativeCursorVisibility = () => {
      if (finePointerQuery.matches) {
        document.documentElement.classList.add("custom-cursor-active");
      } else {
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };

    // Initial check
    updateNativeCursorVisibility();

    // Debounced resize listener
    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateNativeCursorVisibility, 150);
    };
    window.addEventListener("resize", handleResize);

    // Initial position off-screen
    if (rootRef.current) {
      rootRef.current.style.transform = `translate3d(-100px, -100px, 0)`;
    }

    // 2. Mouse Move
    const handleMove = (e: MouseEvent) => {
      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    document.addEventListener("mousemove", handleMove, { passive: true });

    // 3. Mouse Over & Out for data-cursor elements
    const activate = () => {
      if (textRef.current && dotRef.current && rootRef.current) {
        rootRef.current.classList.add("is-active");
        dotRef.current.classList.add("is-active");
        textRef.current.style.opacity = "1";
      }
    };

    const deactivate = () => {
      currentTargetRef.current = null;
      if (textRef.current && dotRef.current && rootRef.current) {
        rootRef.current.classList.remove("is-active");
        dotRef.current.classList.remove("is-active");
        textRef.current.style.opacity = "0";
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as Element).closest("[data-cursor]");

      if (target) {
        if (target !== currentTargetRef.current) {
          currentTargetRef.current = target;
          const cursorText = target.getAttribute("data-cursor") || "";
          if (textRef.current) {
            textRef.current.textContent = cursorText;
          }
          activate();
        }
      } else if (currentTargetRef.current) {
        // Moved to an element that isn't inside any [data-cursor]
        deactivate();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      // Only deactivate when the pointer leaves the document entirely
      if (!e.relatedTarget && currentTargetRef.current) {
        deactivate();
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor-root">
      <div ref={dotRef} className="cursor-dot">
        <span ref={textRef} className="cursor-text" />
      </div>
    </div>
  );
}
