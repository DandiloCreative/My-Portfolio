// Scrolling strip of the technologies we build with, shown under the homepage hero.
const STACK = [
  "Next.js",
  "React.js",
  "NestJS",
  "Node.js",
  "Express.js",
  "TypeScript",
  "Vue.js",
  "Angular",
  "MERN Stack",
  "MEAN Stack",
  "Django",
  "Python",
  "Laravel",
  "PHP",
  "Supabase",
  "Firebase",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Prisma",
  "GraphQL",
  "Tailwind CSS",
  "React Native",
  "Shopify",
  "WordPress",
];

// Code-editor colours: blue, red, green
const COLORS = ["text-sky-400", "text-rose-400", "text-emerald-400"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="tech-marquee-row flex shrink-0 items-center gap-3 md:gap-4 pr-3 md:pr-4" aria-hidden={hidden || undefined}>
      {STACK.map((name, i) => (
        <li
          key={name}
          className={`flex items-center whitespace-nowrap font-mono text-sm md:text-base font-semibold px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-white/[0.04] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${COLORS[i % COLORS.length]}`}
        >
          <span className="text-zinc-500" aria-hidden="true">&lt;</span>
          {name}
          <span className="text-zinc-500 ml-1.5" aria-hidden="true">/&gt;</span>
        </li>
      ))}
    </ul>
  );
}

export function TechStackMarquee() {
  return (
    <section aria-label="Technologies we build with" className="relative bg-zinc-950 py-6 md:py-8 overflow-hidden">
      {/* Coloured glows behind the glass (blue, red, green) */}
      <div className="pointer-events-none absolute top-1/2 left-[10%] -translate-y-1/2 w-40 md:w-72 h-24 md:h-32 rounded-full bg-sky-500/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 md:w-72 h-24 md:h-32 rounded-full bg-rose-500/25 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 right-[10%] -translate-y-1/2 w-40 md:w-72 h-24 md:h-32 rounded-full bg-emerald-500/25 blur-3xl" />

      {/* Glass bar */}
      <div className="relative mx-3 md:mx-auto md:max-w-6xl rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.15)] py-3 md:py-4 overflow-hidden">
        {/* Fade the edges so names slide in and out softly */}
        <div className="tech-marquee-mask overflow-hidden">
          <div className="tech-marquee flex w-max">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
