import type { ReactNode } from "react";
import FlexCarousel from "@/components/reactbits/FlexCarousel";
import { StoryPlayer, type Story } from "@/components/StoryPlayer";
import { angelina, editions } from "@/config/links";

import monogram from "@/assets/ae/cover-monogram.jpg";
import coverPhoto from "@/assets/ae/cover-photo.jpg";
import books from "@/assets/ae/universe-books.jpg";
import portrait from "@/assets/ae/behind-portrait.jpg";
import magazines from "@/assets/ae/world-magazines.png";
import approach1 from "@/assets/ae/approach-1.jpg";
import approach2 from "@/assets/ae/approach-2.jpg";
import approach3 from "@/assets/ae/approach-3.jpg";
import approach4 from "@/assets/ae/approach-4.jpg";
import approach5 from "@/assets/ae/approach-5.jpg";
import approach6 from "@/assets/ae/approach-6.jpg";
import interview1 from "@/assets/ae/interview-1.jpg";
import interview2 from "@/assets/ae/interview-2.jpg";
import interview3 from "@/assets/ae/interview-3.jpg";
import interview4 from "@/assets/ae/interview-4.jpg";
import article1 from "@/assets/ae/article-1.jpg";
import article2 from "@/assets/ae/article-2.jpg";
import article3 from "@/assets/ae/article-3.jpg";
import article4 from "@/assets/ae/article-4.jpg";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Kicker({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="text-xl font-extrabold uppercase tracking-[-0.02em] sm:text-2xl">
      {n} — {children}
    </p>
  );
}

