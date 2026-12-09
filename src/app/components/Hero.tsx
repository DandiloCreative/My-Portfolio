import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { pricingPackages } from "../content/pricing";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "./Reviews";

const fromPrice = (name: string) => "$" + (pricingPackages.find((p) => p.name === name)?.price ?? 0).toLocaleString("en-US");
const priceStrip = [
  ["Starter website", fromPrice("Starter Website")],
  ["Business website", fromPrice("Business Website")],
  ["Online store", fromPrice("Online Store")],
];
import profileImage from "../../assets/hero-profile.webp";
import profileImageSmall from "../../assets/hero-profile-480.webp";
import profileImageMedium from "../../assets/hero-profile-640.webp";

const TypewriterText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === text) {
      // Pause at the end before deleting
      timeout = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && displayText === "") {
      // Pause before typing again
      timeout = setTimeout(() => setIsDeleting(false), 500);
    } else {
      // Typing or deleting
      const nextDelay = isDeleting ? 40 : 80;
      timeout = setTimeout(() => {
        setDisplayText(current =>
          isDeleting
            ? current.slice(0, -1)
            : text.slice(0, current.length + 1)
        );
      }, nextDelay);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, text]);

  return (
    <span className="relative inline-block">
      {/* Invisible full text keeps the headline the same size while it types (no layout jump) */}
      <span className="invisible">{text}</span>
      {/* The gradient sits on the visible layer (a gradient on a parent can't reach this overlay) */}
      <span className="absolute left-0 top-0 w-full text-left text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400">
        {displayText || "\u00A0"}
        {/* Cursor drawn with CSS (not a "|" character) so it doesn't end up in the page text */}
        <span className="inline-block w-[3px] h-[0.85em] ml-1 align-[-0.08em] bg-cyan-400 animate-pulse opacity-70" />
      </span>
    </span>
  );
};

const platformLogos = [
  { name: "WordPress", color: "#21759B", position: "top-[10%] left-0 sm:left-[5%] md:-left-[10%]" },
  { name: "Full Stack Developer", color: "#38bdf8", position: "top-[20%] right-0 sm:right-[5%] md:-right-[15%]" },
  { name: "Shopify", color: "#FFFFFF", position: "bottom-[20%] left-0 sm:left-[5%] md:-left-[15%]" },
  { name: "AI Web Apps", color: "#22d3ee", position: "bottom-[10%] right-0 sm:right-[5%] md:-right-[10%]" },
];

