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
    related: ["/services/ai-automation", "/services/web-app-development", "/blog/ai-chatbot-for-small-business-website", "/blog/ai-website-builder-vs-web-developer", "/services/full-stack-web-development", "/services/custom-crm-development", "/services/custom-dashboard-development", "/blog/custom-web-app-cost", "/pricing"],
  },
  {
    path: "/services/ai-automation",
    kind: "service",
    label: "AI Automation for Small Business",
    title: "AI Automation Services for Small Businesses | Dandilo Digitals",
    description:
      "AI automation for small businesses: lead follow-up, email sorting, quotes, invoices and reports that run on their own, connected to the tools you already use.",
    eyebrow: "AI Automation",
    h1: "AI Automation for Small Businesses: Save Hours Every Week",
    intro: [
      "In short: AI automation means letting software handle the repetitive work in your business, such as replying to new enquiries, sorting emails, creating quotes and invoices, updating your CRM and sending reports, with AI reading and writing the parts that used to need a person. Dandilo Digitals builds these automations around the tools you already use, with a person approving anything important. Small automations get a fixed quote after a free call, custom AI systems start from $2,500, and you own everything we build.",
      "Most small businesses lose hours every week copying details between emails, forms, spreadsheets and apps. The best first automation is usually the boring task your team repeats most often.",
    ],
    sections: [
      {
        heading: "What can a small business automate with AI?",
        bullets: [
          "Lead follow-up: every website or social media enquiry gets an instant, personal reply and lands in your CRM with a next step",
          "Email and message sorting: AI reads incoming email, tags it (sales, support, invoice, spam) and drafts a reply for you to approve",
          "Quotes and proposals: turn a form or call notes into a draft quote in your template",
          "Invoices and receipts: pull the details out of PDFs and emails and send them to your accounting software",
          "Booking and reminders: confirmations, reminders and follow-ups for appointments, with fewer no-shows",
          "Reports: a weekly summary of sales, leads and bookings written in plain English and emailed to you",
          "Reviews: ask happy customers for a review at the right moment and flag unhappy ones to you first",
          "Content: first drafts of product descriptions, social posts or newsletters, checked by a person before they go out",
        ],
      },
      {
        heading: "How do you build AI automations?",
        paragraphs: [
          "For simple jobs we use automation platforms such as Zapier, Make or n8n to connect the tools you already have, like Gmail or Outlook, Google Sheets, your CRM, Stripe, Shopify or your booking system. When a job needs more, such as your own data, custom rules or higher volumes, we build it as part of a full stack app with React, NestJS and a PostgreSQL database, connected to AI models from OpenAI, Anthropic Claude or Google Gemini through their official APIs.",
          "Every automation has limits and checks: a person approves anything that goes to a customer or moves money, everything is logged so you can see what happened, and spending caps keep AI costs predictable.",
        ],
      },
      {
        heading: "Example: the automations in our own CRM",
        paragraphs: [
          "Our agency runs on a CRM we built ourselves. When someone sends an enquiry from our website, it creates the lead and contact, alerts the team, sends the customer an automatic reply, opens a conversation in the inbox, separates sales pitches from real enquiries and adds the lead to our monthly report, all without anyone touching it. We build the same kind of automation for clients, designed around their business.",
        ],
      },
      {
        heading: "Which task should I automate first?",
        bullets: [
          "Pick a task that happens often, at least several times a week",
          "Choose one that follows the same steps each time",
          "Start where a delay costs you money, such as replying to new leads",
          "Count the time it takes now, so you can see what the automation saves",
          "Leave judgement calls, like pricing exceptions or complaints, with a person",
        ],
      },
      {
        heading: "What does AI automation cost?",
        paragraphs: [
          "Small automations that connect two or three tools get a fixed quote after a free call. Custom AI systems with their own database, dashboard or customer-facing features start from $2,500. Automation platforms and AI providers bill their usage fees to you directly, and we estimate those with you before we build. Our Care Plan, from $99 a month, keeps automations running when the tools they connect to change.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is AI automation for small business?",
        a: "It's using software and AI to handle repetitive tasks, such as replying to enquiries, sorting email, creating quotes and sending reports, so your team spends less time on admin and more on customers.",
      },
      {
        q: "How much does AI automation cost for a small business?",
        a: "Small automations get a fixed quote after a free call. Custom AI systems with Dandilo Digitals start from $2,500. Platform and AI usage fees are billed to you by the providers and are estimated before we start.",
      },
      {
        q: "Do I need to change the tools I use?",
        a: "Usually not. We connect the tools you already have, such as Gmail, Outlook, Google Sheets, your CRM, Stripe, Shopify or your booking system, as long as they offer an integration or API.",
      },
      {
        q: "Zapier, Make or n8n: which is best?",
        a: "Zapier is the easiest and has the most integrations, Make handles more complex flows for less, and n8n can be self-hosted for more control. We recommend one based on your tools, volume and budget.",
      },
      {
        q: "Will AI send things to my customers without me checking?",
        a: "Only if you want it to. For anything important, such as quotes, refunds or complaints, the AI drafts and a person approves before it goes out.",
      },
      {
        q: "Is my business data safe?",
        a: "We send AI only the information a task needs, keep your data in your own accounts and use business API settings that don't use your data to train public models. For UK and European businesses we plan for GDPR from the start.",
      },
    ],
    related: ["/services/ai-web-development", "/services/api-integration", "/blog/ai-chatbot-for-small-business-website", "/services/custom-crm-development", "/services/custom-dashboard-development", "/services/web-app-development", "/pricing"],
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
    related: ["/services/saas-mvp-development", "/blog/web-app-vs-mobile-app", "/services/api-integration", "/services/ai-web-development", "/services/mobile-app-development", "/services/custom-crm-development", "/services/custom-dashboard-development", "/services/full-stack-web-development", "/blog/custom-web-app-cost", "/blog/how-long-does-it-take-to-build-a-web-app"],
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
    related: ["/blog/mobile-app-development-cost", "/blog/web-app-vs-mobile-app", "/services/web-app-development", "/services/ai-web-development", "/services/full-stack-web-development", "/blog/custom-web-app-cost", "/pricing"],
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
      {
        q: "What do I need to give you to get started?",
        a: "Your business name, what you sell or do, any logo and photos you have, and a few examples of websites you like. Don't worry if you don't have all of it: we can help you put the text together, and a free prototype shows you the direction before you commit. Our guide on what to prepare before a website is built has a full checklist.",
      },
      {
        q: "Are domain and email included in the price?",
        a: "Our prices cover design and building the website. A domain name usually costs about $10 to $20 a year and is registered in your name, and a business email address is usually a few dollars a month per person through Google Workspace or Microsoft 365. We tell you exactly what you'll pay, and to whom, in your written quote.",
      },
      {
        q: "How do I hire a web designer for my small business?",
        a: "Look at their past work, ask for a fixed written quote that says what is and isn't included, and check that you will own your domain and website. Ask who does the work and how long it takes. We work remotely with small businesses in the US, UK and Canada, and you approve a design before we build. Our guide to hiring a web designer remotely has a full checklist.",
      },
      {
        q: "Is it worth paying someone to build my website?",
        a: "Often yes, if the site is how customers find and trust you, because a designer saves you time and avoids common mistakes with speed, mobile layout and search. A DIY builder can be enough for a very simple site. Our guide on whether you need a website helps you decide, and our Starter Website from $300 is a low-cost way to have it done properly.",
      },
    ],
    related: ["/services/website-redesign", "/blog/how-to-hire-a-web-designer-remotely", "/blog/do-i-need-a-website-for-my-business", "/services/small-business-seo", "/blog/what-to-prepare-before-building-a-website", "/blog/small-business-website-examples", "/blog/website-builder-vs-web-designer", "/blog/small-business-website-cost"],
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
      {
        q: "How much does WordPress cost to run each month?",
        a: "Our build prices start from $300 for a starter site and $899 for a business site. After launch you pay for hosting, from a few dollars a month for basic shared hosting to about $20 to $50 a month for managed hosting, plus a domain at about $10 to $20 a year and any paid plugins. Our Care Plan is optional, from $99 a month.",
      },
      {
        q: "Is WordPress or a custom-coded website better for my business?",
        a: "WordPress suits most small businesses that want to edit their own pages, publish blog posts and rank in search. A custom-coded site makes more sense when you need logins, dashboards or features WordPress can't handle well. We give you an honest recommendation before you commit.",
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
      {
        q: "How much does Shopify cost per month on top of the design?",
        a: "Shopify's own plans start at roughly $39 a month for Basic, with apps and payment fees on each sale on top. Prices change, so check Shopify's pricing page before you sign up. Our Online Store price from $1,250 is a one-off design and setup fee, and the Care Plan is $99 a month if you want us to keep it updated. Our guide to whether Shopify is worth it has the full monthly breakdown.",
      },
      {
        q: "What do I need to have ready before you start my Shopify store?",
        a: "Product names, descriptions, prices and photos, your logo and brand colours, and your shipping and returns policies. If some of it isn't ready, tell us and we'll work out what to do first. You don't need a Shopify account before we start; we can help you set one up in your name.",
      },
    ],
    related: ["/blog/shopify-store-not-getting-sales", "/blog/shopify-website-cost", "/services/ecommerce-web-design", "/blog/shopify-vs-woocommerce", "/blog/is-shopify-worth-it", "/portfolio"],
  },
  {
    path: "/services/ecommerce-web-design",
    kind: "service",
    label: "Ecommerce Web Design",
    title: "Ecommerce Web Design From $1,250 | Dandilo Digitals",
    description:
      "Online stores from $1,250 on Shopify and WooCommerce. Clear product pages, payments and shipping set up, and a simple checkout that turns browsers into buyers.",
    eyebrow: "Ecommerce Web Design",
    h1: "Ecommerce Web Design That Turns Browsers Into Buyers",
    intro: [
      "In short: Dandilo Digitals builds online stores on Shopify and WooCommerce from $1,250 (Online Store), with a fixed quote and a design you approve before we build.",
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
          "SEO, AEO and GEO built in from launch, so Google and AI assistants can find and recommend your products",
        ],
      },
      {
        heading: "Choosing the right ecommerce platform",
        paragraphs: [
          "Shopify is usually the best choice for stores that want an all-in-one platform with hosting, security and payments included. WooCommerce suits businesses that already use WordPress or need more flexibility. For a small catalog, Squarespace can also work well.",
          "We'll help you pick the platform that fits your products, budget and plans for growth.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which ecommerce platform do you recommend?",
        a: "For most small businesses selling products online, Shopify is the simplest and most reliable. But WooCommerce is great in the right situations. We'll recommend the best fit during your free audit.",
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
    related: ["/services/shopify-website-design", "/services/ecommerce-seo", "/services/ecommerce-geo", "/blog/shopify-website-cost", "/blog/shopify-vs-woocommerce", "/portfolio"],
  },
  {
    path: "/services/small-business-seo",
    kind: "service",
    label: "SEO for Small Business",
    title: "SEO Services for Small Businesses: Google, Maps and AI | Dandilo Digitals",
    description:
      "SEO services for small businesses: rank on Google and Maps, show up in AI Overviews and get recommended by ChatGPT. SEO Setup from $600 with a fixed quote.",
    eyebrow: "SEO, AEO & GEO",
    h1: "SEO Services for Small Businesses: Get Found on Google, Maps and AI",
    intro: [
      "In short: Dandilo Digitals helps small businesses get found by customers who are searching right now, on Google, on Google Maps and in AI assistants like ChatGPT, Gemini and Copilot. We fix your website's technical problems, write your service pages around what customers search for, set up your Google Business Profile, Search Console and Analytics, and make your business easy for AI to understand and recommend. Our SEO Setup starts from $600 with a fixed quote, and we work remotely with businesses in the US, UK, Canada, Europe and worldwide.",
      "Most small business websites don't rank because of a few fixable problems: one page trying to cover every service, no location or service keywords, a slow site on phones, an incomplete Google Business Profile and few reviews. Fixing those is where we start.",
    ],
    sections: [
      {
        heading: "What does small business SEO include?",
        bullets: [
          "Keyword research: the words your customers type, by service and by town or region",
          "A page for each main service, written to answer what customers want to know, with clear prices or price ranges where you can",
          "Technical fixes: speed on phones, broken links, duplicate pages, indexing and sitemaps",
          "Google Business Profile setup and tidy-up: categories, services, photos, hours and a simple plan for getting reviews",
          "Structured data (schema) for your business, services, reviews and FAQs",
          "Google Search Console and Analytics, so you can see which searches bring enquiries",
          "Bing Webmaster Tools, because Bing results feed ChatGPT search and Microsoft Copilot",
        ],
      },
      {
        heading: "SEO, AEO and GEO: what's the difference?",
        bullets: [
          "SEO (search engine optimisation): ranking in Google and Bing results and on Google Maps",
          "AEO (answer engine optimisation): being the direct answer in Google's AI Overviews, featured snippets and voice search, by answering questions clearly on your pages",
          "GEO (generative engine optimisation): being recommended by AI assistants like ChatGPT, Gemini, Copilot and Perplexity, which depends on clear facts about your business and on reviews and mentions on other sites",
        ],
        paragraphs: [
          "They share the same foundations, so we plan all three together instead of selling them as separate packages.",
        ],
      },
      {
        heading: "How long does SEO take for a small business?",
        paragraphs: [
          "Technical fixes and a complete Google Business Profile can make a difference within weeks. Ranking for competitive searches usually takes three to six months or more, depending on your area, your competitors and how much your site needs. Anyone who guarantees a #1 ranking or a place in ChatGPT's answers is guessing, and we won't.",
        ],
      },
      {
        heading: "What you get from us",
        bullets: [
          "A free audit first, with the problems listed in plain English",
          "A fixed quote before any work starts",
          "Changes made on your own website and accounts, which you keep",
          "A simple monthly check of what's improved, in Search Console and in AI assistants",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does SEO cost for a small business?",
        a: "Our SEO Setup starts from $600 and covers keyword research, on-page SEO for your key pages, Search Console and Analytics, and Google Merchant Center for stores. Ongoing monthly work is quoted after a free audit.",
      },
      {
        q: "Do you do local SEO and Google Maps?",
        a: "Yes. We set up and tidy your Google Business Profile, make your name, address and phone consistent across the web, build service and area pages and help you get more reviews.",
      },
      {
        q: "Can you get my business recommended by ChatGPT?",
        a: "No one can guarantee it. We make your business easy for AI assistants to find and describe correctly, make sure Bing as well as Google indexes your site, and help you earn the reviews and mentions they rely on.",
      },
      {
        q: "Do I need a new website for SEO?",
        a: "Not always. Many sites can be fixed. If yours is very slow, hard to edit or built on a platform that limits SEO, we'll tell you honestly and quote both options.",
      },
      {
        q: "Should I blog for SEO?",
        a: "Only after your service pages and Google Business Profile are in good shape. Useful guides that answer customers' questions then help with Google, AI Overviews and AI assistants.",
      },
      {
        q: "Do you work with businesses outside the US?",
        a: "Yes. We're a remote team working with small businesses in the US, UK, Canada, Europe and worldwide, and we research keywords for the country and language you sell in.",
      },
    ],
    related: ["/blog/how-to-get-recommended-by-chatgpt", "/services/ecommerce-seo", "/services/ecommerce-geo", "/blog/seo-aeo-geo-for-online-stores", "/services/small-business-web-design", "/services/website-redesign", "/pricing"],
  },
  {
    path: "/services/ecommerce-seo",
    kind: "service",
    label: "Ecommerce SEO",
    title: "Ecommerce SEO for Shopify and WooCommerce Stores | Dandilo Digitals",
    description:
      "Ecommerce SEO for online store owners: product and category pages, technical fixes, product schema and Google Merchant Center. SEO Setup from $600.",
    eyebrow: "Ecommerce SEO",
    h1: "Ecommerce SEO That Brings Shoppers to Your Products",
    intro: [
      "In short: Dandilo Digitals helps online store owners get found on Google for the products they sell. We fix the technical problems that hold stores back, rewrite product and category pages around what shoppers search for, add product structured data and set up Google Merchant Center so your products can show in free Shopping listings. Our SEO Setup starts from $600, you get a fixed quote after a free audit, and we work with Shopify and WooCommerce stores worldwide.",
      "Most stores lose search traffic to the same handful of problems: product pages copied from the supplier, category pages with no text, duplicate URLs from filters and variants, and slow pages on phones. Fixing those is usually worth more than any amount of blogging.",
    ],
    sections: [
      {
        heading: "What does ecommerce SEO include?",
        bullets: [
          "Keyword research for products and categories: the exact words shoppers type, including model numbers, sizes and \"best\" and \"near me\" searches",
          "Category (collection) pages written to rank, with helpful intros, filters that don't create duplicate pages and clear internal links",
          "Product pages with unique titles, descriptions, image alt text and answers to common questions, instead of the manufacturer's copy",
          "Technical SEO: crawl errors, duplicate and thin pages, canonical tags, redirects for old products, sitemaps and page speed on phones",
          "Product structured data (schema) for price, stock, reviews, shipping and returns, so Google can show rich results",
          "Google Merchant Center setup and product feed fixes, for free listings in Google Shopping",
          "Google Search Console and Analytics set up, so you can see which searches bring sales",
        ],
      },
      {
        heading: "Shopify and WooCommerce SEO",
        paragraphs: [
          "Shopify handles a lot for you, but it also creates duplicate product URLs inside collections, fixed URL folders like /products/ and /collections/, and themes whose markup varies in quality. WooCommerce gives more control but depends on the right plugins, a fast host and careful settings. We know the quirks of both and fix them without breaking your store.",
        ],
      },
      {
        heading: "How long does ecommerce SEO take to work?",
        paragraphs: [
          "Technical fixes and Merchant Center listings can show results within weeks. Rankings for competitive product and category searches usually take three to six months or more, depending on your competition and how much work the store needs. Nobody can honestly guarantee a #1 ranking, and we won't.",
        ],
      },
      {
        heading: "SEO, AEO and GEO: how they fit together",
        paragraphs: [
          "SEO gets your store ranking in Google's normal results. AEO (answer engine optimisation) makes your pages the source for direct answers, such as Google's AI Overviews and featured snippets. GEO (generative engine optimisation) helps AI assistants like ChatGPT, Gemini, Copilot and Perplexity recommend your products. They build on the same foundations, so we plan all three together.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does ecommerce SEO cost?",
        a: "Our SEO Setup starts from $600 and covers keyword research, on-page SEO for your key pages, Search Console and Analytics, and Google Merchant Center. Larger catalogues and ongoing monthly work are quoted after a free audit.",
      },
      {
        q: "Do you do SEO for Shopify stores?",
        a: "Yes. We fix Shopify's duplicate URL and theme issues, write collection and product pages, check product schema and connect your store to Google Merchant Center.",
      },
      {
        q: "Should I write a blog for my online store?",
        a: "Only after the product and category pages are in good shape. Buying guides and comparisons can help, but the pages that make money usually need the work first.",
      },
      {
        q: "Can you fix product descriptions copied from the supplier?",
        a: "Yes. We rewrite your best-selling and highest-value products first, with unique descriptions that answer what shoppers want to know, then give you a template for the rest.",
      },
      {
        q: "Will SEO show my products in Google Shopping?",
        a: "Free product listings in Google Shopping come from Google Merchant Center, which is included in our SEO Setup. Paid Shopping ads are a separate service.",
      },
      {
        q: "Do you guarantee rankings?",
        a: "No. No honest agency can, because Google decides. We tell you what we'll do, show you the results in Search Console and focus on the searches that bring sales.",
      },
    ],
    related: ["/blog/shopify-store-not-getting-sales", "/services/small-business-seo", "/services/ecommerce-aeo", "/services/ecommerce-geo", "/blog/seo-aeo-geo-for-online-stores", "/services/ecommerce-web-design", "/services/shopify-website-design", "/pricing"],
  },
  {
    path: "/services/ecommerce-aeo",
    kind: "service",
    label: "Ecommerce AEO",
    title: "AEO for Online Stores: Answer Engine Optimisation | Dandilo Digitals",
    description:
      "Answer engine optimisation for online stores: make your product and category pages the answer in Google AI Overviews, featured snippets and voice search.",
    eyebrow: "Answer Engine Optimisation",
    h1: "AEO for Online Stores: Be the Answer Shoppers See First",
    intro: [
      "In short: AEO (answer engine optimisation) means shaping your store's pages so search engines can lift a clear answer from them, in Google's AI Overviews, featured snippets, \"People also ask\" boxes and voice assistants. For an online store, that means product and category pages that answer shoppers' real questions in plain language, backed by structured data. Dandilo Digitals does this as part of our SEO Setup, from $600, with a fixed quote after a free audit.",
      "More and more searches end with an answer on the results page. If that answer comes from your store, you get the trust and often the click. If it comes from a competitor or a marketplace, you don't.",
    ],
    sections: [
      {
        heading: "What does AEO for an online store involve?",
        bullets: [
          "Finding the questions shoppers ask before buying: sizing, materials, compatibility, delivery times, returns and \"which one is best for…\"",
          "Answer-first copy: a short, direct answer at the top of category pages and buying guides, then the detail",
          "Product FAQs on each key product page, written from real customer questions and support emails",
          "Structured data: Product, Offer, review, shipping and return policy markup, plus FAQ and breadcrumb markup where it fits",
          "Comparison and \"best for\" content that helps shoppers choose between your own products",
          "Clear, consistent facts everywhere: prices, stock, delivery and return policy the same on every page and in your Merchant Center feed",
        ],
      },
      {
        heading: "Why does AEO matter for ecommerce?",
        paragraphs: [
          "Google's AI Overviews and AI Mode summarise answers from pages they trust and pull product details from Google's Shopping data. Voice assistants read out a single answer. In both cases there's only room for one or two sources, so pages that answer clearly and carry correct structured data have a real advantage over pages that bury the answer under marketing copy.",
        ],
      },
      {
        heading: "AEO vs SEO",
        paragraphs: [
          "SEO is about ranking in the list of results. AEO is about being the answer itself. They share the same foundations, a fast, crawlable site with useful content, so AEO is best added on top of solid ecommerce SEO rather than instead of it.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is AEO in ecommerce?",
        a: "AEO, or answer engine optimisation, is making your store's pages easy for search engines and AI to quote as a direct answer, for example in Google's AI Overviews, featured snippets and voice search.",
      },
      {
        q: "Is AEO different from SEO?",
        a: "It builds on SEO. SEO helps you rank in the results; AEO helps your page become the answer shown above or instead of them. Most of the work, like clear content and structured data, helps both.",
      },
      {
        q: "Do product FAQs help with AEO?",
        a: "Yes, when they answer real questions shoppers ask, such as sizing, compatibility or delivery. They give search engines short, clear answers to show, and they also reduce returns and support emails.",
      },
      {
        q: "Does my Shopify theme already have the right schema?",
        a: "Many themes include basic product markup, but it's often missing reviews, shipping or return details, or it conflicts with an app. We test your pages and fill the gaps.",
      },
      {
        q: "How much does AEO cost?",
        a: "AEO is part of our SEO Setup, from $600. Stores that need many product FAQs or guides written get a fixed quote after a free audit.",
      },
      {
        q: "How do I know if AEO is working?",
        a: "We track the questions you're targeting, whether your pages appear in AI Overviews and featured snippets for them, and the clicks they bring in Google Search Console.",
      },
    ],
    related: ["/services/ecommerce-seo", "/services/ecommerce-geo", "/blog/seo-aeo-geo-for-online-stores", "/services/ecommerce-web-design", "/pricing"],
  },
  {
    path: "/services/ecommerce-geo",
    kind: "service",
    label: "Ecommerce GEO",
    title: "Ecommerce GEO: Get Recommended by ChatGPT and AI | Dandilo Digitals",
    description:
      "Generative engine optimisation for ecommerce: help ChatGPT, Gemini, Copilot and Perplexity find, trust and recommend your store and products.",
    eyebrow: "Generative Engine Optimisation",
    h1: "GEO for Online Stores: Get Your Products Recommended by AI",
    intro: [
      "In short: GEO (generative engine optimisation) is the work that makes AI assistants like ChatGPT, Google Gemini, Microsoft Copilot and Perplexity more likely to mention and recommend your store when shoppers ask them what to buy. It combines clean product data and feeds, pages AI can read and quote, and trust signals from outside your site such as reviews and mentions. Dandilo Digitals starts it with our SEO Setup, from $600, with a fixed quote after a free audit.",
      "Shoppers now ask AI assistants questions like \"what's the best waterproof hiking boot under $150?\" and get a short list of products back. If your store isn't in the data those assistants use, you're not on the list.",
    ],
    sections: [
      {
        heading: "Where do AI assistants get product recommendations?",
        bullets: [
          "Search indexes: ChatGPT search and Copilot draw heavily on Bing, and Gemini and Google's AI Mode on Google, so being indexed and well-ranked in both matters",
          "Product data: Google uses Merchant Center feeds, Microsoft has its own Merchant Center, and ChatGPT and Perplexity show shopping results built from merchant and web product data",
          "Reviews and mentions: review sites, marketplaces, Reddit, YouTube, \"best of\" articles and press about your brand",
          "Your own pages: clear product facts, comparisons and answers that an AI can quote accurately",
        ],
      },
      {
        heading: "What does ecommerce GEO include?",
        bullets: [
          "An AI visibility check: we ask ChatGPT, Gemini, Copilot and Perplexity the questions your customers ask and record who gets recommended",
          "Google and Microsoft Merchant Center feeds set up and cleaned up: titles, attributes, GTINs, prices, stock and images",
          "Bing Webmaster Tools and Google Search Console, so both indexes can crawl every product",
          "Product and category pages rewritten with specific, quotable facts: materials, sizes, use cases and who each product is for",
          "Structured data and an llms.txt file that describe your store, policies and best sellers in plain language",
          "A plan to earn reviews and mentions: review requests after purchase, listings on relevant comparison sites and outreach to niche publications",
        ],
      },
      {
        heading: "What GEO can and can't do",
        paragraphs: [
          "No one controls what an AI assistant says, and anyone promising guaranteed ChatGPT placement is guessing. What you can control is whether the assistants can find your products, understand them correctly and see other people vouching for them. We repeat the AI visibility check every month so you can see what's changing.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is GEO for ecommerce?",
        a: "GEO, or generative engine optimisation, is improving your product data, pages and reputation so AI assistants like ChatGPT, Gemini, Copilot and Perplexity are more likely to recommend your store and products.",
      },
      {
        q: "How do I get my products to show up in ChatGPT?",
        a: "Make sure your store is indexed by Bing as well as Google, keep your product data complete and consistent, make product pages specific and easy to quote, and build reviews and mentions on other sites. OpenAI also accepts product feeds from merchants.",
      },
      {
        q: "Is GEO different from AEO?",
        a: "They overlap. AEO focuses on being the direct answer in search results like Google's AI Overviews. GEO focuses on being recommended inside AI chat assistants, which also depends on reviews and mentions beyond your own site.",
      },
      {
        q: "Do I still need SEO if I do GEO?",
        a: "Yes. AI assistants lean on search indexes and on the same signals SEO builds, so good ecommerce SEO is the foundation for GEO.",
      },
      {
        q: "How much does GEO cost?",
        a: "We start with our SEO Setup, from $600, which includes the AI visibility check and Merchant Center work. Ongoing monthly GEO work is quoted after a free audit.",
      },
      {
        q: "How long before AI assistants mention my store?",
        a: "It varies. Feed and indexing fixes can show up within weeks, while reviews and mentions build over months. We track it monthly so you can see the trend.",
      },
    ],
    related: ["/services/ecommerce-seo", "/services/ecommerce-aeo", "/blog/seo-aeo-geo-for-online-stores", "/services/ai-web-development", "/services/shopify-website-design", "/pricing"],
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
      {
        q: "Will my website go offline while you redesign it?",
        a: "No. We build the new design separately and show it to you for approval, while your current site stays live. We only switch over once you are happy with it, and we check the main pages, forms and redirects straight after launch.",
      },
      {
        q: "What do I need to give you to start a redesign?",
        a: "Access to your current website and domain, your logo and brand colours if you have them, and a short list of what works and what doesn't. Our guide to what to prepare before your website is built has the full checklist, and we can help you find any logins you have lost.",
      },
    ],
    related: ["/blog/website-redesign-cost", "/blog/what-to-prepare-before-building-a-website", "/blog/website-redesign-checklist", "/blog/signs-your-website-is-losing-customers", "/contact"],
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
