import { memo } from "react";
import { Monitor, RefreshCw, Rocket, Sparkles, Code2, Smartphone, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Card } from "./ui/card";
import { motion } from "motion/react";

type Service = { iconName: "monitor" | "refresh" | "rocket" | "ai" | "code" | "mobile"; title: string; description: string };

const services: Service[] = [
  {
    iconName: "ai",
    title: "AI Web Development",
    description: "AI assistants that answer from your own content, smart search, document tools and automations, built into your website or app."
  },
  {
    iconName: "code",
    title: "Full Stack Web App Development",
    description: "SaaS products, customer portals, booking systems, CRMs and dashboards, built full stack with React, Next.js and NestJS."
  },
  {
    iconName: "mobile",
    title: "Mobile App Development",
    description: "iOS and Android apps from one React Native codebase, designed first and connected to the same back end as your website."
  },
  {
    iconName: "monitor",
    title: "Custom Website Design & Development",
    description: "Custom web design built around your business, not a template. Fast, mobile-friendly websites designed to turn visitors into enquiries."
  },
  {
    iconName: "refresh",
    title: "Website Redesign Services",
    description: "Outdated or slow website? We redesign it with a modern look, clearer messaging and faster load times so more visitors get in touch."
  },
  {
    iconName: "rocket",
    title: "E-commerce Website Development",
    description: "Ecommerce web design on Shopify and WordPress (WooCommerce) that makes it easy for customers to browse, buy and come back."
  }
];

function ServiceIcon({ name }: { name: Service["iconName"] }) {
  if (name === "monitor") return <Monitor className="w-10 h-10 text-violet-400" />;
  if (name === "refresh") return <RefreshCw className="w-10 h-10 text-cyan-400" />;
  if (name === "ai") return <Sparkles className="w-10 h-10 text-cyan-400" />;
  if (name === "code") return <Code2 className="w-10 h-10 text-indigo-400" />;
  if (name === "mobile") return <Smartphone className="w-10 h-10 text-violet-400" />;
  return <Rocket className="w-10 h-10 text-fuchsia-400" />;
}

export const Services = memo(function Services({ isPage = false }: { isPage?: boolean }) {
  const Heading = isPage ? "h1" : "h2";
  return (
    <section id="services" className={`py-16 bg-zinc-950 relative${isPage ? " pt-32 md:pt-40" : ""}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 will-change-transform"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 font-semibold tracking-wider uppercase text-sm mb-4 block">Our Services</span>
          <Heading className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">AI, Web App, Mobile App & Web Design Services</Heading>
          <p className="text-lg md:text-xl text-zinc-200 max-w-2xl mx-auto font-light">
            From AI features and full stack web apps to mobile apps and websites that win customers, we design and build it all, with one team and code you own.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group will-change-transform"
            >
              <Card className="p-8 h-full bg-white/5 border-white/10 hover:bg-white/10 hover:border-violet-500/30 transition-all duration-500 backdrop-blur-xl rounded-[2rem] overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 blur-3xl rounded-full group-hover:opacity-100 opacity-0 transition-opacity duration-500"></div>
                <motion.div
                  className="mb-6 p-4 rounded-2xl bg-white/5 inline-block border border-white/5 group-hover:border-white/20 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ServiceIcon name={service.iconName} />
                </motion.div>
                <h3 className="text-2xl font-semibold mb-3 text-white tracking-tight">{service.title}</h3>
                <p className="text-zinc-200 font-light leading-relaxed">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* App design showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.7 }}
          className="mt-10 max-w-4xl mx-auto will-change-transform"
        >
          <Card className="grid md:grid-cols-[2fr_3fr] items-center gap-0 bg-white/5 border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">
            <img
              src="/work/app-design-car-rental.webp"
              srcSet="/work/app-design-car-rental-600.webp 600w, /work/app-design-car-rental.webp 1000w"
              sizes="(min-width: 768px) 360px, 100vw"
              alt="Luxury car rental mobile app design by Dandilo Digitals: welcome screen and nearby cars with daily prices"
              width={1000}
              height={1250}
              loading="lazy"
              decoding="async"
              className="w-full h-56 sm:h-64 md:h-80 object-cover object-[center_30%]"
            />
            <div className="p-6 md:p-8">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 font-semibold tracking-wider uppercase text-xs mb-2 block">Mobile & Web Apps</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">Apps designed first, then built full stack</h3>
              <p className="text-zinc-200 font-light leading-relaxed text-base mb-5">
                Like this luxury car rental app: we design every screen for you to approve, then build the iOS and Android app, the back end and the admin dashboard, with AI features where they save time.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/services/mobile-app-development"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-full px-5 py-2.5 font-bold uppercase tracking-wide text-xs shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                >
                  Mobile app development <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services/web-app-development"
                  className="inline-flex items-center justify-center rounded-full px-5 py-2.5 font-bold uppercase tracking-wide text-xs bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                >
                  Web app development
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
});