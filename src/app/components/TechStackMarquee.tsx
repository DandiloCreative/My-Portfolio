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

// Code colours: brand purple, turquoise, blue, red, green
const COLORS = ["text-violet-400", "text-teal-300", "text-sky-400", "text-rose-400", "text-emerald-400"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="tech-marquee-row flex shrink-0 items-center gap-8 md:gap-12 pr-8 md:pr-12" aria-hidden={hidden || undefined}>
      {STACK.map((name, i) => (
        <li key={name} className={`flex items-center whitespace-nowrap font-mono text-xs md:text-sm font-semibold ${COLORS[i % COLORS.length]}`}>
          <span className="text-zinc-500" aria-hidden="true">&lt;</span>
          {name}
          <span className="text-zinc-500 ml-1" aria-hidden="true">/&gt;</span>
        </li>
      ))}
    </ul>
  );
}

export function TechStackMarquee() {
  return (
    // One thin, full-width glass line
    <section
      aria-label="Technologies we build with"
      className="relative overflow-hidden py-2 md:py-2.5 border-y border-white/10 bg-white/[0.04] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      {/* Soft blue, red and green tint across the glass */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-500/10 via-sky-500/10 to-teal-400/10" />
      {/* Fade the edges so names slide in and out softly */}
      <div className="tech-marquee-mask relative overflow-hidden">
        <div className="tech-marquee flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
