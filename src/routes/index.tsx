import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Linkedin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import OptionWheel from "@/components/reactbits/OptionWheel";
import { SECTIONS } from "@/components/Sections";
import { editions } from "@/config/links";
import { useIsMobile } from "@/hooks/use-mobile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Angelina Editions — an independent editorial project" },
      {
        name: "description",
        content:
          "Angelina Editions: an independent editorial project. Fashion, design & why we care.",
      },
    ],
  }),
  component: Index,
});

const LABELS = SECTIONS.map((s) => s.label);

function Index() {
  const [index, setIndex] = useState(0);
  const isMobile = useIsMobile();
  const contentRef = useRef<HTMLElement>(null);
  const { Component } = SECTIONS[index] ?? SECTIONS[0]!;

  // Each section starts at its top, on desktop (own scroll area) and mobile (page scroll).
  useEffect(() => {
    const el = contentRef.current;
    if (el && el.scrollHeight > el.clientHeight) el.scrollTo({ top: 0 });
    else window.scrollTo({ top: 0 });
  }, [index]);

  return (
    <div className="paper min-h-screen text-[#0a0a0a] lg:grid lg:h-screen lg:grid-cols-[minmax(320px,30%)_1fr] lg:overflow-hidden">
      <aside className="sticky top-0 z-10 flex h-[30vh] flex-col border-b border-black/10 paper lg:h-screen lg:border-b-0 lg:border-r">
        <p className="px-6 pt-5 text-2xl font-extrabold leading-[0.85] tracking-[-0.04em] lg:px-10 lg:pt-8 lg:text-3xl">
          angelina
          <br />
          editions
        </p>
        <nav aria-label="Sections" className="min-h-0 flex-1">
          <OptionWheel
            items={LABELS}
            defaultSelected={0}
            onChange={(i: number) => setIndex(i)}
            textColor="#8f8a83"
            activeColor="#0a0a0a"
            side="left"
            fontSize={isMobile ? 1.35 : 1.9}
            spacing={1.5}
            curve={1}
            tilt={7}
            blur={1.5}
            fade={0.2}
            smoothing={200}
            inset={isMobile ? 24 : 40}
            loop={false}
            draggable
          />
        </nav>
        <p className="hidden px-10 pb-8 text-xs uppercase tracking-[0.2em] text-black/45 lg:block">
          Scroll, drag or use ↑ ↓
        </p>
      </aside>

      <nav
        aria-label="Social links"
        className="fixed right-4 top-4 z-30 flex gap-1 rounded-full bg-[#e7e3dd]/90 p-1 shadow-sm backdrop-blur lg:right-6 lg:top-6"
      >
        <a
          href={editions.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Angelina Editions on Instagram"
          className="rounded-full p-2 hover:bg-black hover:text-[#e7e3dd] focus-visible:outline-2 focus-visible:outline-black"
        >
          <Instagram className="size-5" aria-hidden />
        </a>
        <a
          href={editions.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Angelina Editions on LinkedIn"
          className="rounded-full p-2 hover:bg-black hover:text-[#e7e3dd] focus-visible:outline-2 focus-visible:outline-black"
        >
          <Linkedin className="size-5" aria-hidden />
        </a>
      </nav>

      <main ref={contentRef} className="relative lg:h-screen lg:overflow-y-auto">
        <div key={index} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
          <Component />
        </div>
      </main>
    </div>
  );
}