function Headline({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-6 text-[clamp(2.6rem,6.2vw,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.045em]">
      {children}
    </h2>
  );
}

const body = "text-lg leading-snug tracking-[-0.01em] sm:text-xl";

function Cover() {
  return (
    <div className="grid lg:min-h-screen lg:grid-cols-2">
      <img src={monogram} alt="Angelina Editions monogram" className="h-full w-full object-cover" />
      <div className="relative flex items-center justify-center bg-black p-8 sm:p-14">
        <div className="relative">
          <img
            src={coverPhoto}
            alt="Angelina Loizeau on a staircase in a black dress"
            className="max-h-[80vh] w-auto"
          />
          <h1 className="sr-only">
            angelina editions — an independent editorial project. fashion - design &amp; why we care
          </h1>
        </div>
      </div>
    </div>
  );
}

function Universe() {
  return (
    <div className="flex flex-col">
      <div className="grid gap-10 px-6 pt-14 sm:px-14 xl:grid-cols-[1.15fr_1fr] xl:items-end">
        <div>
          <Kicker n="02">Our universe</Kicker>
          <Headline>
            Fashion is
            <br />
            never just
            <br />
            about clothes.
          </Headline>
        </div>
        <div className={`${body} space-y-6 pb-2`}>
          <p>
            Angelina Editions is an independent editorial space exploring fashion, design and the
            culture surrounding them.
          </p>
          <p>
            From personal style to brand strategy, from creative voices to everyday behaviours, we
            look at what shapes our tastes and why it matters.
          </p>
        </div>
      </div>
      <img
        src={books}
        alt="A shelf of fashion books: Chanel, Dior, Prada, Gucci, Louis Vuitton"
        className="mt-12 w-full"
      />
    </div>
  );
}

function Behind() {
  return (
    <div className="grid gap-12 px-6 py-14 sm:px-14 xl:grid-cols-[1.2fr_1fr] xl:items-center">
      <div>
        <Kicker n="03">Behind the editions</Kicker>
        <Headline>
          A curious mind.
          <br />A lot of
          <br />
          questions.
        </Headline>
        <div className={`${body} mt-12 max-w-xl space-y-6`}>
          <p>
            Founded by Angelina Loizeau, a French fashion management student based in between Milan
            and Paris,
          </p>
          <p>
            Angelina Editions started with a simple desire: to explore the questions that fashion
            makes us ask.
          </p>
          <p>
            Combining an interest in creative expression, cultural conversations and the business
            behind the industry, the project brings together personal reflections and conversations
            with people who shape fashion in different ways.
          </p>
        </div>
      </div>
      <figure className="mx-auto w-full max-w-md rotate-2 bg-[#f6f4ef] p-4 pb-16 shadow-[0_20px_50px_-20px_rgba(0,0,0,.45)]">
        <img src={portrait} alt="Portrait of Angelina Loizeau" className="w-full" />
      </figure>
    </div>
  );
}

const WAYS = [
  {
    n: "*001",
    name: "Pulse",
    text: "Reading the now — trends, behaviours and contemporary culture.",
  },
  {
    n: "*002",
    name: "Scene",
    text: "Where culture takes shape — people, places and creative communities.",
  },
  {
    n: "*003",
    name: "Echo",
    text: "Tracing what came before — archives, references and fashion history.",
  },
  {
    n: "*004",
    name: "Engine",
    text: "Behind what we desire — brand strategy, image and the business of fashion.",
  },
  {
    n: "*005",
    name: "Interviews",
    text: "Through their eyes — conversations with the people shaping fashion, design and creative culture.",
    pink: true,
  },
];

function EditorialWorld() {
  return (
    <div className="relative flex flex-col overflow-hidden lg:min-h-screen">
      {/* Stack of magazines runs behind the black band, as on the Canva slide. */}
      <img
        src={magazines}
        alt="A stack of fashion magazines"
        className="pointer-events-none absolute bottom-0 right-[3%] hidden h-[88%] w-auto max-w-[34%] object-contain object-bottom md:block"
      />
      <div className="relative px-6 pt-14 sm:px-14 md:max-w-[66%] lg:pt-20">
        <Kicker n="04">Our editorial world</Kicker>
        <Headline>
          Five ways to
          <br />
          look at fashion.
        </Headline>
      </div>
      <ul className="relative z-10 mb-0 mt-12 grid bg-black text-[#f4f1ea] sm:grid-cols-2 md:mb-[14vh] lg:mt-auto xl:grid-cols-5 xl:divide-x xl:divide-white/15">
        {WAYS.map((w) => (
          <li
            key={w.n}
            className={`px-6 py-8 sm:px-10 xl:px-5 xl:py-12 2xl:px-8 ${w.pink ? "text-[#f9c6d8]" : ""}`}
          >
            <span className="text-sm font-extrabold">{w.n}</span>
            <h3 className="mt-1 text-[clamp(2rem,4.5vw,3.2rem)] xl:text-[clamp(1.6rem,1.75vw,2.8rem)] font-black uppercase leading-none tracking-[-0.045em]">
              {w.name}
            </h3>
            <p className="mt-4 max-w-[22ch] text-[13px] font-extrabold uppercase leading-snug tracking-[0.01em]">
              {w.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STEPS = ["observe", "question", "connect", "publish"];
const APPROACH = [
  { src: approach1, alt: "Zebra-print shoe against a green wall" },
  { src: approach2, alt: "Portrait in a black sweater" },
  { src: approach3, alt: "Fashion magazine covers" },
  { src: approach4, alt: "A shelf of Vogue issues" },
  { src: approach5, alt: "Reading Vogue on a yellow sofa" },
  { src: approach6, alt: "Red tights and a statement ring" },
];

function Approach() {
  return (
    <div className="grid gap-12 px-6 py-14 sm:px-14 xl:grid-cols-[1.6fr_1fr]">
      <div>
        <Kicker n="05">Our approach</Kicker>
        <Headline>
          From a<br />
          question to a<br />
          conversation.
        </Headline>
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {APPROACH.map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              className="aspect-[280/262] w-full object-cover"
            />
          ))}
        </div>
      </div>
      <ol className="flex flex-col justify-end gap-6 xl:pb-6">
        {STEPS.map((s, i) => (
          <li key={s}>
            <span className="text-xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-6xl font-extrabold leading-none tracking-[-0.04em]">{s}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const INTERVIEWS = [
  {
    src: interview1,
    title: "Worth another look",
    subtitle: "Hilary Belle Walker, founder of BIVIO Milano",
  },
  {
    src: interview2,
    title: "Can you inherit a passion?",
    subtitle: "A conversation with Julia @julia_espona",
  },
  { src: interview3, title: "Beyond the look", subtitle: "Angie Vendôme, fashion stylist — Paris" },
  {
    src: interview4,
    title: "Behind the beautiful chaos.",
    subtitle: "A conversation with Camille @camille.rne",
  },
];

const ARTICLES = [
  { src: article1, title: "Do we still have our own tastes?" },
  {
    src: article2,
    title: "Why are we dressing like our mothers?",
    subtitle: "& even sometimes our grandmothers.",
  },
  {
    src: article3,
    title: "How long does it take for cringe to become cool again?",
    subtitle: "And who decides when enough time has passed? — Echo 004",
  },
  { src: article4, title: "Can something still feel exclusive when everyone knows about it?" },
];

function Carousel({ items }: { items: Story[] }) {
  return (
    <div className="mt-2 h-[58vh] min-h-[400px] sm:mt-6 sm:h-[68vh] sm:min-h-[460px]">
      <FlexCarousel
        items={items.map((i) => ({ ...i, alt: i.title }))}
        preset="liquid"
        intro="deal"
        fit="portrait"
        radius={4}
        cardHeight={0.66}
        captions={false}
        captureWheel={false}
      />
    </div>
  );
}

function Stories({ items }: { items: Story[] }) {
  return (
    <div className="mt-8 px-6 sm:mt-10">
      <StoryPlayer items={items} />
    </div>
  );
}

function InConversation() {
  return (
    <div className="py-14">
      <div className="px-6 sm:px-14">
        <Kicker n="06">In conversation</Kicker>
        <Headline>The people behind the perspectives</Headline>
      </div>
      <Carousel items={INTERVIEWS} />
    </div>
  );
}

function Articles() {
  return (
    <div className="py-14">
      <div className="px-6 sm:px-14">
        <Kicker n="07">Selected articles</Kicker>
        <Headline>Questions worth asking.</Headline>
      </div>
      <Stories items={ARTICLES} />
      <p className={`${body} mx-auto mt-10 max-w-4xl px-6 text-center`}>
        Fashion is also about the people who work within it, question it and create around it.
        Through interviews, Angelina Editions brings together personal stories and different
        perspectives from across the creative industry.
      </p>
    </div>
  );
}

function Connect() {
  const link = "underline-offset-4 hover:underline";
  return (
    <div className="relative overflow-hidden px-6 lg:min-h-screen py-14 sm:px-14">
      <Kicker n="08">Let&rsquo;s connect</Kicker>
      <Headline>
        Good
        <br />
        conversations
        <br />
        start
        <br />
        somewhere.
      </Headline>
      <p className={`${body} mt-10 max-w-3xl`}>
        Angelina Editions is always curious to discover new voices, ideas and creative perspectives.
        For interviews, editorial exchanges and potential collaborations, let&rsquo;s get in touch.
      </p>
      <ul className="mt-6 space-y-1 text-xl font-bold tracking-[-0.02em] sm:text-2xl">
        <li>
          <a href={editions.url} {...ext} className={link}>
            {editions.handle}
          </a>
        </li>
        <li>
          <a href={angelina.url} {...ext} className={link}>
            {angelina.handle}
          </a>
        </li>
        <li>
          <a href={`mailto:${angelina.email}`} className={link}>
            {angelina.email}
          </a>
        </li>
      </ul>
      <p
        aria-hidden
        className="font-script pointer-events-none mt-10 -rotate-12 text-right text-[clamp(4rem,10vw,9rem)] leading-none xl:absolute xl:bottom-10 xl:right-10 xl:mt-0"
      >
        Angélina Loizeau
      </p>
    </div>
  );
}

export const SECTIONS = [
  { label: "01 cover", Component: Cover },
  { label: "02 our universe", Component: Universe },
  { label: "03 behind the editions", Component: Behind },
  { label: "04 editorial world", Component: EditorialWorld },
  { label: "05 our approach", Component: Approach },
  { label: "06 in conversation", Component: InConversation },
  { label: "07 selected articles", Component: Articles },
  { label: "08 let’s connect", Component: Connect },
];
