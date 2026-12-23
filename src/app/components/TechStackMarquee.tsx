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
    <ul className="tech-marquee-row flex shrink-0 items-center gap-8 md:gap-12 pr-8 md:pr-12" aria-hidden={hidden || undefined}>
      {STACK.map((name, i) => (
        <li key={name} className={`flex items-center whitespace-nowrap font-mono text-sm md:text-base font-semibold ${COLORS[i % COLORS.length]}`}>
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
    <section aria-label="Technologies we build with" className="relative bg-zinc-950 border-y border-white/10 py-4 md:py-5 overflow-hidden">
      {/* Fade the edges so names slide in and out softly */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10" />
      <div className="tech-marquee flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
