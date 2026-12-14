import { useEffect, useRef } from "react";

/**
 * Click-and-drag horizontal scrolling for desktop pointers.
 * Touch devices keep their native, momentum-based swipe.
 */
export function useDragScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let active = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;

    const onPointerDown = (event) => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      active = true;
      moved = false;
      startX = event.clientX;
      startScroll = el.scrollLeft;
      el.classList.add("cursor-grabbing");
    };

    const onPointerMove = (event) => {
      if (!active) return;
      const delta = event.clientX - startX;
      if (Math.abs(delta) > 4) moved = true;
      if (!moved) return;
      // In RTL containers scrollLeft runs negative, so the drag direction flips.
      const sign = getComputedStyle(el).direction === "rtl" ? 1 : -1;
      el.scrollLeft = startScroll + sign * delta;
    };

    const onPointerUp = () => {
      active = false;
      el.classList.remove("cursor-grabbing");
    };

    // Swallow the click that ends a drag so cards don't navigate.
    const onClick = (event) => {
      if (!moved) return;
      event.preventDefault();
      event.stopPropagation();
      moved = false;
    };

    const onDragStart = (event) => event.preventDefault();

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", onDragStart);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", onDragStart);
    };
  }, [ref]);
}
