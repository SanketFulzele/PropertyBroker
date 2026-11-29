import { useCallback, useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import "../styles/lightbox.css";

export interface LightboxPhoto {
  src: string;
  thumb: string;
  alt: string;
  caption: string;
}

export default function PhotoLightbox({
  photos,
  startIndex,
  onClose,
}: {
  photos: LightboxPhoto[];
  startIndex: number;
  onClose: () => void;
}) {
  const count = photos.length;
  const [index, setIndex] = useState(startIndex);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef({ x: 0, y: 0 });
  const moved = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback((i: number) => setIndex(Math.max(0, Math.min(count - 1, i))), [count]);

  // keyboard, scroll lock, focus handling
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") setIndex((i) => Math.min(count - 1, i + 1));
      else if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [count, onClose]);

  // keep the active thumbnail visible
  useEffect(() => {
    const el = thumbsRef.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);

  const onPointerDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
    moved.current = false;
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > 6) moved.current = true;
    const atEdge = (index === 0 && dx > 0) || (index === count - 1 && dx < 0);
    setDragX(atEdge ? dx * 0.25 : dx);
  };
  const onPointerEnd = () => {
    if (!dragging) return;
    const width = stageRef.current?.clientWidth ?? 360;
    if (dragX < -Math.min(70, width * 0.18)) go(index + 1);
    else if (dragX > Math.min(70, width * 0.18)) go(index - 1);
    setDragX(0);
    setDragging(false);
  };

  const current = photos[index];

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Site photos">
      <div className="lb-top">
        <span className="lb-count" aria-live="polite">{index + 1} / {count}</span>
        <button ref={closeRef} type="button" className="lb-close" onClick={onClose} aria-label="Close photos">
          <X size={24} />
        </button>
      </div>

      <div
        ref={stageRef}
        className="lb-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={onPointerEnd}
      >
        <div
          className="lb-track"
          style={{
            transform: `translate3d(calc(${-index * 100}% + ${dragX}px), 0, 0)`,
            transition: dragging ? "none" : "transform .35s cubic-bezier(.25,.46,.45,.94)",
          }}
        >
          {photos.map((p, i) => (
            <div
              key={p.src}
              className="lb-slide"
              onClick={(e) => { if (e.target === e.currentTarget && !moved.current) onClose(); }}
            >
              {Math.abs(i - index) <= 1 && <img src={p.src} alt={p.alt} draggable={false} />}
            </div>
          ))}
        </div>

        {index > 0 && (
          <button type="button" className="lb-nav lb-nav--prev" onClick={() => go(index - 1)} aria-label="Previous photo">
            <ChevronLeft size={28} />
          </button>
        )}
        {index < count - 1 && (
          <button type="button" className="lb-nav lb-nav--next" onClick={() => go(index + 1)} aria-label="Next photo">
            <ChevronRight size={28} />
          </button>
        )}
      </div>

      <p className="lb-caption">{current.caption}</p>

      <div className="lb-thumbs" ref={thumbsRef}>
        {photos.map((p, i) => (
          <button
            key={p.thumb}
            type="button"
            className={`lb-thumb${i === index ? " is-active" : ""}`}
            onClick={() => go(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
          >
            <img src={p.thumb} alt="" loading="lazy" draggable={false} />
          </button>
        ))}
      </div>
    </div>
  );
}
