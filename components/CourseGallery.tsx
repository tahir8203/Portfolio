"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Sideways course row that the visitor moves directly: swipe on touch screens, drag with the mouse,
 * the arrow buttons, the keyboard arrows, or a sideways trackpad swipe / Shift + wheel.
 * The normal vertical wheel keeps scrolling the page. Works with or without the motion layer.
 */
export default function CourseGallery({ children }: { children: React.ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const target = useRef<number | null>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft >= max - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    // Arrow presses count from the card the row is already heading to; once it gets there, or the
    // visitor swipes, drags or wheels it themselves, they count from where it actually is.
    const settle = () => {
      if (target.current !== null && Math.abs(el.scrollLeft - target.current) < 2) target.current = null;
    };
    const release = () => (target.current = null);
    el.addEventListener("scroll", settle, { passive: true });
    el.addEventListener("touchstart", release, { passive: true });
    el.addEventListener("wheel", release, { passive: true });
    window.addEventListener("resize", update);

    // Sideways wheel gestures belong to the row: keep the page's smooth-scroll layer from taking them.
    const onWheel = (e: WheelEvent) => {
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation();
    };
    el.addEventListener("wheel", onWheel);

    // Mouse drag. Touch keeps the browser's own swipe.
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = false;
      target.current = null;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) {
        moved = true;
        el.classList.add("is-dragging");
      }
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (moved) {
        // Let the row settle onto the nearest card once snapping is back on.
        const left = el.scrollLeft;
        el.classList.remove("is-dragging");
        el.scrollLeft = left;
      }
    };
    // A drag must not also open the course link it started on.
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", (e) => e.preventDefault());

    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("scroll", settle);
      el.removeEventListener("touchstart", release);
      el.removeEventListener("wheel", release);
      window.removeEventListener("resize", update);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    // Step card by card from the card a press is already heading to, so quick repeated presses add up.
    const cards = [...el.querySelectorAll<HTMLElement>(".hs-card")];
    if (!cards.length) return;
    const first = cards[0].offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    const from = target.current ?? el.scrollLeft;
    let i = cards.findIndex((c) => c.offsetLeft - first >= from - 4);
    if (i < 0) i = cards.length - 1;
    const next = Math.min(cards.length - 1, Math.max(0, i + dir));
    const left = Math.min(max, cards[next].offsetLeft - first);
    target.current = left;
    el.scrollTo({ left, behavior: "smooth" });
  };

  const btn =
    "glass grid h-11 w-11 place-items-center rounded-full transition hover:text-cyan disabled:pointer-events-none disabled:opacity-35";

  return (
    <div className="hs-gallery">
      <div
        ref={scroller}
        data-reveal
        className="hscroll"
        tabIndex={0}
        aria-label="Course portals — scroll sideways to see all courses"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") (e.preventDefault(), go(1));
          if (e.key === "ArrowLeft") (e.preventDefault(), go(-1));
        }}
      >
        <div className="hs-track">{children}</div>
      </div>
      <div className="hs-controls">
        <button type="button" className={btn} onClick={() => go(-1)} disabled={atStart} aria-label="Previous courses">
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className={btn} onClick={() => go(1)} disabled={atEnd} aria-label="Next courses">
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        <span className="relative h-px w-28 overflow-hidden bg-fg/15" aria-hidden="true">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-[0.04] bg-gradient-to-r from-cyan to-violet" />
        </span>
        <span className="hidden text-xs tracking-[0.25em] text-muted uppercase sm:inline">Drag or swipe</span>
      </div>
    </div>
  );
}
