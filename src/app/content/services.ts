import type { ContentPageData } from "./types";

export const servicePages: ContentPageData[] = [
  {
    path: "/services/ai-web-development",
    kind: "service",
    label: "AI Web Development",
    title: "AI Web Development Services for Businesses | Dandilo Digitals",
    description:
      "AI web development for businesses worldwide: AI chat assistants on your own content, smart search, document tools and automations in a custom web app. From $2,500.",
    eyebrow: "AI Web Development",
    h1: "AI Web Development: Add Useful AI to Your Website or App",
    intro: [
      "In short: Dandilo Digitals builds AI features into websites and web apps, such as chat assistants that answer from your own content, smart search, document and email tools, and automations that save your team time. We connect trusted AI models (OpenAI, Anthropic Claude or Google Gemini) to a full stack app we build around your business. Custom development starts from $2,500, with a fixed quote, and you own the code.",
      "AI is most useful when it does one clear job well, with your own information behind it and a person checking the results that matter. We start from the task you want to save time on, not from the technology.",
    ],
    sections: [
      {
        heading: "What can AI do on a business website or app?",
        bullets: [
          "AI chat assistant that answers customer questions from your own pages, prices and FAQs, and hands over to a person when it should",
          "Smart search that understands what people mean, across your products, articles or help pages",
          "Document and email tools that summarise, sort and pull details out of messages, forms and PDFs",
          "Lead qualification and draft replies inside your CRM, sent only after your team approves them",
          "Content helpers for product descriptions, listings or reports, with a person reviewing before anything goes live",
          "Internal assistants that find answers in your team's documents and procedures",
        ],
      },
      {
        heading: "How do you build AI features?",
        paragraphs: [
          "We build a full stack web app (React or Next.js on the front, NestJS, Express.js, Laravel or Django on the back) and connect it to an AI model through its official API. For assistants that answer from your content, we index your own pages and documents so the answers stay grounded in your information rather than guesses.",
          "Every feature includes limits and checks: what the AI may and may not answer, a clear route to a person, logging so you can review what it said, and spending caps so API costs stay predictable.",
        ],
      },
      {
        heading: "Is my data safe with AI?",
        paragraphs: [
          "We send the AI model only the information a task needs, keep your data in your own database and accounts, and use business API settings that don't use your data to train public models. For European and UK businesses we plan for GDPR from the start. We'll explain where your data goes before anything is built.",
        ],
      },
      {
        heading: "What does AI web development cost?",
        paragraphs: [
          "Custom development starts from $2,500. A focused AI feature, such as an assistant on your website or a document tool, is usually the quickest kind of build; larger AI products are delivered in phases. AI model usage is billed by the provider in your name, usually by how much it's used, and we estimate it with you before launch.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you add an AI chatbot to my existing website?",
        a: "Usually, yes. We can add an AI assistant that answers from your own content to most websites, including WordPress, Shopify and custom-coded sites, with a clear way for visitors to reach a person.",
      },
      {
        q: "Which AI models do you use?",
        a: "We work with the official APIs from OpenAI, Anthropic (Claude) and Google (Gemini), and choose based on the task, quality and running cost.",
      },
      {
        q: "Will the AI make things up?",
        a: "Any AI model can get things wrong, so we ground answers in your own content, limit what it can answer, show sources where useful and keep a person in the loop for anything important.",
      },
      {
        q: "How much does it cost to run AI features each month?",
        a: "It depends on how much they're used. Most small business features cost a modest amount in API fees, billed by the provider in your name, and we set spending limits so there are no surprises.",
      },
      {
        q: "Do I own the AI app you build?",
        a: "Yes. The code, the database and the accounts are yours, and you can change AI providers later without rebuilding everything.",
      },
      {
        q: "Do you work with businesses outside the US?",
        a: "Yes. We're a remote full stack team working with businesses in the US, UK, Canada, Europe and worldwide.",
      },
    ],
    related: ["/services/web-app-development", "/services/full-stack-web-development", "/services/custom-crm-development", "/services/custom-dashboard-development", "/blog/custom-web-app-cost", "/pricing"],
  },
  {
    path: "/services/web-app-development",
    kind: "service",
    label: "Web App Development",
    title: "Custom Web App Development for Small Businesses | Dandilo Digitals",
    description:
      "Custom web app development: SaaS products, customer portals, booking systems, CRMs and dashboards, built full stack with React, Next.js and NestJS. From $2,500.",
    eyebrow: "Web App Development",
    h1: "Custom Web App Development, Built Full Stack",
    intro: [
      "In short: Dandilo Digitals designs and builds custom web apps for small businesses and startups worldwide: SaaS products, customer portals, booking systems, CRMs and internal dashboards. We handle the whole stack, from the screens people use to the database and integrations behind them. Custom development starts from $2,500 with a fixed quote, and you own the code.",
      "A web app is a website people log in to and get things done in. If you're running your business on spreadsheets and several tools that don't talk to each other, or you have a product idea to launch, a custom web app puts it in one place.",
    ],
    sections: [
      {
        heading: "What web apps do you build?",
        bullets: [
          "SaaS products and first versions (MVPs) with sign-up, subscriptions and an admin area",
          "Customer portals where clients log in to see orders, documents, bookings or progress",
          "Booking and scheduling systems with reminders and payments",
          "Custom CRMs connected to your website, with leads, inbox and follow-ups",
          "Internal tools and dashboards that replace spreadsheets and manual reports",
          "AI features such as assistants, smart search and document tools",
        ],
      },
      {
        heading: "Which technology do you use?",
        paragraphs: [
          "We build with React, Next.js and TypeScript on the front end; NestJS, Express.js, Laravel or Django on the back end; PostgreSQL or MySQL for data; and Tailwind CSS for the design. We pick the stack that suits your project and any systems you already use, and the same back end can later power a mobile app.",
        ],
      },
      {
        heading: "How much does a web app cost and how long does it take?",
        paragraphs: [
          "Custom development starts from $2,500. A simple tool usually takes about 4 to 8 weeks, a portal or CRM about 6 to 12 weeks, and a full SaaS product about 3 to 6 months, delivered in phases so you can start using it sooner. Every phase has a fixed quote before work starts.",
        ],
      },
      {
        heading: "Example: our own agency CRM",
        paragraphs: [
          "We run Dandilo Digitals on a web app we built ourselves: every website enquiry becomes a lead, a contact and an inbox conversation automatically, with alerts, automatic replies, visitor analytics, team roles and monthly reports. It's built with React, TypeScript, NestJS, Prisma and PostgreSQL.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between a website and a web app?",
        a: "A website mainly shows information and collects enquiries. A web app lets people log in and do things: book, order, manage data or use your service. That extra logic is why apps take longer and cost more.",
      },
      {
        q: "How much does a custom web app cost?",
        a: "Custom development with Dandilo Digitals starts from $2,500. The price depends on the screens, user types and integrations you need, and you get a fixed quote before work starts.",
      },
      {
        q: "Can you build an MVP for my startup?",
        a: "Yes. We help you choose the smallest version worth launching, build it full stack and plan the next phases once real users are on it.",
      },
      {
        q: "Can the web app also work as a mobile app?",
        a: "Yes. We can make it installable on phones as a progressive web app, or build iOS and Android apps that use the same back end.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code, the database and the hosting accounts are in your name, with documentation so any developer can continue the work.",
      },
      {
        q: "Do you look after the app after launch?",
        a: "Yes. Our Care Plan starts from $99 a month for updates, backups, security monitoring and small changes, and new features are quoted as you need them.",
      },
    ],
    related: ["/services/ai-web-development", "/services/mobile-app-development", "/services/custom-crm-development", "/services/custom-dashboard-development", "/services/full-stack-web-development", "/blog/custom-web-app-cost", "/blog/how-long-does-it-take-to-build-a-web-app"],
  },
  {
    path: "/services/mobile-app-development",
    kind: "service",
    label: "Mobile App Development",
    title: "Mobile App Development for iOS and Android | Dandilo Digitals",
    description:
      "Mobile app design and development for iOS and Android from one codebase with React Native, plus the back end, admin dashboard and app store launch.",
    eyebrow: "Mobile App Development",
    h1: "Mobile App Design and Development for iOS and Android",
    intro: [
      "In short: Dandilo Digitals designs and builds mobile apps for iOS and Android from one codebase using React Native, together with the back end, the admin dashboard and the app store launch. You see and approve the app design before we build it, you get a fixed quote, and you own the code.",
      "Because we're a full stack team, your app, your website and your back office can share one back end and one database, so bookings, orders and customers stay in sync everywhere.",
    ],
    gallery: [
      {
        src: "/work/app-design-travel.webp",
        small: "/work/app-design-travel-600.webp",
        alt: "Travel booking app design: welcome screen and destination search with popular destinations",
        caption: "Travel booking app design: onboarding, destination search, categories and saved trips.",
        width: 1000,
        height: 914,
      },
      {
        src: "/work/app-design-car-rental.webp",
        small: "/work/app-design-car-rental-600.webp",
        alt: "Luxury car rental app design: welcome screen and nearby cars with daily prices",
        caption: "Luxury car rental app design: sign-in, nearby cars with daily prices, filters and bookings.",
        width: 1000,
        height: 1250,
      },
    ],
    sections: [
      {
        heading: "What mobile apps do you build?",
        bullets: [
          "Booking and rental apps with search, availability, payments and reminders",
          "Customer apps for your business: orders, loyalty, account and notifications",
          "Marketplace and listing apps with profiles, reviews and messaging",
          "Field and staff apps for jobs, checklists, photos and signatures",
          "Companion apps for an existing web app or SaaS product",
        ],
      },
      {
        heading: "Which technology do you use for mobile apps?",
        paragraphs: [
          "We build with React Native and TypeScript, so one codebase runs on both iOS and Android. The back end uses NestJS, Express.js, Laravel or Django with a PostgreSQL or MySQL database, and the same back end can serve your website and an admin dashboard. If an installable web app (PWA) is enough for your users, we'll tell you, because it costs less.",
        ],
      },
      {
        heading: "From design to the app stores",
        bullets: [
          "Design: screens and flows designed and approved before any code is written",
          "Build: regular test builds on your own phone, so you see progress as it happens",
          "Back end and admin: the server, database and dashboard your team uses to run the app",
          "Launch: help with App Store and Google Play listings, screenshots and review",
          "Support: updates for new iOS and Android versions, fixes and new features",
        ],
      },
      {
        heading: "How much does a mobile app cost?",
        paragraphs: [
          "Every app gets a fixed quote once we've agreed the screens and features, and larger apps are built in phases so you can launch a first version sooner. Apple and Google charge their own developer account fees, which are paid in your name.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you build apps for both iPhone and Android?",
        a: "Yes. We use React Native, so one codebase runs on iOS and Android, which keeps the cost lower than building two separate apps.",
      },
      {
        q: "Can you design the app as well as build it?",
        a: "Yes. We design the screens and flows first, and you approve the design before development starts.",
      },
      {
        q: "Do I need a website as well as an app?",
        a: "Usually, yes: people find you on Google and then download the app. We can build both on the same back end so customers, bookings and orders stay in sync.",
      },
      {
        q: "Will you publish the app to the App Store and Google Play?",
        a: "Yes. We prepare the builds, listings and screenshots and guide the review process. The developer accounts are in your name, so you own the app listings.",
      },
      {
        q: "Who owns the app?",
        a: "You do. The code, the back end, the database and the store accounts are yours.",
      },
      {
        q: "Do you work with businesses outside the US?",
        a: "Yes. We're a remote team working with businesses in the US, UK, Canada, Europe and worldwide.",
      },
    ],
    related: ["/services/web-app-development", "/services/ai-web-development", "/services/full-stack-web-development", "/blog/custom-web-app-cost", "/pricing"],
  },
  {
    path: "/services/small-business-web-design",
    kind: "service",
    label: "Small Business Web Design",
    title: "Small Business Web Design From $300 | Dandilo Digitals",
    description:
      "Small business websites from $300 that bring in calls, bookings and sales. Fast, mobile-friendly sites on WordPress, Shopify or custom code.",
    eyebrow: "Small Business Web Design",
    h1: "Small Business Web Design That Brings In Customers",
    intro: [
      "In short: Dandilo Digitals builds small business websites from $300 (Starter) and $899 (Business), usually in 2 to 6 weeks. You get a fixed quote, approve the design before we build, and own your website and domain.",
      "Your website is often the first impression a customer gets of your business. If it's slow, confusing or outdated, people leave and call someone else. We design and build websites for small businesses that look professional, load fast on any phone and make it easy for visitors to get in touch.",
      "Every site we build starts with one question: what do you need visitors to do? Call you, book an appointment, request a quote or buy online. The design, the wording and the layout all work toward that goal.",
    ],
    sections: [
      {
        heading: "What's included in a small business website",
        bullets: [
          "A custom design that matches your brand, not a generic template",
          "Mobile-friendly layout that works on every screen size",
          "Clear calls to action: click-to-call, contact forms, WhatsApp and booking buttons",
          "Fast loading pages, optimized images and clean code",
          "On-page SEO basics: page titles, descriptions, headings and a sitemap so Google can find you",
          "Contact forms that send enquiries straight to your inbox",
          "Training so you can update text and photos yourself",
        ],
      },
      {
        heading: "Built on the platform that suits your business",
        paragraphs: [
          "We build on WordPress, Shopify and custom code (React, Next.js and full stack web apps). WordPress is a great fit if you want flexibility and plan to publish content. Shopify is the best choice if you sell products online. Squarespace suits businesses that want a polished site they can easily manage themselves. If you need something no template can do, we build it custom.",
          "Not sure which one is right? We'll recommend the best fit during your free website audit, based on your goals and budget, not on what's easiest for us.",
        ],
      },
      {
        heading: "Why small businesses choose Dandilo Digitals",
        bullets: [
          "We focus on results: more enquiries, not just a nicer-looking site",
          "You work directly with the person building your website",
          "Plain-English communication, no technical jargon",
          "We work remotely with small businesses across the United States",
          "Free website audit before you commit to anything",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a new website or can you improve my current one?",
        a: "It depends on how your current site is built and what's holding it back. Sometimes a redesign of key pages is enough; sometimes a rebuild is the better investment. Our free website audit will tell you which makes sense.",
      },
      {
        q: "Will my website work on phones?",
        a: "Yes. Every website we build is designed mobile-first, so it looks good and is easy to use on phones, tablets and desktops.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes. We build on platforms that let you edit text and photos without any coding, and we show you how.",
      },
      {
        q: "How much does a small business website cost?",
        a: "Starter websites begin at $300, business websites at $899 and online stores at $1,250. You get a fixed quote in writing before any work starts.",
      },
      {
        q: "How long does it take to build my website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready. You get a written timeline with your quote.",
      },
      {
        q: "Will I own my website?",
        a: "Yes. You own your website and everything we build for it, and your domain stays in your name.",
      },
    ],
    related: ["/services/website-redesign", "/blog/small-business-website-examples", "/blog/website-builder-vs-web-designer", "/blog/small-business-website-cost"],
  },
  {
    path: "/services/wordpress-web-design",
    kind: "service",
    label: "WordPress Web Design",
    title: "WordPress Web Design & Developer for Small Business | Dandilo",
    description:
      "WordPress web design and an experienced WordPress developer for small businesses. Fast, secure, SEO-friendly sites you can update yourself. Fixed quote.",
    eyebrow: "WordPress Web Design",
    h1: "WordPress Web Design for Small Businesses",
    intro: [
      "WordPress powers a huge share of the web for a reason: it's flexible, it's great for SEO and you can update it yourself. But a WordPress site is only as good as the way it's built. Heavy themes and too many plugins make sites slow and hard to maintain.",
      "We design and build custom WordPress websites that are fast, secure and easy to manage, with a clean setup you won't be afraid to log into.",
    ],
    sections: [
      {
        heading: "Our WordPress web design services",
        bullets: [
          "Custom WordPress website design and development",
          "WordPress redesigns and theme rebuilds",
          "WooCommerce online stores",
          "Speed optimization for slow WordPress sites",
          "SEO setup: page titles, descriptions, sitemaps and structured data",
          "Blog setup so you can publish articles that bring in search traffic",
          "Easy editing with the block editor, plus training for your team",
        ],
      },
      {
        heading: "Is WordPress right for your business?",
        paragraphs: [
          "WordPress is a strong choice if you want full control over your website, plan to publish regular content like blog posts or case studies, or need features that other builders can't handle. It's also a good fit if SEO is a big part of how you want to get customers.",
          "If you mainly sell products, Shopify may be simpler. If you want the easiest possible editing with no maintenance, Squarespace may suit you better. We'll give you an honest recommendation.",
        ],
      },
      {
        heading: "Built to be fast, secure and easy to maintain",
        bullets: [
          "Lightweight setup with only the plugins you need",
          "Optimized images and caching for quick load times",
          "Security basics: strong logins, updates and backups",
          "Mobile-first design that works on every screen",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you fix or speed up my existing WordPress website?",
        a: "Yes. We can audit your current WordPress site, remove what's slowing it down and fix design or usability problems, or rebuild it if that's the better option.",
      },
      {
        q: "Do you build WooCommerce stores?",
        a: "Yes. WooCommerce is a good option if you want to sell online while keeping the flexibility of WordPress.",
      },
      {
        q: "Will I be able to edit my WordPress site myself?",
        a: "Yes. We set up your site so you can edit pages and publish posts without touching code, and we walk you through it.",
      },
      {
        q: "How long does a WordPress website take?",
        a: "Most small business WordPress websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your content is ready.",
      },
      {
        q: "Will I own my WordPress website?",
        a: "Yes. You own your website and everything we build for it, and your domain and hosting stay in your name.",
      },
      {
        q: "Do you look after WordPress sites after launch?",
        a: "Yes. Our care plans start from $99 a month and cover updates, backups, security monitoring, speed checks and small changes. They run month to month.",
      },
    ],
    related: ["/services/ecommerce-web-design", "/blog/shopify-vs-woocommerce", "/blog/wix-vs-wordpress-vs-shopify", "/blog/is-shopify-worth-it"],
  },
  {
    path: "/services/shopify-website-design",
    kind: "service",
    label: "Shopify Website Design",
    title: "Shopify Web Design From $1,250 | Shopify Expert | Dandilo",
    description:
      "Shopify store design from $1,250 for small businesses and clothing brands. Custom themes, product pages and a smooth checkout that turns browsers into buyers.",
    eyebrow: "Shopify Website Design",
    h1: "Shopify Website Design That Helps You Sell More",
    intro: [
      "In short: Dandilo Digitals designs and sets up custom Shopify stores for small businesses from $1,250 (Online Store). You get a fixed quote, approve the design first and own your store account.",
      "Shopify is one of the easiest ways to run an online store, but a store that looks like every other Shopify theme struggles to stand out or build trust. We design and develop Shopify stores that look premium, load fast and make buying simple.",
      "Whether you're launching your first store or moving from another platform, we'll set up Shopify so it's built around how your customers shop.",
    ],
    sections: [
      {
        heading: "Our Shopify services",
        bullets: [
          "Custom Shopify store design and setup",
          "Shopify theme customization and redesigns",
          "Product page design that answers buyer questions and builds trust",
          "Collection pages, filtering and navigation that help customers find products",
          "Migration to Shopify from WooCommerce, Wix or other platforms",
          "App setup for reviews, email marketing, upsells and more",
          "Speed and mobile optimization",
        ],
      },
      {
        heading: "What makes a Shopify store convert",
        paragraphs: [
          "Most online shoppers browse on their phone, so your store has to be easy to use on a small screen. Clear product photos, honest descriptions, visible shipping and return information, and a checkout with as few steps as possible all make a difference.",
          "We design every page with that in mind, from the homepage to the cart, so more visitors become customers.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a Shopify web designer cost?",
        a: "Our Shopify stores start from $1,250, depending on the number of products, pages and apps you need. Your Shopify plan is paid to Shopify separately.",
      },
      {
        q: "Can you redesign my existing Shopify store?",
        a: "Yes. We can customize your current theme or design a new one, and keep your products, customers and orders in place.",
      },
      {
        q: "Can you move my store to Shopify from another platform?",
        a: "Yes. We can help migrate products and content from WooCommerce, Wix and other platforms to Shopify.",
      },
      {
        q: "Should I use Shopify or WooCommerce?",
        a: "Shopify is usually simpler to run, with hosting and security handled for you. WooCommerce gives more flexibility if you already use WordPress. We'll recommend the best fit for your store.",
      },
      {
        q: "How long does it take to build a Shopify store?",
        a: "A small Shopify store usually takes about 3 to 6 weeks. The biggest factor is how ready your product photos, descriptions and prices are.",
      },
      {
        q: "Will I own my Shopify store?",
        a: "Yes. Your Shopify account, products, customers and domain are in your name. We work on your store as a collaborator, so you stay in control.",
      },
    ],
    related: ["/blog/shopify-website-cost", "/services/ecommerce-web-design", "/blog/shopify-vs-woocommerce", "/blog/is-shopify-worth-it", "/portfolio"],
  },
  {
    path: "/services/ecommerce-web-design",
    kind: "service",
    label: "Ecommerce Web Design",
    title: "Ecommerce Web Design From $1,250 | Dandilo Digitals",
    description:
      "Online stores from $1,250 on Shopify, WooCommerce and Wix. Clear product pages, payments and shipping set up, and a simple checkout that turns browsers into buyers.",
    eyebrow: "Ecommerce Web Design",
    h1: "Ecommerce Web Design That Turns Browsers Into Buyers",
    intro: [
      "In short: Dandilo Digitals builds online stores on Shopify, WooCommerce and Wix from $1,250 (Online Store), with a fixed quote and a design you approve before we build.",
      "An online store has one job: make it easy for people to find what they want and buy it. Confusing navigation, slow pages or a complicated checkout cost you sales every day.",
      "We design and build ecommerce websites on Shopify and WordPress (WooCommerce) that are easy to shop, look trustworthy and work beautifully on phones.",
    ],
    sections: [
      {
        heading: "What we build",
        bullets: [
          "New online stores, from product catalog to checkout",
          "Store redesigns for better mobile shopping and higher trust",
          "Product pages with clear photos, details, reviews and shipping info",
          "Category navigation and search that help customers find products fast",
          "Payment, shipping and tax setup",
          "Email capture, abandoned cart and marketing integrations",
        ],
      },
      {
        heading: "Choosing the right ecommerce platform",
        paragraphs: [
          "Shopify is usually the best choice for stores that want an all-in-one platform with hosting, security and payments included. WooCommerce suits businesses that already use WordPress or need more flexibility. Wix works well for smaller catalogs and businesses that want simple management.",
          "We'll help you pick the platform that fits your products, budget and plans for growth.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which ecommerce platform do you recommend?",
        a: "For most small businesses selling products online, Shopify is the simplest and most reliable. But WooCommerce and Wix are great in the right situations. We'll recommend the best fit during your free audit.",
      },
      {
        q: "Can you improve my existing online store?",
        a: "Yes. We can redesign key pages like your homepage, product pages and cart to make shopping easier, especially on mobile.",
      },
      {
        q: "How much does an online store cost?",
        a: "Our online stores start from $1,250. The final price depends on the platform, the number of products and any custom features. You get a fixed quote before work starts.",
      },
      {
        q: "How much does an ecommerce website cost?",
        a: "Our online stores start from $1,250. Across the industry, online stores usually cost about $1,500 to $10,000+ depending on the number of products and custom features, and platform fees (such as a Shopify plan) are paid on top. We give a fixed quote before work starts.",
      },
      {
        q: "How long does it take to build an online store?",
        a: "A small online store usually takes about 3 to 6 weeks. The biggest factor is how ready your product photos, descriptions and prices are.",
      },
      {
        q: "Can you add my products for me?",
        a: "Yes. We can set up your products, categories, options and shipping rules, or set up a few examples and show you how to add the rest.",
      },
      {
        q: "Will my store work well on phones?",
        a: "Yes. Most online shoppers browse on a phone, so we design product pages, the cart and checkout mobile-first and test them on phones, tablets and desktops.",
      },
    ],
    related: ["/services/shopify-website-design", "/blog/shopify-website-cost", "/blog/shopify-vs-woocommerce", "/portfolio"],
  },
  {
    path: "/services/website-redesign",
    kind: "service",
    label: "Website Redesign",
    title: "Website Redesign Services From $300 | Dandilo Digitals",
    description:
      "Website redesign from $300 for outdated or slow sites. A modern design, faster pages and clearer messaging, without losing your Google rankings. Fixed quote.",
    eyebrow: "Website Redesign",
    h1: "Website Redesign Services for Small Businesses",
    intro: [
      "In short: Dandilo Digitals redesigns existing websites from $300, with a fixed quote. We keep the content and search rankings that already work, and you approve the new design before we build it.",
      "If your website looks dated, loads slowly or isn't bringing in enquiries, it may be time for a redesign. An outdated website can make customers wonder whether you're still in business, even if you're busier than ever.",
      "We redesign websites with a modern look, clearer messaging and a structure built around turning visitors into customers, while keeping the content and search rankings that already work for you.",
    ],
    sections: [
      {
        heading: "Signs your website needs a redesign",
        bullets: [
          "It's slow to load, especially on phones",
          "It looks outdated compared to your competitors",
          "Visitors can't quickly tell what you do or how to contact you",
          "It's hard to update, so it's always out of date",
          "You're getting traffic but few calls, bookings or sales",
        ],
      },
      {
        heading: "How we approach a redesign",
        bullets: [
          "Audit your current site: what works, what doesn't and why",
          "Plan the structure and messaging around your main goal",
          "Design a modern, mobile-first layout that fits your brand",
          "Rebuild with fast, clean code on the right platform",
          "Keep your existing page addresses or redirect them, so you don't lose search rankings",
          "Launch and make sure everything works, including forms and tracking",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website redesign cost?",
        a: "Our website redesigns start from $300. The price depends on the number of pages, the platform and any new features. You get a fixed quote before work starts.",
      },
      {
        q: "Will a redesign hurt my Google rankings?",
        a: "Not if it's done carefully. We keep your important content and page addresses, and set up redirects where pages change, so search engines can follow the move.",
      },
      {
        q: "Do I have to change platforms to redesign my site?",
        a: "No. We can redesign within your current platform, or recommend a move if another platform would serve you better.",
      },
      {
        q: "How long does a website redesign take?",
        a: "Most redesigns take about 2 to 5 weeks, depending on the number of pages and how much content moves across from your current site.",
      },
      {
        q: "Can I keep my current domain and email?",
        a: "Yes. Your domain stays the same and we only change what's needed to point it at the new site, so your email keeps working.",
      },
      {
        q: "How do I know whether to redesign or start again?",
        a: "Ask for a free website audit. We'll look at your current site's design, speed, mobile experience and search setup, and tell you honestly whether a redesign or a rebuild makes more sense.",
      },
    ],
    related: ["/blog/website-redesign-cost", "/blog/website-redesign-checklist", "/blog/signs-your-website-is-losing-customers", "/contact"],
  },
  {
    path: "/services/landing-page-design",
    kind: "service",
    label: "Landing Page Design",
    title: "Landing Page Design for Ads & Campaigns | Dandilo Digitals",
    description:
      "High-converting landing page design for Facebook ads, Google Ads and product launches. Focused pages built to get more leads, calls and sign-ups.",
    eyebrow: "Landing Page Design",
    h1: "Landing Page Design That Gets More Leads",
    intro: [
      "Sending ad traffic to your homepage wastes money. A landing page is a focused page with one goal, like booking a call, requesting a quote or signing up, and nothing that distracts visitors from it.",
      "We design and build landing pages for ad campaigns, product launches and special offers, written and laid out to turn more of your visitors into leads.",
    ],
    sections: [
      {
        heading: "What makes a landing page convert",
        bullets: [
          "A headline that matches the ad or link that brought the visitor there",
          "One clear call to action, repeated through the page",
          "Benefits written in plain language, not features and jargon",
          "Proof such as reviews, results and real photos",
          "Fast loading on mobile, where most ad clicks happen",
          "Short forms that only ask for what you need",
        ],
      },
      {
        heading: "Landing pages we build",
        bullets: [
          "Google Ads and Meta (Facebook and Instagram) ad landing pages",
          "Lead generation pages for service businesses",
          "Product and launch pages",
          "Event and webinar registration pages",
          "Free offer and audit pages",
        ],
      },
      {
        heading: "Set up to measure results",
        paragraphs: [
          "Every landing page we build can be connected to your tracking tools, such as the Meta Pixel and Google Analytics, so you can see how many visitors become leads and which campaigns are worth the spend.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the landing page be added to my existing website?",
        a: "Yes. We can build landing pages on your current platform (WordPress, Shopify or Squarespace) or as a standalone page.",
      },
      {
        q: "Do you set up tracking for ads?",
        a: "Yes. We can connect your landing page to the Meta Pixel and Google Analytics so you can track leads from your campaigns.",
      },
      {
        q: "What is a landing page?",
        a: "A landing page is a single page built for one goal, like booking a call or requesting a quote. It's where visitors land after clicking an ad or a link, so it has no distractions and one clear call to action.",
      },
      {
        q: "Why not just send ad traffic to my homepage?",
        a: "A homepage has many links and messages. A landing page matches the ad the visitor clicked and gives them one next step, which usually turns more of your paid clicks into enquiries.",
      },
      {
        q: "How much does landing page design cost?",
        a: "The price depends on the length of the page, how much writing and design is needed and any tracking or form setup. We give a fixed quote before work starts. If you want a full website as well, our Starter Website starts from $300.",
      },
      {
        q: "Do I need a landing page or a full website?",
        a: "If you run ads or promote one offer, a landing page usually turns more clicks into leads. If people need to learn about your business or services, a full website is better. Many businesses start with a landing page and add pages later.",
      },
      {
        q: "How long does a landing page take?",
        a: "A single landing page usually takes about 1 to 2 weeks, as long as your offer, text and images are ready at the start.",
      },
      {
        q: "Will the landing page work on phones?",
        a: "Yes. Most ad clicks come from phones, so we design landing pages mobile-first and test them on phones, tablets and desktops.",
      },
    ],
    related: ["/services/small-business-web-design", "/blog/get-more-customers-from-your-website", "/contact"],
  },
  {
    path: "/services/squarespace-web-design",
    kind: "service",
    label: "Squarespace Web Design",
    title: "Squarespace Web Designer From $300 | Dandilo Digitals",
    description:
      "Hire a Squarespace web designer from $300 for a beautiful, easy-to-manage website. Custom Squarespace design, redesigns, online stores and booking setup.",
    eyebrow: "Squarespace Web Design",
    h1: "Squarespace Web Design for Small Businesses",
    intro: [
      "Squarespace is loved for its clean, stylish templates and how easy it is to update. But a template on its own looks like everyone else's, and many Squarespace sites aren't set up to turn visitors into enquiries.",
      "We design custom Squarespace websites that look premium, load fast and are built to bring in calls, bookings and sales, while staying simple for you to edit.",
    ],
    sections: [
      {
        heading: "Our Squarespace services",
        bullets: [
          "Custom Squarespace website design and setup",
          "Squarespace redesigns and template makeovers",
          "Squarespace Commerce online stores",
          "Booking and appointments with Squarespace Scheduling (Acuity)",
          "Custom code and CSS for features templates can't do",
          "SEO setup: page titles, descriptions, URLs and Google Search Console",
          "Moving your website to or from Squarespace",
        ],
      },
      {
        heading: "Is Squarespace right for you?",
        paragraphs: [
          "Squarespace is a great fit for photographers, creatives, restaurants, coaches and service businesses that want a beautiful site with very little upkeep. Hosting, security and updates are included.",
          "If you need lots of custom features or hundreds of pages for SEO, WordPress may suit you better, and we'll tell you honestly.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a Squarespace web designer cost?",
        a: "Our Squarespace websites start from $300. Your Squarespace plan (hosting included) is paid to Squarespace separately, so you always own your account.",
      },
      {
        q: "Can you redesign my existing Squarespace website?",
        a: "Yes. We can refresh your current Squarespace site or rebuild it on a better layout, keeping your content and settings.",
      },
      {
        q: "Will I be able to edit my Squarespace site myself?",
        a: "Yes. Squarespace is one of the easiest platforms to edit, and we show you how to update pages, products and blog posts.",
      },
      {
        q: "Is Squarespace good for SEO?",
        a: "Yes. Squarespace lets you set page titles, descriptions, headings, image alt text and clean page addresses. We set these up on every page and connect Google Search Console.",
      },
      {
        q: "Can I sell products or take bookings on Squarespace?",
        a: "Yes. Squarespace has built-in online store and appointment booking features on its higher plans. We'll set up the ones your business needs.",
      },
      {
        q: "Should I choose Squarespace or Wix?",
        a: "Both are easy to edit and suit small businesses. Squarespace is known for polished, simple designs, while Wix offers more apps and layout freedom. We work with both and will recommend the better fit.",
      },
    ],
    related: ["/services/small-business-web-design", "/services/website-redesign", "/blog/wix-vs-wordpress-vs-shopify"],
  },
  {
    path: "/services/gohighlevel-website-design",
    kind: "service",
    label: "GoHighLevel Websites & Funnels",
    title: "GoHighLevel Website & Funnel Builder | Dandilo Digitals",
    description:
      "Hire a GoHighLevel expert to build websites, sales funnels, forms, calendars and automations that capture leads and follow up for you automatically.",
    eyebrow: "GoHighLevel (HighLevel)",
    h1: "GoHighLevel Websites, Funnels and Automations",
    intro: [
      "GoHighLevel (HighLevel) puts your website, funnels, forms, calendar, CRM, email and text messages in one place. Set up properly, it captures every lead and follows up automatically, so no enquiry slips through the cracks.",
      "We build GoHighLevel websites and sales funnels and set up the automations behind them, so new leads get a reply in minutes, book calls and show up in your pipeline.",
    ],
    sections: [
      {
        heading: "Our GoHighLevel services",
        bullets: [
          "GoHighLevel websites and landing pages",
          "Sales funnels and lead-capture funnels",
          "Forms, surveys and booking calendars",
          "Workflows: instant SMS and email follow-up, reminders and nurture sequences",
          "CRM pipelines so you can see every lead and deal",
          "Review requests and missed-call text-back",
          "Connecting GoHighLevel to Facebook and Google ads, Stripe and your domain",
        ],
      },
      {
        heading: "Who GoHighLevel is for",
        paragraphs: [
          "GoHighLevel is ideal for service businesses that live on leads: contractors, med spas, dentists, coaches, real estate agents and marketing agencies. If you run ads and need every lead followed up fast, it's a strong choice.",
          "If you mainly need a beautiful brochure website, WordPress or Squarespace may be simpler. We'll recommend the best fit.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does GoHighLevel cost?",
        a: "HighLevel's own plans start at around $97 a month (check highlevel.com for current pricing) and are paid to HighLevel. Our setup of your website, funnels and automations is quoted separately as a fixed price.",
      },
      {
        q: "Can you set up my GoHighLevel account from scratch?",
        a: "Yes. We can build your website or funnel, forms, calendars, pipelines and automations, connect your domain and show you how to use it.",
      },
      {
        q: "Can you fix or improve an existing GoHighLevel setup?",
        a: "Yes. We can review your funnels and workflows, fix what's broken and improve follow-up so more leads turn into booked calls.",
      },
      {
        q: "Do you work with agencies that use HighLevel?",
        a: "Yes. We can build funnels, websites and snapshots for agencies using HighLevel's white-label platform.",
      },
      {
        q: "Can GoHighLevel replace my current website?",
        a: "Yes, for many service businesses. HighLevel can host your website, forms and booking calendar in one place. If you need a large blog or online store, we may suggest keeping a separate website and connecting it to HighLevel.",
      },
      {
        q: "Will my leads go straight into GoHighLevel?",
        a: "Yes. Forms, calendar bookings and chat enquiries on your site go straight into your HighLevel contacts and pipeline, so your follow-up texts and emails can start automatically.",
      },
    ],
    related: ["/services/landing-page-design", "/services/small-business-web-design", "/blog/get-more-customers-from-your-website"],
  },
  {
    path: "/services/website-maintenance",
    kind: "service",
    label: "Website Maintenance & Care Plans",
    title: "Website Maintenance Packages From $99/Month | Dandilo Digitals",
    description:
      "Website maintenance from $99 a month: updates, backups, security monitoring, speed checks and small changes for WordPress, Shopify, Squarespace and custom sites.",
    eyebrow: "Website Maintenance",
    h1: "Website Maintenance and Care Plans for Small Businesses",
    intro: [
      "A website isn't finished on launch day. Plugins need updating, backups need checking, security threats change and your content goes out of date. Left alone, sites slow down, break or get hacked, usually at the worst possible time.",
      "Our website care plans keep your site fast, secure and up to date, so you can focus on running your business. One monthly price, no surprises.",
    ],
    sections: [
      {
        heading: "What's included in a care plan",
        bullets: [
          "Software, theme and plugin updates, tested so nothing breaks",
          "Regular backups you can restore if anything goes wrong",
          "Security monitoring and malware checks",
          "Uptime monitoring, so we know quickly if your site goes down",
          "Speed checks and fixes to keep pages loading fast",
          "Small content changes each month: text, images, prices and opening hours",
          "Priority support by email or WhatsApp",
        ],
      },
      {
        heading: "Platforms we maintain",
        paragraphs: [
          "We look after WordPress and WooCommerce, Shopify, Squarespace, GoHighLevel and custom-coded websites (React, Next.js, Laravel and more), including sites we didn't build. We start with a quick health check and fix anything urgent.",
        ],
      },
      {
        heading: "Why maintenance matters",
        bullets: [
          "Out-of-date plugins are one of the most common ways small business sites get hacked",
          "Slow sites lose visitors and rank lower on Google",
          "Broken forms mean lost enquiries you never hear about",
          "Fresh, accurate content builds trust with customers",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does website maintenance cost?",
        a: "Our care plans start from $99 a month (about £78 or CA$137). Larger or busier sites, like online stores, may need a bigger plan. You get a fixed monthly price.",
      },
      {
        q: "Can you maintain a website you didn't build?",
        a: "Yes. We start with a health check, fix anything urgent, then keep it updated, backed up and secure every month.",
      },
      {
        q: "Is there a contract?",
        a: "No long contract. Care plans run month to month, and you can cancel any time.",
      },
      {
        q: "What's included in a care plan?",
        a: "Updates, backups, security monitoring, speed checks and small changes to your site, for a fixed monthly price.",
      },
      {
        q: "Which platforms do you maintain?",
        a: "WordPress and WooCommerce, Shopify, Squarespace, GoHighLevel and custom-coded websites built with React, Next.js, Laravel and more.",
      },
      {
        q: "What happens first when I sign up?",
        a: "We start with a quick health check of your site and fix anything urgent, then keep it maintained every month.",
      },
      {
        q: "How much does website maintenance cost per month?",
        a: "Our care plan starts from $99 a month for updates, backups, security monitoring and small content changes. Larger sites, online stores or more monthly changes are quoted separately.",
      },
      {
        q: "Do I really need website maintenance?",
        a: "If your site runs on WordPress or uses plugins and apps, yes: updates fix security holes and keep things working. On Wix or Squarespace the platform handles updates, but you still need someone to keep content, forms and SEO in good shape.",
      },
    ],
    related: ["/blog/small-business-website-security", "/blog/do-i-need-website-maintenance", "/blog/why-is-my-website-slow", "/blog/small-business-website-hosting-and-email", "/pricing", "/services/wordpress-web-design"],
  },
  {
    path: "/services/bespoke-web-design",
    kind: "service",
    label: "Bespoke & Custom Web Design",
    title: "Bespoke Web Design From $899 | Custom Websites | Dandilo",
    description:
      "Bespoke web design from $899, built around your brand and customers, not a template. Custom websites on WordPress, Shopify or fully custom code.",
    eyebrow: "Bespoke Web Design",
    h1: "Bespoke, Custom Web Design Built Around Your Business",
    intro: [
      "Templates are quick, but they make your business look like everyone else's. A bespoke website is designed from scratch around your brand, your services and how your customers decide to buy.",
      "We design and build custom websites that look premium, load fast and are planned to turn visitors into enquiries, at prices that work for small businesses.",
    ],
    sections: [
      {
        heading: "What makes a website bespoke",
        bullets: [
          "A custom design based on your brand, not a pre-made theme",
          "Page structure and copy planned around what your customers need to know",
          "Layouts designed for mobile first, then desktop",
          "Custom features where you need them: booking, quotes, calculators, portals",
          "Built on the right platform for you: WordPress, Shopify, Squarespace or custom code",
        ],
      },
      {
        heading: "Our bespoke design process",
        bullets: [
          "Discovery: your goals, customers and competitors",
          "Sitemap and wireframes: what goes on each page",
          "Design: a custom look you approve before we build",
          "Build: fast, accessible and SEO-ready",
          "Launch and care: training, support and maintenance",
        ],
      },
      {
        heading: "Bespoke doesn't have to mean expensive",
        paragraphs: [
          "Many agencies charge £10,000 or $15,000+ for a bespoke website. Because we're a lean remote team, our custom websites start from $899, with fully custom-coded builds from $2,500. You get a fixed quote before work starts.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between bespoke and template web design?",
        a: "A template website starts from a pre-made design that other businesses also use. A bespoke website is designed specifically for your business, so it looks unique and is planned around your customers.",
      },
      {
        q: "How long does a bespoke website take?",
        a: "Most bespoke small business websites take 3 to 6 weeks, depending on the number of pages, features and how quickly content is ready.",
      },
      {
        q: "Can I still edit a custom website myself?",
        a: "Yes. We build on platforms with easy editing, or add a simple content manager to custom-coded sites, and show you how to use it.",
      },
      {
        q: "How much does a bespoke website cost?",
        a: "Our custom websites start from $899, and fully custom-coded builds start from $2,500. You get a fixed quote before work starts.",
      },
      {
        q: "Which platform will my bespoke website be built on?",
        a: "It depends on what you need. We build bespoke designs on WordPress and Shopify, or in custom code when you need features those platforms can't handle well. We'll explain our recommendation.",
      },
      {
        q: "Will I own my bespoke website?",
        a: "Yes. You own your website and everything we build for it.",
      },
    ],
    related: ["/services/small-business-web-design", "/blog/web-designer-vs-web-developer", "/blog/choose-tech-stack-nextjs-laravel-django-nestjs", "/pricing"],
  },
];