export function Hero() {
  const navigate = useNavigate();

  const navigateToContact = () => {
    navigate("/contact");
  };

  return (
    <section id="home" className="pt-32 md:pt-44 pb-20 bg-zinc-950 relative overflow-hidden min-h-screen flex items-center">
      {/* Background glowing orbs */}
      <div className="absolute top-0 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-violet-600/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none will-change-[filter]" />
      <div className="absolute bottom-0 right-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-indigo-600/20 rounded-full blur-[70px] md:blur-[100px] pointer-events-none will-change-[filter]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[800px] h-[200px] md:h-[400px] bg-cyan-600/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none will-change-[filter]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiIC8+CjxwYXRoIGQ9Ik0wIDBoNHY0SDB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiAvPgo8L3N2Zz4=')] opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative order-1 md:order-2">
            {/* Main profile image container with glowing effects */}
            <div className="relative z-10 flex justify-center items-center py-4 md:py-12 lg:min-h-[600px]">
              <div className="relative w-[82vw] h-[82vw] max-w-[24rem] max-h-[24rem] md:w-96 md:h-96 md:max-w-none md:max-h-none">
                {/* Soft glow behind the image (radial gradient instead of blur, so phones don't render a square edge) */}
                <div className="hero-glow absolute -inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.35)_0%,rgba(99,102,241,0.15)_40%,transparent_70%)] pointer-events-none" />

                {/* Faded rings around the image */}
                <div className="hero-ring absolute inset-0 rounded-full border border-white/20 scale-110 animate-[spin_10s_linear_infinite]" />
                <div className="hero-ring absolute inset-0 rounded-full border border-violet-500/30 scale-[1.18] md:scale-[1.25] animate-[spin_15s_linear_infinite_reverse]" />
                {/* Mobile-only ripple rings that pulse outward */}
                <div className="hero-ripple absolute inset-0 rounded-full border border-violet-400/40 md:hidden" />
                <div className="hero-ripple hero-ripple-delay absolute inset-0 rounded-full border border-cyan-400/30 md:hidden" />

                <div
                  className="hero-pop relative z-10 w-full h-full p-[5px] md:p-2 rounded-full bg-[conic-gradient(from_0deg,#a78bfa_0%,#e879f9_14%,#5eead4_26%,#5eead4_36%,#a78bfa_50%,#e879f9_64%,#5eead4_76%,#5eead4_86%,#a78bfa_100%)] shadow-[0_0_40px_rgba(167,139,250,0.45),0_0_90px_rgba(94,234,212,0.25)]"
                >
                  <img
                    src={profileImage}
                    srcSet={`${profileImageSmall} 480w, ${profileImageMedium} 640w, ${profileImage} 768w`}
                    sizes="(min-width: 768px) 384px, 82vw"
                    alt="Founder of Dandilo Digitals, a web design and development agency"
                    className="w-full h-full rounded-full object-cover border-4 border-zinc-950 md:border-0 contrast-[1.05] saturate-[1.1] md:contrast-100 md:saturate-100"
                    loading="eager"
                    {...{ fetchpriority: "high" }}
                    decoding="async"
                    width={384}
                    height={384}
                  />
                  {/* Inner glow */}
                  <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(255,255,255,0.2)] mix-blend-overlay"></div>
                </div>

                {/* Floating Platform Logos */}
                {platformLogos.map((platform, index) => (
                  <div
                    key={platform.name}
                    className={`hero-float absolute z-20 ${platform.position}`}
                    style={{ animationDelay: `${0.4 + index * 0.1}s, ${1 + index * 0.2}s`, animationDuration: `0.5s, ${3 + index * 0.5}s` }}
                  >
                    <div className="flex items-center justify-center px-3 py-2 md:px-5 md:py-3 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                      <span className="text-white font-semibold tracking-wide text-[10px] md:text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: platform.color, color: platform.color }}></span>
                        {platform.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start order-2 md:order-1">
            <div
              className="hero-rise hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-xs md:text-sm font-medium text-zinc-300">Web Design for Small Businesses</span>
            </div>

            {/* Logo - removed from Hero to improve mobile load time */}

            <h1 className="text-4xl sm:text-5xl md:text-[5rem] leading-[1.2] md:leading-[1.1] font-bold mb-6 text-white tracking-tight">
              <span>Turn Your Website Into a <br /></span>
              {/* Full text for Google and screen readers; the animated copy is visual only */}
              <span className="sr-only">Customer-Generating Machine.</span>
              <span aria-hidden="true" className="inline-block min-h-[1.2em]">
                <TypewriterText text="Customer-Generating Machine." />
              </span>
            </h1>

            <p className="text-lg md:text-2xl mb-8 md:mb-10 leading-relaxed font-light max-w-xl text-white">
              Websites, online stores and web apps for small businesses in the US, UK, Canada and worldwide. From {fromPrice("Starter Website")}, with a fixed quote before any work starts.
            </p>

            <div className="hero-rise flex flex-row items-stretch self-center md:self-start gap-2 sm:gap-4 md:gap-5">
              <div className="flex transition-transform duration-200 hover:scale-105 active:scale-95">
                <button
                  onClick={navigateToContact}
                  className="w-full flex items-center justify-center whitespace-nowrap bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white border border-transparent shadow-[0_0_20px_rgba(124,58,237,0.4)] rounded-full px-3 py-3 min-[375px]:py-3.5 min-[410px]:px-4 sm:px-6 md:px-9 md:py-4 text-xs min-[375px]:text-[12.5px] min-[410px]:text-[13px] sm:text-sm md:text-base font-bold sm:tracking-wide transition-all uppercase"
                >
                  Get a Free Quote
                </button>
              </div>
              <div className="flex transition-transform duration-200 hover:scale-105 active:scale-95">
                <button
                  onClick={() => navigate("/portfolio")}
                  className="group w-full flex items-center justify-center whitespace-nowrap bg-transparent hover:bg-white/10 border border-violet-400/50 hover:border-white/70 rounded-lg px-3 py-3 min-[375px]:py-3.5 min-[410px]:px-4 sm:px-6 md:px-9 md:py-4 text-xs min-[375px]:text-[12.5px] min-[410px]:text-[13px] sm:text-sm md:text-base font-bold sm:tracking-wide transition-all duration-300 uppercase"
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 group-hover:text-white group-hover:bg-none">
                    View My Portfolio
                  </span>
                </button>
              </div>
            </div>

            <div className="hero-rise mt-6 self-center md:self-start flex flex-col items-center md:items-start gap-3">
              <a href="/reviews" onClick={(e) => { e.preventDefault(); navigate("/reviews"); }} className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white no-underline">
                <span className="text-amber-400" aria-hidden="true">★★★★★</span>
                <span>{GOOGLE_RATING.toFixed(1)} from {GOOGLE_REVIEW_COUNT} Google reviews</span>
              </a>
              <a href="/pricing" onClick={(e) => { e.preventDefault(); navigate("/pricing"); }} className="flex flex-wrap justify-center md:justify-start gap-2 no-underline">
                {priceStrip.map(([label, price]) => (
                  <span key={label} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm text-zinc-300">
                    {label} <span className="text-white font-semibold">from {price}</span>
                  </span>
                ))}
              </a>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}