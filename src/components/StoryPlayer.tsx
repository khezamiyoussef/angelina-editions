import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

export type Story = { src: string; title: string; subtitle?: string };

type Props = {
  items: Story[];
  /** Milliseconds each story stays on screen. */
  duration?: number;
  label?: string;
};

const HOLD_MS = 220;

/** Instagram-style tap-through stories: segmented progress, tap sides to step, hold to pause. */
export function StoryPlayer({ items, duration = 5000, label = "angelina editions" }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const downAt = useRef(0);
  const count = items.length;

  const go = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  // Pause while the tab is hidden so stories don't race ahead unseen.
  useEffect(() => {
    const onVis = () => setHeld(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    downAt.current = performance.now();
    setHeld(true);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!downAt.current) return;
    const tap = performance.now() - downAt.current < HOLD_MS;
    downAt.current = 0;
    setHeld(false);
    if (!tap) return;
    const r = e.currentTarget.getBoundingClientRect();
    go(e.clientX - r.left < r.width / 3 ? -1 : 1);
  };

  const running = !paused && !held;
  const item = items[index];

  return (
    <div
      role="region"
      aria-roledescription="stories"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        else if (e.key === "ArrowRight") go(1);
        else if (e.key === " ") {
          e.preventDefault();
          setPaused((p) => !p);
        } else return;
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        downAt.current = 0;
        setHeld(false);
      }}
      onPointerLeave={() => {
        downAt.current = 0;
        setHeld(false);
      }}
      className="relative mx-auto aspect-[4/5] w-full max-w-[400px] touch-manipulation select-none overflow-hidden rounded-[28px] bg-black shadow-[0_30px_60px_-25px_rgba(0,0,0,.55)] outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 focus-visible:ring-offset-[#e7e3dd]"
    >
      {items.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.subtitle ? `${s.title} — ${s.subtitle}` : s.title}
          aria-hidden={i !== index}
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
            i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
          }`}
        />
      ))}

      {/* top scrim, segmented progress and header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />
      <div className="absolute inset-x-3 top-3 flex gap-1" aria-hidden>
        {items.map((s, i) => (
          <span key={s.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
            <span
              key={i === index ? `on-${index}` : "off"}
              className="block h-full origin-left rounded-full bg-white"
              style={
                i === index
                  ? {
                      animation: `story-fill ${duration}ms linear forwards`,
                      animationPlayState: running ? "running" : "paused",
                    }
                  : { transform: `scaleX(${i < index ? 1 : 0})` }
              }
              onAnimationEnd={i === index ? () => go(1) : undefined}
            />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-3 top-6 flex items-center gap-2 text-white">
        <span className="grid size-8 place-items-center rounded-full bg-white/25 text-[11px] font-bold backdrop-blur">
          AE
        </span>
        <span className="text-sm font-bold">{label}</span>
        <span className="text-sm text-white/65">
          {index + 1}/{count}
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play stories" : "Pause stories"}
          className="ml-auto grid size-8 place-items-center rounded-full bg-white/20 backdrop-blur hover:bg-white/35"
        >
          {paused ? (
            <Play className="size-3.5" aria-hidden />
          ) : (
            <Pause className="size-3.5" aria-hidden />
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous story"
        className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-md hover:scale-105"
      >
        <ChevronLeft className="size-4" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next story"
        className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-md hover:scale-105"
      >
        <ChevronRight className="size-4" aria-hidden />
      </button>

      <p className="sr-only" aria-live="polite">
        {item ? `Story ${index + 1} of ${count}: ${item.title}` : ""}
      </p>
    </div>
  );
}
