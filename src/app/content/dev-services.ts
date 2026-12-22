// Full stack development pages: one hub page plus a page per skill people search for
// (frontend, backend, Next.js, NestJS, Laravel, Django, Express.js, TypeScript, Python, Tailwind CSS, Bootstrap)
// and one for larger businesses. Each targets "hire / company / services" searches.
import type { ContentPageData } from "./types";

const STACK_LINKS = [
  "/services/frontend-development",
  "/services/backend-development",
  "/services/nextjs-development",
  "/services/nestjs-development",
  "/services/laravel-development",
  "/services/django-development",
  "/services/expressjs-development",
  "/services/typescript-development",
  "/services/python-development",
  "/services/tailwind-css-development",
  "/services/bootstrap-development",
  "/services/enterprise-web-development",
];

export const devPages: ContentPageData[] = [
  {
    path: "/services/full-stack-web-development",
    kind: "service",
    label: "Full Stack Web Development",
    title: "Full Stack Web Development Services | Dandilo Digitals",
    description:
      "Hire a full stack development team for frontend and backend: React, Next.js, NestJS, Express, Laravel, Django, TypeScript, Python, PHP and MySQL.",
    eyebrow: "Full Stack Development",
    h1: "Full Stack Web Development: Frontend and Backend, Built Together",
    intro: [
      "In short: Dandilo Digitals builds full stack web apps, portals, dashboards and booking systems, both the screens your users see and the servers, database and logins behind them. Custom development starts from $2,500 with a fixed quote after we scope it, and you own the code.",
      "Some projects need more than a website builder: a customer portal, a booking system, a dashboard, an internal tool or a web app with logins and payments. That takes a full stack team, people who build both what your users see (the frontend) and the servers, databases and APIs behind it (the backend).",
      "Dandilo Digitals is a full stack web development agency. We design and build the whole thing, from the first screen to the database, so you deal with one team and get one product that works.",
    ],
    sections: [
      {
        heading: "Our full stack technology",
        bullets: [
          "Frontend: React, Next.js, TypeScript, JavaScript and Tailwind CSS",
          "Backend: Node.js with NestJS and Express.js, PHP with Laravel, Python with Django",
          "Databases: MySQL and PostgreSQL, with Prisma and Eloquent ORMs",
          "APIs: REST APIs, webhooks and third-party integrations (Stripe, Google, Meta, CRMs)",
          "Logins and security: user accounts, roles, two-step login and secure data handling",
          "Hosting and deployment: Vercel, cloud servers and managed databases",
        ],
      },
      {
        heading: "What we build",
        bullets: [
          "Custom web applications and SaaS products",
          "Client portals and member areas",
          "Admin dashboards and CRMs",
          "Booking, quoting and ordering systems",
          "APIs and integrations that connect your tools",
          "Fast marketing websites with custom features",
        ],
      },
      {
        heading: "Why use one full stack team?",
        paragraphs: [
          "When one team builds the frontend and the backend, nothing gets lost between them. Features ship faster, bugs are easier to fix and there's one person to call when something needs to change.",
          "We also built our own CRM this way: a React frontend, a NestJS and TypeScript backend, a PostgreSQL database and secure logins. It's the same approach we take for clients.",
        ],
      },
      {
        heading: "How a full stack project works",
        bullets: [
          "Discovery: we agree what the app must do and who uses it",
          "Plan: screens, data and the right tech stack for your budget",
          "Build: frontend and backend together, with regular demos",
          "Launch: hosting, security checks and handover",
          "Support: fixes, updates and new features on a care plan",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a full stack developer do?",
        a: "A full stack developer builds both the frontend (the pages and screens people use) and the backend (the server, database and APIs that store data and run the logic).",
      },
      {
        q: "Which tech stack should I choose?",
        a: "It depends on your project. Next.js with NestJS or Express suits fast, modern web apps in TypeScript. Laravel suits PHP teams and classic business apps. Django suits data-heavy and Python-based projects. We'll recommend the best fit.",
      },
      {
        q: "How much does full stack web development cost?",
        a: "Custom development starts from $2,500. The final price depends on the number of features, user types and integrations. We send a fixed quote before work starts.",
      },
      {
        q: "Can you take over an existing app?",
        a: "Yes. We can review your current code, fix problems and keep building on it, whether it's in JavaScript, TypeScript, PHP or Python.",
      },
      {
        q: "How long does it take to build a web app?",
        a: "A focused web app, portal or internal tool often takes 6 to 12 weeks. Bigger products with payments, several user types and integrations are built in phases over a few months, so you can start using the first version sooner.",
      },
      {
        q: "Will I own the code?",
        a: "Yes. The code, the database and the hosting accounts are yours, and we hand over documentation so any developer can continue the work.",
      },
    ],
    related: [...STACK_LINKS, "/services/saas-mvp-development", "/services/custom-crm-development", "/blog/custom-web-app-cost", "/blog/choose-tech-stack-nextjs-laravel-django-nestjs", "/blog/web-designer-vs-web-developer", "/pricing"],
  },
  {
    path: "/services/frontend-development",
    kind: "service",
    label: "Frontend Development",
    title: "Frontend Development Services: React & Next.js | Dandilo",
    description:
      "Frontend development with React, Next.js, TypeScript, JavaScript and Tailwind CSS. Fast, responsive, accessible interfaces for websites and web apps.",
    eyebrow: "Frontend Development",
    h1: "Frontend Development with React, Next.js and Tailwind CSS",
    intro: [
      "The frontend is everything your customers see and touch: pages, forms, dashboards and checkouts. If it's slow, confusing or broken on a phone, people leave.",
      "We build fast, responsive and accessible frontends with React, Next.js, TypeScript and Tailwind CSS, connected to your backend or API.",
    ],
    sections: [
      {
        heading: "Frontend skills",
        bullets: [
          "React and Next.js (App Router, server components, static and server rendering)",
          "TypeScript and modern JavaScript (ES2023+)",
          "Tailwind CSS design systems and reusable components",
          "Animations and interactions that stay fast",
          "Accessibility (WCAG) and mobile-first responsive design",
          "SEO-friendly rendering, Core Web Vitals and performance tuning",
        ],
      },
      {
        heading: "Frontend projects we take on",
        bullets: [
          "Marketing websites and landing pages",
          "Web app interfaces and dashboards",
          "Headless Shopify and headless WordPress frontends",
          "Turning Figma designs into pixel-perfect code",
          "Speeding up slow React apps",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you turn Figma designs into code?",
        a: "Yes. We build Figma designs into clean React or Next.js components with Tailwind CSS, matching the design on every screen size.",
      },
      {
        q: "Can you connect the frontend to our existing API?",
        a: "Yes. We connect to REST APIs and other backends, or build the backend for you as part of a full stack project.",
      },
      {
        q: "How much does frontend development cost?",
        a: "Custom-coded websites and web apps start from $2,500. Smaller frontend jobs, such as turning a design into code or speeding up an existing app, are quoted after we review them.",
      },
      {
        q: "Will the frontend be accessible?",
        a: "Yes. We follow WCAG guidelines: good contrast, keyboard navigation, visible focus states, labelled forms and image descriptions.",
      },
      {
        q: "Can you make our slow website or app faster?",
        a: "Yes. We measure Core Web Vitals, then fix the biggest causes, such as heavy images, too much JavaScript or slow data loading.",
      },
      {
        q: "Do you use Tailwind CSS or Bootstrap?",
        a: "Mostly Tailwind CSS for custom designs, and Bootstrap when a project already uses it or needs ready-made admin layouts. We work with both.",
      },
    ],
    related: ["/services/full-stack-web-development", "/services/nextjs-development", "/services/backend-development"],
  },
  {
    path: "/services/backend-development",
    kind: "service",
    label: "Backend Development",
    title: "Backend Development Services: APIs & Databases | Dandilo",
    description:
      "Backend and API development with Node.js, NestJS, Express.js, Laravel, Django, TypeScript, Python, PHP and MySQL. Secure, scalable servers for web apps.",
    eyebrow: "Backend Development",
    h1: "Backend Development: APIs, Databases and Server Logic",
    intro: [
      "The backend is the engine behind your app. It stores your data, runs your business rules, handles logins and payments, and talks to other services.",
      "We build secure, well-structured backends and APIs in Node.js (NestJS and Express.js), PHP (Laravel) and Python (Django), on MySQL or PostgreSQL databases.",
    ],
    sections: [
      {
        heading: "Backend skills",
        bullets: [
          "Node.js with NestJS and Express.js, written in TypeScript",
          "PHP with Laravel",
          "Python with Django and Django REST Framework",
          "MySQL and PostgreSQL database design, migrations and backups",
          "REST APIs, webhooks and background jobs",
          "Authentication, user roles and permissions",
          "Payments (Stripe), email, and integrations with CRMs and Google or Meta APIs",
        ],
      },
      {
        heading: "Built to be secure",
        bullets: [
          "Input validation and protection against common attacks",
          "Rate limiting and bot protection on public endpoints",
          "Secrets kept out of code, encrypted connections",
          "Logs and monitoring so problems are caught early",
        ],
      },
    ],
    faqs: [
      {
        q: "Which backend language is best?",
        a: "Node.js (NestJS or Express) is great for TypeScript teams and real-time apps, Laravel for PHP and classic business apps, and Django for Python and data-heavy projects. All three are proven and well supported.",
      },
      {
        q: "Can you build an API for our mobile app?",
        a: "Yes. We build REST APIs that web and mobile apps can use, with logins, documentation and security built in.",
      },
      {
        q: "How much does backend development cost?",
        a: "Custom backend development starts from $2,500. The price depends on features, user types and integrations, and we send a fixed quote before work starts.",
      },
      {
        q: "Where will my backend be hosted?",
        a: "Usually on Vercel or a cloud server with a managed MySQL or PostgreSQL database. We set it up in your name and recommend options that fit your traffic and budget.",
      },
      {
        q: "Can you connect payments and our CRM?",
        a: "Yes. We integrate payments (for example Stripe), email, CRMs and other tools through their APIs and webhooks.",
      },
      {
        q: "How do you keep the backend secure?",
        a: "We validate every input, limit repeated requests, keep secrets out of the code, use encrypted connections and keep dependencies up to date.",
      },
    ],
    related: ["/services/full-stack-web-development", "/services/nestjs-development", "/services/laravel-development", "/services/django-development"],
  },
  {
    path: "/services/nextjs-development",
    kind: "service",
    label: "Next.js Development",
    title: "Next.js Development Company: React & TypeScript | Dandilo",
    description:
      "Hire Next.js developers for fast, SEO-friendly websites and web apps built with React, TypeScript and Tailwind CSS. Next.js development from $2,500.",
    eyebrow: "Next.js Development",
    h1: "Next.js Development for Fast, SEO-Friendly Websites and Apps",
    intro: [
      "In short: Dandilo Digitals builds fast, search-friendly websites and web apps with Next.js. Custom development starts from $2,500 with a fixed quote after we scope it, and you own the code and accounts.",
      "Next.js is the React framework used by companies that need speed and good Google rankings. Pages load fast, search engines can read everything, and the same codebase can power a website and a full web app.",
      "We build Next.js websites and applications with TypeScript and Tailwind CSS, deployed on Vercel or your own servers.",
    ],
    sections: [
      {
        heading: "Next.js services",
        bullets: [
          "New Next.js websites and web apps",
          "Migrating from WordPress, Wix or Create React App to Next.js",
          "Headless CMS and headless Shopify with Next.js",
          "API routes, server actions and database connections",
          "SEO: metadata, sitemaps, structured data and fast Core Web Vitals",
          "Deployment and hosting on Vercel",
        ],
      },
      {
        heading: "When Next.js is the right choice",
        paragraphs: [
          "Choose Next.js when you need custom features, top performance and strong SEO in one project, or when your website will grow into an app. For a simple brochure site, WordPress or Squarespace may be quicker and cheaper, and we'll tell you honestly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Next.js good for SEO?",
        a: "Yes. Next.js renders pages on the server or at build time, so search engines see the full content, and pages load fast, which also helps rankings.",
      },
      {
        q: "Can you move my WordPress site to Next.js?",
        a: "Yes. We can rebuild it in Next.js, keep your content (or connect WordPress as a headless CMS) and set up redirects so you keep your Google rankings.",
      },
      {
        q: "How much does a Next.js website cost?",
        a: "Custom-coded Next.js websites and web apps start from $2,500. The price depends on the number of pages, features and integrations, and we send a fixed quote before work starts.",
      },
      {
        q: "Where is a Next.js website hosted?",
        a: "Usually on Vercel, the company behind Next.js, which handles speed and security for you. Next.js can also run on your own cloud servers if you prefer.",
      },
      {
        q: "Can I edit a Next.js website without code?",
        a: "Yes, if we connect a content manager (a headless CMS) for your pages and blog. Without one, text changes need a developer, so tell us how often you plan to update the site.",
      },
      {
        q: "Is Next.js the same as React?",
        a: "Next.js is built on React. React builds the screens; Next.js adds page routing, server rendering, SEO features and fast loading on top.",
      },
    ],
    related: ["/services/full-stack-web-development", "/services/typescript-development", "/services/tailwind-css-development", "/services/nestjs-development"],
  },
  {
    path: "/services/nestjs-development",
    kind: "service",
    label: "NestJS Development",
    title: "NestJS Development Company: Node.js & TypeScript APIs | Dandilo",
    description:
      "Hire NestJS developers for structured Node.js backends and REST APIs in TypeScript, with MySQL or PostgreSQL, logins, payments and integrations.",
    eyebrow: "NestJS Development",
    h1: "NestJS Development for Structured Node.js Backends",
    intro: [
      "In short: Dandilo Digitals builds APIs and backends with NestJS, structured, typed and ready to grow, for web apps, mobile apps and integrations. Custom development starts from $2,500 with a fixed quote after we scope it, and you own the code.",
      "NestJS and Express.js are the most popular ways to build backends in Node.js. Express is lightweight and flexible; NestJS adds structure, TypeScript and built-in patterns that keep large APIs clean as they grow.",
      "We build Node.js backends and REST APIs with NestJS and Express.js in TypeScript, connected to MySQL or PostgreSQL. Our own CRM runs on NestJS.",
    ],
    sections: [
      {
        heading: "NestJS services",
        bullets: [
          "REST APIs for web and mobile apps",
          "Authentication and user roles (including Clerk, JWT and OAuth)",
          "Database design with Prisma or TypeORM on MySQL or PostgreSQL",
          "Payments, email, webhooks and third-party integrations",
          "Rate limiting, validation and security hardening",
          "Serverless deployment on Vercel or containers on cloud servers",
        ],
      },
      {
        heading: "NestJS or Express.js?",
        paragraphs: [
          "Express.js is ideal for small APIs and quick integrations. NestJS is better for bigger, long-lived backends where several developers work on the code. We help you choose, and both pair perfectly with a React or Next.js frontend.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why use TypeScript for the backend?",
        a: "TypeScript catches many mistakes before the code runs and makes large codebases easier to change safely. It also lets the frontend and backend share the same types.",
      },
      {
        q: "Can you add features to our existing Express.js API?",
        a: "Yes. We can review your current code, fix problems and add new endpoints, or gradually move it to NestJS if it has outgrown Express.",
      },
      {
        q: "What is NestJS used for?",
        a: "NestJS is used to build backends and APIs in Node.js: logins, data, payments and business rules for web and mobile apps. Its structure makes it a good fit for larger, long-lived projects.",
      },
      {
        q: "Should I use NestJS or Express.js?",
        a: "Express.js suits small APIs and quick integrations. NestJS is better for bigger backends that several developers will work on. NestJS runs on top of Express, so moving later is possible.",
      },
      {
        q: "How much does NestJS development cost?",
        a: "Custom backend development starts from $2,500. The price depends on the features, user types and integrations. We send a fixed quote before work starts.",
      },
      {
        q: "Can you build the frontend too?",
        a: "Yes. We pair NestJS with React or Next.js frontends, often sharing TypeScript types between the two.",
      },
    ],
    related: ["/services/expressjs-development", "/services/typescript-development", "/services/backend-development", "/services/nextjs-development"],
  },
  {
    path: "/services/laravel-development",
    kind: "service",
    label: "Laravel & PHP Development",
    title: "Laravel Development Company: PHP & MySQL | Dandilo",
    description:
      "Hire Laravel developers for PHP web applications, APIs and admin panels on MySQL. Custom Laravel development, upgrades and maintenance.",
    eyebrow: "Laravel & PHP",
    h1: "Laravel Development: PHP Web Applications on MySQL",
    intro: [
      "In short: Dandilo Digitals builds business applications, portals and APIs with Laravel, which runs on almost any hosting. Custom development starts from $2,500 with a fixed quote after we scope it, and you own the code.",
      "Laravel is the most popular PHP framework. It's reliable, quick to build with and runs on almost any hosting, which makes it a great choice for business applications, portals and APIs.",
      "We build and maintain Laravel applications in PHP with MySQL, from new projects to upgrades of older Laravel and PHP code.",
    ],
    sections: [
      {
        heading: "Laravel services",
        bullets: [
          "Custom Laravel web applications and admin panels",
          "REST APIs with Laravel and Sanctum authentication",
          "MySQL database design with Eloquent ORM and migrations",
          "Laravel upgrades and PHP version updates",
          "Bug fixing and performance tuning for existing PHP apps",
          "Integrations: payments, email, SMS and third-party APIs",
        ],
      },
      {
        heading: "Laravel with a modern frontend",
        paragraphs: [
          "Laravel works well on its own with Blade templates, or as a backend API for a React, Next.js or Vue frontend styled with Tailwind CSS. We'll pick the setup that suits your team and budget.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you upgrade our old Laravel app?",
        a: "Yes. We upgrade older Laravel and PHP versions step by step, fix what breaks and add tests so future updates are easier.",
      },
      {
        q: "Is Laravel good for large applications?",
        a: "Yes. Laravel powers many large applications. With good structure, caching and queues it scales well.",
      },
      {
        q: "How much does Laravel development cost?",
        a: "Custom Laravel development starts from $2,500. The final price depends on features, user types and integrations, and we send a fixed quote before work starts.",
      },
      {
        q: "Can you fix bugs in our existing PHP app?",
        a: "Yes. We review the code, fix the most urgent problems first and explain what else needs attention, whether it's built in Laravel or plain PHP.",
      },
      {
        q: "Where can a Laravel app be hosted?",
        a: "Almost anywhere that runs PHP and MySQL, from shared hosting to cloud servers. We'll recommend hosting that fits your traffic and budget.",
      },
      {
        q: "Can Laravel work with a React or Vue frontend?",
        a: "Yes. Laravel can act as the API behind a React, Next.js or Vue frontend, or render pages itself with Blade templates.",
      },
    ],
    related: ["/services/full-stack-web-development", "/services/backend-development", "/services/django-development"],
  },
  {
    path: "/services/django-development",
    kind: "service",
    label: "Django Development",
    title: "Django Development Services: Python Web Apps | Dandilo",
    description:
      "Hire Django developers for Python web applications, REST APIs and admin dashboards on PostgreSQL or MySQL. Custom Django development and support.",
    eyebrow: "Django Development",
    h1: "Django Development: Python Web Applications and APIs",
    intro: [
      "In short: Dandilo Digitals builds secure web applications with Django, including admin panels, user accounts and data-heavy tools. Custom development starts from $2,500 with a fixed quote after we scope it, and you own the code.",
      "Django is a Python framework built for getting serious web applications to market quickly and securely. It comes with an admin panel, user accounts and strong security out of the box.",
      "We build Django web applications and REST APIs in Python, on PostgreSQL or MySQL, and connect them to modern React or Next.js frontends.",
    ],
    sections: [
      {
        heading: "Django services",
        bullets: [
          "Custom Django web applications",
          "REST APIs with Django REST Framework",
          "Admin dashboards and internal tools using the Django admin",
          "Data-heavy apps, reports and integrations with Python libraries",
          "PostgreSQL and MySQL database design",
          "Upgrades, bug fixing and maintenance of existing Django projects",
        ],
      },
      {
        heading: "Why Django and Python?",
        paragraphs: [
          "Python is the language of data and automation, so Django is a natural fit when your app needs reports, data processing or AI features. Its built-in admin also saves time on internal tools.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Django work with a React or Next.js frontend?",
        a: "Yes. Django REST Framework provides the API and React or Next.js provides the interface. It's a common and reliable full stack setup.",
      },
      {
        q: "Do you maintain existing Django projects?",
        a: "Yes. We can take over, upgrade and keep improving your current Django application.",
      },
      {
        q: "How much does Django development cost?",
        a: "Custom Django development starts from $2,500. The price depends on features, user types and integrations, and we send a fixed quote before work starts.",
      },
      {
        q: "Is Django secure?",
        a: "Yes. Django has strong protection against common attacks built in, such as SQL injection, cross-site scripting and cross-site request forgery. We add rate limiting, safe secrets handling and updates on top.",
      },
      {
        q: "Is Django good for AI features?",
        a: "Yes. Because Django is Python, it connects easily to AI services and Python libraries for data processing, reports and automation.",
      },
      {
        q: "Should I choose Django or Laravel?",
        a: "Choose Django for data-heavy or Python-based projects and Laravel for classic PHP business apps. Both are reliable, and we build with both.",
      },
    ],
    related: ["/services/python-development", "/services/full-stack-web-development", "/services/backend-development", "/services/laravel-development"],
  },
  {
    path: "/services/enterprise-web-development",
    kind: "service",
    label: "Enterprise Web Development",
    title: "Enterprise Web Development for Larger Businesses | Dandilo",
    description:
      "Custom web development for larger businesses: portals, dashboards, internal tools and integrations built with Next.js, NestJS, Laravel or Django. Fixed quotes.",
    eyebrow: "For Larger Businesses",
    h1: "Custom Web Development for Larger Businesses and Growing Companies",
    intro: [
      "Larger businesses outgrow website builders. You need systems that connect to your CRM and finance tools, handle many users with different permissions, keep data secure and stay fast as traffic grows.",
      "Dandilo Digitals builds custom-coded websites, portals and web applications for established and fast-growing companies. We're a focused remote team, which suits mid-size businesses and departments or product teams inside larger companies that want one dedicated team for a defined project.",
    ],
    sections: [
      {
        heading: "What we build for larger businesses",
        bullets: [
          "Customer and partner portals with secure logins",
          "Internal tools, admin dashboards and reporting",
          "Multi-location and multi-brand websites on one codebase",
          "Integrations with CRMs, ERPs, payment providers and marketing tools",
          "APIs for web and mobile apps",
          "Rebuilds of slow or outdated systems, done in stages without downtime",
        ],
      },
      {
        heading: "Built to scale and stay secure",
        bullets: [
          "User roles and permissions, so each team sees only what it needs",
          "Input validation, rate limiting and protection against common attacks",
          "Secrets kept out of code, encrypted connections and regular backups",
          "Fast pages and efficient databases that handle growing traffic",
          "Clean, documented code your own developers can take over",
        ],
      },
      {
        heading: "Technology",
        paragraphs: [
          "We choose the stack that fits your team and existing systems: Next.js, React and TypeScript for the frontend; NestJS, Express.js, Laravel or Django for the backend; MySQL or PostgreSQL for data; Tailwind CSS or Bootstrap for the design layer. If your company already uses one of these, we work within it.",
        ],
      },
      {
        heading: "How we work with larger teams",
        bullets: [
          "Discovery: we meet the people who will use the system and agree the scope in writing",
          "Plan: screens, data, integrations and a phased timeline with a fixed quote per phase",
          "Build: regular demos, so you see progress and give feedback early",
          "Launch: testing, security checks, hosting set-up and handover documents",
          "Support: a care plan for fixes, updates and new features",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you work with large companies?",
        a: "Yes. We're a small remote team, so we suit mid-size businesses and defined projects inside larger companies, such as a portal, an internal tool or an integration, rather than very large multi-year programmes.",
      },
      {
        q: "How much does enterprise web development cost?",
        a: "Custom development starts from $2,500. Larger systems are quoted in phases after a discovery call, so you get a fixed price for each stage before work starts.",
      },
      {
        q: "Can you integrate with our existing systems?",
        a: "Usually, yes. If your CRM, ERP or other tools have an API, we can connect them so data moves automatically. We check what's possible during discovery.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code, the database and the hosting accounts are yours, and we hand over documentation so your own developers or another team can continue the work.",
      },
      {
        q: "Can you work alongside our in-house developers?",
        a: "Yes. We can follow your code standards, use your repositories and tools, and take on a defined part of the project.",
      },
      {
        q: "How long does a custom project take?",
        a: "A focused portal or internal tool often takes 6 to 12 weeks. Larger systems are delivered in phases, so you start using the first parts sooner.",
      },
    ],
    related: ["/services/custom-crm-development", "/services/custom-dashboard-development", "/services/full-stack-web-development", "/services/nextjs-development", "/services/nestjs-development", "/services/laravel-development", "/services/django-development", "/blog/custom-web-app-cost", "/pricing"],
  },
  {
    path: "/services/custom-crm-development",
    kind: "service",
    label: "Custom CRM Development",
    title: "Custom CRM Development for Small Businesses | Dandilo Digitals",
    description:
      "Custom CRM development for small businesses worldwide: website leads, inbox, follow-ups, visitor analytics and team access in one system you own. From $2,500.",
    eyebrow: "Custom CRM",
    h1: "Custom CRM Development for Small Businesses and Agencies",
    intro: [
      "In short: Dandilo Digitals builds custom CRMs that connect to your website, so every enquiry becomes a lead, a contact and a conversation automatically, with alerts, replies and reports in one place. Custom development starts from $2,500, you get a fixed quote after we map out what you need, and you own the code and the data. We work remotely with businesses worldwide.",
      "Off-the-shelf CRMs are built for everyone, so you pay for features you don't use and still work around the ones you need. A custom CRM follows the way your business actually handles enquiries, quotes and customers, and it grows with you.",
    ],
    sections: [
      {
        heading: "What can a custom CRM do for a small business?",
        bullets: [
          "Turn every website form, quote request or booking into a lead and a contact automatically, with no copying and pasting",
          "Alert your team the moment a new enquiry arrives and send the customer an instant automatic reply",
          "Keep every email conversation with a customer in one shared inbox, linked to their record",
          "Show where each lead came from: the page they first landed on, the source (such as Google or a campaign link), their city and device",
          "Track each lead through your own stages, with values, notes and next steps",
          "Give each team member their own login with the access their role needs",
          "Produce monthly reports on enquiries, sources and results without building spreadsheets",
        ],
      },
      {
        heading: "Example: the CRM we built for our own agency",
        paragraphs: [
          "We run Dandilo Digitals on a CRM we designed and built ourselves, connected to this website. When someone sends an enquiry, it creates the lead and the contact, emails an alert to the team, sends the customer an automatic reply and opens a conversation in the inbox, all on its own.",
          "It also shows which pages visitors read before they got in touch, separates sales pitches from real enquiries, collects new keyword ideas every morning from Google, Bing, YouTube and Reddit, and includes campaign links, reviews, subscribers, an email log, team roles and monthly reports. It's built with React, TypeScript, Tailwind CSS, NestJS, Prisma and PostgreSQL, with secure sign-in. Your CRM would be designed around your business, not a copy of ours.",
        ],
      },
      {
        heading: "Custom CRM or an off-the-shelf CRM?",
        paragraphs: [
          "An off-the-shelf CRM such as HubSpot, Zoho or Pipedrive is quicker to start and fine for many businesses. A custom CRM makes sense when you keep paying for seats and add-ons you barely use, when your process doesn't fit their pipeline, when you need your website and CRM to share data properly, or when you want to own your customer data outright with no monthly per-user fees.",
          "If an existing CRM is close to what you need, we can also connect it to your website instead, so you get the automation without a full build.",
        ],
      },
      {
        heading: "How much does a custom CRM cost and how long does it take?",
        paragraphs: [
          "Custom development starts from $2,500. A focused CRM with leads, contacts, an inbox and website integration often takes 6 to 12 weeks; bigger systems with more modules are built in phases, so you start using the first version sooner. You get a fixed quote for each phase before work starts, and hosting is billed by the provider in your name.",
        ],
      },
      {
        heading: "How we build it",
        bullets: [
          "Discovery: we map how enquiries, quotes and customers move through your business today",
          "Plan: screens, data, automations and integrations, agreed in writing with a fixed quote",
          "Build: regular demos with real examples from your business, so you can give feedback early",
          "Launch: testing, data import from spreadsheets or your old CRM, team training and handover documents",
          "Support: a care plan for fixes, updates and new features as you grow",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to build a custom CRM?",
        a: "Custom development with Dandilo Digitals starts from $2,500. The final price depends on the modules, automations and integrations you need, and you get a fixed quote before work starts.",
      },
      {
        q: "Is a custom CRM better than HubSpot or Zoho?",
        a: "Not always. Off-the-shelf CRMs are quicker to start. A custom CRM is better when your process doesn't fit theirs, per-user fees keep growing, or you need the CRM and your website to work as one system.",
      },
      {
        q: "Can the CRM connect to my website and email?",
        a: "Yes. Website forms can create leads and contacts automatically, and email can be sent and logged from the CRM. We can also connect payment, booking or marketing tools that offer an API.",
      },
      {
        q: "Can you move my data from spreadsheets or my old CRM?",
        a: "Yes. We import your existing contacts, leads and notes during launch, and check the data with you before you switch over.",
      },
      {
        q: "Who owns the CRM and the customer data?",
        a: "You do. The code, the database and the hosting accounts are in your name, and we hand over documentation so another developer could continue the work.",
      },
      {
        q: "Do you build CRMs for businesses outside the US?",
        a: "Yes. We're a remote team and build for small businesses in the US, UK, Canada, Europe and worldwide, with calls scheduled in your time zone. For European businesses we plan for GDPR from the start, such as collecting only the data you need.",
      },
    ],
    related: ["/services/enterprise-web-development", "/services/full-stack-web-development", "/services/nestjs-development", "/services/custom-dashboard-development", "/blog/custom-web-app-cost", "/blog/how-long-does-it-take-to-build-a-web-app", "/web-design-worldwide", "/pricing"],
  },
  {
    path: "/services/custom-dashboard-development",
    kind: "service",
    label: "Custom Dashboard Development",
    title: "Custom Dashboard and Internal Tool Development | Dandilo Digitals",
    description:
      "Custom dashboards, admin panels and internal tools that replace spreadsheets and manual reports, with live data from the systems you use. From $2,500.",
    eyebrow: "Dashboards & Internal Tools",
    h1: "Custom Dashboard and Internal Tool Development",
    intro: [
      "In short: Dandilo Digitals builds custom dashboards, admin panels and internal tools that pull your data into one place and show your team what's happening without anyone building a report by hand. Custom development starts from $2,500, a focused dashboard or internal tool usually takes about 4 to 8 weeks, you get a fixed quote first, and you own the code and the data. We work remotely with businesses worldwide.",
      "If your team copies numbers between spreadsheets every week, logs into five tools to answer one question, or runs part of the business from a shared sheet that keeps breaking, a custom dashboard or internal tool is usually the fix.",
    ],
    sections: [
      {
        heading: "What can a custom dashboard or internal tool do?",
        bullets: [
          "Reporting dashboards: sales, leads, bookings, orders or stock on one screen, updated automatically",
          "Admin panels: manage customers, products, bookings or content behind your website or app",
          "Internal tools: replace a fragile spreadsheet with a proper app for quotes, jobs, approvals or stock",
          "Client portals: let your customers log in to see their projects, documents, invoices or results",
          "Alerts and scheduled reports: emails when a number goes above or below a limit, and weekly or monthly summaries",
          "AI features where they help: summaries of the week's numbers, plain-English questions about your data, or sorting incoming requests",
          "Team logins with roles, so each person sees and changes only what they should",
        ],
      },
      {
        heading: "Where does the data come from?",
        paragraphs: [
          "A dashboard is only as useful as the data behind it. We connect to the systems you already use through their APIs or exports, such as your website and CRM, payment tools like Stripe, accounting software, Shopify or WooCommerce, Google Analytics and Google Sheets, then store the results in a PostgreSQL or MySQL database so reports load fast and keep their history. If a tool has no API, we'll tell you early and suggest the best workaround.",
        ],
      },
      {
        heading: "Example: our own CRM dashboard",
        paragraphs: [
          "Our agency runs on a CRM and dashboard we built ourselves. It shows new leads, where they came from, which pages visitors read before getting in touch, the pipeline value and monthly reports, all from data collected automatically from our website. Your dashboard would be designed around your numbers and your team, not a copy of ours.",
        ],
      },
      {
        heading: "Custom dashboard or a tool like Power BI, Looker Studio or Retool?",
        paragraphs: [
          "Ready-made tools are a good first step. Looker Studio is free for Google data, Power BI suits teams already on Microsoft, and low-code builders like Retool get internal tools running quickly. A custom build makes sense when you need customers or partners to log in, per-user fees keep growing, you need actions as well as charts (approve, assign, invoice), or the dashboard needs to be part of your own product.",
          "If a ready-made tool is enough for what you need, we'll say so.",
        ],
      },
      {
        heading: "How much does a custom dashboard cost and how long does it take?",
        paragraphs: [
          "Custom development starts from $2,500. A focused reporting dashboard or internal tool with a few screens usually takes about 4 to 8 weeks; tools with many data sources, customer logins or complex permissions are built in phases. You get a fixed quote for each phase before work starts, and hosting is billed by the provider in your name, often $10 to $100 a month for a small business tool.",
        ],
      },
      {
        heading: "How we build it",
        bullets: [
          "Discovery: which decisions the dashboard should help with, which numbers matter and where they live today",
          "Plan: screens, data sources, refresh times and permissions, agreed in writing with a fixed quote",
          "Build: React, Next.js and TypeScript for the screens, NestJS or Node.js for the API, with regular demos using your real data",
          "Launch: testing against your existing reports, team training and handover documents",
          "Support: a care plan for fixes, new reports and new data sources as you grow",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a custom dashboard cost?",
        a: "With Dandilo Digitals, custom development starts from $2,500. The price depends on how many data sources, screens and user roles you need, and you get a fixed quote before work starts.",
      },
      {
        q: "How long does it take to build an internal tool or admin dashboard?",
        a: "A focused dashboard or internal tool usually takes about 4 to 8 weeks. Larger tools are delivered in phases so your team can start using the first part sooner.",
      },
      {
        q: "Should I use Power BI or Looker Studio instead?",
        a: "If you only need charts for your own team from data those tools already connect to, they're a good, cheaper choice. A custom dashboard is better when customers need to log in, you need actions as well as reports, or per-user fees are adding up.",
      },
      {
        q: "Can you replace our spreadsheets with a proper app?",
        a: "Yes. That's one of the most common internal tool projects. We import your existing data, keep what works about the spreadsheet and add logins, checks, history and reports.",
      },
      {
        q: "Can the dashboard include AI?",
        a: "Yes, where it helps. Common examples are written summaries of your numbers, asking questions about your data in plain English, and sorting incoming requests. We only add AI where it saves real time.",
      },
      {
        q: "Who owns the dashboard and the data?",
        a: "You do. The code, the database and the hosting accounts are in your name, and we hand over documentation so any developer can continue the work.",
      },
    ],
    related: ["/services/custom-crm-development", "/services/web-app-development", "/services/ai-web-development", "/services/ai-automation", "/services/full-stack-web-development", "/blog/custom-web-app-cost", "/pricing"],
  },
  {
    path: "/services/saas-mvp-development",
    kind: "service",
    label: "SaaS MVP Development",
    title: "SaaS MVP Development for Startups and Founders | Dandilo Digitals",
    description:
      "SaaS MVP development for founders: logins, subscriptions, dashboards and AI features, built full stack with React, Next.js and NestJS. From $2,500.",
    eyebrow: "SaaS & MVP Development",
    h1: "SaaS MVP Development for Startups and Founders",
    intro: [
      "In short: Dandilo Digitals builds SaaS products and MVPs (minimum viable products) for founders and small businesses: user sign-up and logins, subscription payments, a customer dashboard, an admin panel and AI features where they help. Custom development starts from $2,500, a focused MVP usually takes about 6 to 12 weeks, you get a fixed quote first, and you own all of the code. We work remotely with founders worldwide.",
      "An MVP is the smallest version of your product that real customers can use and pay for. The goal is to learn fast what people want before spending more, so we help you cut the first version down to the features that prove the idea.",
    ],
    sections: [
      {
        heading: "What does a SaaS MVP usually include?",
        bullets: [
          "Sign-up, login and password reset, with Google sign-in if you want it",
          "Subscription or one-off payments with Stripe, including free trials, plans and a customer billing page",
          "The core feature: the one job your product does for customers, built properly",
          "A customer dashboard showing their data, usage and settings",
          "An admin panel so you can see users, payments and activity, and help customers",
          "Emails: welcome, receipts, password resets and key alerts",
          "AI features where they add value, such as summaries, writing help or smart search",
          "A marketing website and landing page that explains the product and collects sign-ups",
        ],
      },
      {
        heading: "What should you leave out of the first version?",
        paragraphs: [
          "Most first versions are too big. Things that can usually wait: a mobile app (a responsive web app works on phones from day one), complex team roles, many integrations, custom reporting and every setting a big customer might ask for. We'll help you decide what the first paying customers really need, and plan the rest for later phases.",
        ],
      },
      {
        heading: "Which tech stack do we use?",
        paragraphs: [
          "We build with React, Next.js and TypeScript for the app, NestJS or Node.js for the API, and PostgreSQL for the database, hosted on providers such as Vercel and managed database services. It's a widely used, well-documented stack, so you can hire other developers to continue the work later. If you already have code, we can review it and continue from it rather than starting again.",
        ],
      },
      {
        heading: "Example: our own CRM",
        paragraphs: [
          "We built and run our own CRM as a full stack web app: logins, a lead pipeline, a dashboard with traffic and lead reports, automatic emails, spam protection on public forms and an API our website talks to. It's built on the same stack we use for client products. Your product would be designed around your customers and your idea, not a copy of ours.",
        ],
      },
      {
        heading: "How much does an MVP cost and how long does it take?",
        paragraphs: [
          "Custom development starts from $2,500. A focused MVP with logins, payments and one core feature usually takes about 6 to 12 weeks. Products with many user types, complex integrations or heavy AI features are built in phases. You get a fixed quote for each phase before work starts. Hosting, email and payment fees are billed by the providers in your name; for an early product with few users, hosting is often under $100 a month.",
        ],
      },
      {
        heading: "Custom build or no-code tools like Bubble?",
        paragraphs: [
          "No-code tools are a good way to test an idea quickly and cheaply. A custom build makes sense when you need features the tool can't do, when per-user or platform fees grow with your customers, when speed and reliability matter, or when investors and buyers will want to see code you own. If a no-code tool is enough to test your idea, we'll tell you.",
        ],
      },
      {
        heading: "How we build it",
        bullets: [
          "Discovery: who the customer is, the one problem the product solves and what they'll pay for",
          "Scope: the MVP feature list, screens and user flows, agreed in writing with a fixed quote",
          "Design: clean, simple screens tested on phones and desktop",
          "Build: weekly demos on a live test link, so you see progress and can give feedback early",
          "Launch: testing, security checks, analytics and handover documents",
          "Next: support and new features in phases as you learn from real customers",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to build a SaaS MVP?",
        a: "With Dandilo Digitals, custom development starts from $2,500. The price depends on the features, user types and integrations you need, and you get a fixed quote before work starts.",
      },
      {
        q: "How long does it take to build an MVP?",
        a: "A focused MVP with logins, payments and one core feature usually takes about 6 to 12 weeks. Bigger products are built in phases so you can launch and learn sooner.",
      },
      {
        q: "Do I own the code?",
        a: "Yes. The code, database and hosting accounts are in your name, and we hand over documentation so any developer can continue the work.",
      },
      {
        q: "Can you add AI features to my product?",
        a: "Yes. Common examples are summaries, writing help, smart search and sorting incoming data. We use AI where it does a real job for your customers, and we keep the costs of AI services visible to you.",
      },
      {
        q: "Do I need a mobile app as well?",
        a: "Usually not for the first version. A responsive web app works well on phones. If customers need an app from the store later, we can build iOS and Android apps with React Native using the same API.",
      },
      {
        q: "Can you take over an MVP another developer started?",
        a: "Often, yes. We review the code first and tell you honestly whether it's better to continue it or rebuild parts of it, before you pay for any development.",
      },
    ],
    related: ["/services/web-app-development", "/blog/web-app-vs-mobile-app", "/services/ai-web-development", "/services/full-stack-web-development", "/services/custom-dashboard-development", "/services/mobile-app-development", "/blog/custom-web-app-cost", "/blog/how-long-does-it-take-to-build-a-web-app", "/pricing"],
  },
  {
    path: "/services/api-integration",
    kind: "service",
    label: "API Integration Services",
    title: "API Integration Services for Small Businesses | Dandilo Digitals",
    description:
      "API integration services: connect your website, store, CRM, payments, bookings and accounting so data moves on its own. Custom development from $2,500.",
    eyebrow: "API Integration",
    h1: "API Integration Services: Connect Your Website, Store and Business Tools",
    intro: [
      "In short: Dandilo Digitals connects the tools your business already uses, such as your website, online store, CRM, payment provider, booking system, accounting software and email, so information moves between them automatically instead of being copied by hand. Simple connections get a fixed quote after a free call; custom integrations with their own database or dashboard start from $2,500. You own the code and the accounts.",
      "If your team re-types orders into accounting, copies form enquiries into a spreadsheet, or checks three systems to answer one customer question, an integration usually pays for itself quickly.",
    ],
    sections: [
      {
        heading: "What can we connect?",
        bullets: [
          "Website forms to your CRM, email list and team chat, so every lead is saved and followed up",
          "Online stores (Shopify, WooCommerce) to stock, shipping, accounting and marketing tools",
          "Payments with Stripe or PayPal, including subscriptions, invoices and receipts",
          "Booking and calendar systems to your website, reminders and CRM",
          "Accounting software, so sales and invoices are recorded without re-typing",
          "AI services such as OpenAI, Anthropic Claude or Google Gemini, for summaries, sorting and answers inside your own tools",
          "Your own web app or mobile app, with a secure API for partners or other systems",
        ],
      },
      {
        heading: "Zapier, Make or a custom integration?",
        paragraphs: [
          "Tools like Zapier, Make and n8n are often the quickest and cheapest way to connect two or three apps, and we'll set them up if they fit. A custom integration makes sense when the volume is high and per-task fees add up, the data needs checking or reshaping, the connection must be reliable with error alerts and retries, or a tool has an API that no-code tools don't cover well.",
        ],
      },
      {
        heading: "Example: our own website and CRM",
        paragraphs: [
          "Our own website sends every enquiry to our CRM through an API we built, with spam protection, a retry if the connection drops and an email alert for each new lead. It's the same kind of connection we build for clients, designed around your tools and processes.",
        ],
      },
      {
        heading: "How we build integrations that keep working",
        bullets: [
          "Map the process first: what data moves, when, and who needs to see it",
          "Use official APIs and webhooks where they exist, and tell you early if a tool has no API",
          "Keep keys and passwords on the server, never in the browser",
          "Log every sync, retry failed ones and alert you if something keeps failing",
          "Test with your real data before switching over, and hand over documentation",
        ],
      },
      {
        heading: "How much does API integration cost?",
        paragraphs: [
          "Simple connections with Zapier, Make or n8n get a fixed quote after a free call. Custom integrations with their own server, database or dashboard start from $2,500. Some tools charge for API access or per task, and those fees are paid in your name.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is an API integration?",
        a: "An API integration is a connection that lets two pieces of software share information automatically, such as sending a new order from your store to your accounting software.",
      },
      {
        q: "How much does an API integration cost?",
        a: "Simple connections get a fixed quote after a free call. Custom integrations with Dandilo Digitals start from $2,500, depending on the systems and how much data moves.",
      },
      {
        q: "Can you connect my Shopify store to other tools?",
        a: "Yes. We connect Shopify and WooCommerce to accounting, shipping, stock, CRM and marketing tools, using apps where they work well and custom code where they don't.",
      },
      {
        q: "What if my software doesn't have an API?",
        a: "We'll tell you early. Options include scheduled exports and imports, email parsing or, sometimes, choosing a tool that does have an API.",
      },
      {
        q: "Is it secure?",
        a: "We keep keys on the server, use the minimum access each connection needs, and log what moves, so you can see what happened and when.",
      },
      {
        q: "Can you fix an integration someone else built?",
        a: "Often, yes. We review how it works, find where data gets lost and either repair it or rebuild the weak parts.",
      },
    ],
    related: ["/services/ai-automation", "/services/custom-crm-development", "/services/backend-development", "/services/web-app-development", "/services/ecommerce-web-design", "/services/full-stack-web-development", "/pricing"],
  },
  {
    path: "/services/expressjs-development",
    kind: "service",
    label: "Express.js Development",
    title: "Express.js Development: Node.js APIs & Backends | Dandilo",
    description:
      "Hire Express.js developers for fast Node.js APIs, webhooks and backends in TypeScript or JavaScript, with MySQL or PostgreSQL. New builds, fixes and upgrades.",
    eyebrow: "Express.js Development",
    h1: "Express.js Development: Fast, Simple Node.js APIs",
    intro: [
      "Express.js is the most widely used way to build a backend in Node.js. It's small, flexible and quick to start with, which makes it a great fit for APIs, webhooks and integrations that need to be built fast and kept simple.",
      "We build and maintain Express.js backends in TypeScript or JavaScript, connected to MySQL or PostgreSQL and to the tools your business already uses.",
    ],
    sections: [
      {
        heading: "Express.js services",
        bullets: [
          "REST APIs for websites, web apps and mobile apps",
          "Webhooks and integrations with payments, CRMs and email tools",
          "Logins and user roles with secure sessions or tokens",
          "Database design on MySQL or PostgreSQL",
          "Fixing bugs, speeding up and securing existing Express apps",
          "Moving JavaScript Express code to TypeScript",
        ],
      },
      {
        heading: "When Express.js is the right choice",
        paragraphs: [
          "Express suits small to medium APIs, quick integrations and projects where a light setup matters. For larger backends that several developers will work on for years, NestJS (which runs on Express) adds structure. We'll recommend the one that fits.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is Express.js used for?",
        a: "Express.js is used to build backends and APIs in Node.js: it receives requests from a website or app, runs the business logic, talks to the database and sends back a response.",
      },
      {
        q: "Is Express.js still a good choice?",
        a: "Yes. It's mature, widely used and well supported. Its simplicity makes it quick to build with and easy for other developers to understand.",
      },
      {
        q: "Express.js or NestJS?",
        a: "Express for small APIs and quick integrations; NestJS for larger, long-lived backends. NestJS is built on Express, so you can move to it later.",
      },
      {
        q: "Can you work on our existing Express.js app?",
        a: "Yes. We review the code, fix the most urgent problems, add security basics like validation and rate limiting, and then add new features.",
      },
      {
        q: "How much does Express.js development cost?",
        a: "Custom backend development starts from $2,500. Small fixes and integrations on an existing app are quoted separately after we review it.",
      },
      {
        q: "Do you use TypeScript with Express?",
        a: "Yes, for new projects. TypeScript catches mistakes before the code runs and makes the API easier to change safely.",
      },
    ],
    related: ["/services/nestjs-development", "/services/typescript-development", "/services/backend-development", "/services/full-stack-web-development"],
  },
  {
    path: "/services/typescript-development",
    kind: "service",
    label: "TypeScript Development",
    title: "TypeScript Development Services: Web Apps & APIs | Dandilo",
    description:
      "Hire TypeScript developers for web apps, APIs and frontends with React, Next.js, NestJS and Express.js. New builds and JavaScript-to-TypeScript migrations.",
    eyebrow: "TypeScript Development",
    h1: "TypeScript Development for Reliable Web Apps and APIs",
    intro: [
      "TypeScript is JavaScript with types. It catches many mistakes while the code is being written instead of when your customers use it, and it makes large codebases much easier to change safely.",
      "We write our web apps and APIs in TypeScript, on both the frontend (React and Next.js) and the backend (NestJS and Express.js), so the two sides share the same definitions of your data.",
    ],
    sections: [
      {
        heading: "TypeScript services",
        bullets: [
          "New web apps and websites in TypeScript with React and Next.js",
          "Backends and REST APIs in TypeScript with NestJS or Express.js",
          "Moving existing JavaScript projects to TypeScript step by step",
          "Shared types between frontend and backend",
          "Database access with Prisma, with types generated from your data",
          "Code reviews and clean-up of existing TypeScript projects",
        ],
      },
      {
        heading: "Why TypeScript is worth it",
        paragraphs: [
          "For a small script, plain JavaScript is fine. For a product that will grow, TypeScript pays for itself: fewer bugs reach users, new developers understand the code faster, and changes that would break something are flagged straight away.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between TypeScript and JavaScript?",
        a: "TypeScript is JavaScript plus types that describe your data. It's turned into normal JavaScript before it runs, so it works everywhere JavaScript does.",
      },
      {
        q: "Can you convert our JavaScript project to TypeScript?",
        a: "Yes. We move it over file by file, so the app keeps working throughout, starting with the parts that change most often.",
      },
      {
        q: "Does TypeScript make development more expensive?",
        a: "It adds a little time at the start but usually saves more by preventing bugs and making changes safer, especially on projects that will keep growing.",
      },
      {
        q: "Which frameworks do you use with TypeScript?",
        a: "React and Next.js for the frontend, NestJS and Express.js for the backend, and Prisma for the database.",
      },
      {
        q: "How much does TypeScript development cost?",
        a: "Custom-coded projects start from $2,500. The price depends on features and integrations, and we send a fixed quote before work starts.",
      },
      {
        q: "Do you use TypeScript in your own products?",
        a: "Yes. Our own CRM uses a React frontend and a NestJS backend, both in TypeScript, the same way we build for clients.",
      },
    ],
    related: ["/services/nextjs-development", "/services/nestjs-development", "/services/expressjs-development", "/services/frontend-development"],
  },
  {
    path: "/services/python-development",
    kind: "service",
    label: "Python Development",
    title: "Python Web Development: Django, APIs & Automation | Dandilo",
    description:
      "Hire Python developers for Django web apps, REST APIs, data processing, reports, automation and AI integrations, on PostgreSQL or MySQL.",
    eyebrow: "Python Development",
    h1: "Python Web Development: Web Apps, APIs, Data and Automation",
    intro: [
      "Python is the language of data, automation and AI. If your web app needs to process data, produce reports, connect to AI services or automate repetitive work, Python is often the best tool for the job.",
      "We build Python web applications with Django, plus APIs, data tools and automations that connect to your website and business systems.",
    ],
    sections: [
      {
        heading: "Python services",
        bullets: [
          "Web applications and admin dashboards with Django",
          "REST APIs with Django REST Framework",
          "Data processing, imports, exports and reports",
          "Automations that move data between your tools",
          "AI features connected to your app, such as summaries or assistants",
          "Fixing, upgrading and maintaining existing Python projects",
        ],
      },
      {
        heading: "Python with a modern frontend",
        paragraphs: [
          "Python works well behind a React or Next.js frontend: Python handles the data and logic, and the frontend gives your users a fast, modern interface. For internal tools, the built-in Django admin can save a lot of time.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Python good for web development?",
        a: "Yes. With Django, Python powers secure, full-featured web apps and APIs. It's especially strong when the app works with data, reports or AI.",
      },
      {
        q: "What can Python automate for my business?",
        a: "Common examples are moving data between tools, creating reports, processing uploads and sending follow-up emails. We look at your process and suggest what's worth automating.",
      },
      {
        q: "Python or Node.js for my backend?",
        a: "Choose Python for data-heavy work, reports and AI features. Choose Node.js (NestJS or Express) when you want TypeScript across frontend and backend. Both are reliable.",
      },
      {
        q: "Can you add AI features to our app?",
        a: "Yes. We can connect your app to AI services for things like summarising text, answering questions about your content or sorting incoming requests.",
      },
      {
        q: "How much does Python development cost?",
        a: "Custom development starts from $2,500. Smaller automations are quoted separately after we understand the task.",
      },
      {
        q: "Do you work on existing Python code?",
        a: "Yes. We can review, fix, upgrade and extend existing Python and Django projects.",
      },
    ],
    related: ["/services/django-development", "/services/backend-development", "/services/full-stack-web-development", "/services/enterprise-web-development"],
  },
  {
    path: "/services/tailwind-css-development",
    kind: "service",
    label: "Tailwind CSS Development",
    title: "Tailwind CSS Development: Fast, Custom Interfaces | Dandilo",
    description:
      "Hire Tailwind CSS developers to turn designs into fast, responsive, accessible interfaces with React and Next.js. Design systems, Figma to code and redesigns.",
    eyebrow: "Tailwind CSS",
    h1: "Tailwind CSS Development for Fast, Custom Interfaces",
    intro: [
      "Tailwind CSS is a styling tool that lets developers build custom designs quickly, without heavy theme files. Pages stay light and fast, and the design stays consistent across every screen.",
      "We use Tailwind CSS with React and Next.js to turn designs into responsive, accessible interfaces, and to build reusable design systems for websites and web apps.",
    ],
    sections: [
      {
        heading: "Tailwind CSS services",
        bullets: [
          "Turning Figma designs into Tailwind CSS and React components",
          "Design systems: colors, type, spacing and reusable components",
          "Responsive layouts that work from small phones to large screens",
          "Accessible components with visible focus states and good contrast",
          "Moving older CSS or Bootstrap projects to Tailwind CSS",
          "Dark mode and theme support",
        ],
      },
      {
        heading: "Why Tailwind CSS?",
        paragraphs: [
          "Tailwind only ships the styles your pages use, so files stay small and pages load fast. Because styles live next to the components, design changes are quicker and less likely to break other pages.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Tailwind CSS good for SEO?",
        a: "Indirectly, yes. Tailwind keeps style files small, which helps pages load fast, and speed is one of the things Google looks at.",
      },
      {
        q: "Tailwind CSS or Bootstrap?",
        a: "Tailwind suits custom designs where you want a unique look. Bootstrap suits projects that want ready-made components and a familiar layout quickly. We work with both.",
      },
      {
        q: "Can you turn our Figma design into Tailwind code?",
        a: "Yes. We build it as reusable React or Next.js components with Tailwind CSS, matching the design on phones, tablets and desktops.",
      },
      {
        q: "Can you move our Bootstrap site to Tailwind CSS?",
        a: "Yes. We rebuild it page by page, keeping the content and layout working while the styles move across.",
      },
      {
        q: "Does Tailwind CSS work with WordPress or Laravel?",
        a: "Yes. Tailwind works with almost any setup, including Laravel Blade templates and custom WordPress themes.",
      },
      {
        q: "How much does a Tailwind CSS project cost?",
        a: "It depends on the number of pages and components. Custom-coded websites start from $2,500, and smaller frontend jobs are quoted after we see the design.",
      },
    ],
    related: ["/services/frontend-development", "/services/bootstrap-development", "/services/nextjs-development", "/services/typescript-development"],
  },
  {
    path: "/services/bootstrap-development",
    kind: "service",
    label: "Bootstrap Development",
    title: "Bootstrap Development: Responsive Websites & Fixes | Dandilo",
    description:
      "Hire Bootstrap developers for responsive websites, admin panels and dashboards, plus fixes, upgrades to Bootstrap 5 and moves to Tailwind CSS.",
    eyebrow: "Bootstrap Development",
    h1: "Bootstrap Development for Responsive Websites and Admin Panels",
    intro: [
      "Bootstrap is one of the most widely used front-end toolkits. Its ready-made grid and components make it quick to build responsive websites, admin panels and dashboards that work on any screen.",
      "We build new Bootstrap projects, fix and modernise existing ones, and upgrade older Bootstrap versions so your site stays fast, secure and mobile-friendly.",
    ],
    sections: [
      {
        heading: "Bootstrap services",
        bullets: [
          "Responsive websites and landing pages with Bootstrap",
          "Admin panels and dashboards for Laravel, Django or Node.js apps",
          "Upgrading Bootstrap 3 or 4 sites to Bootstrap 5",
          "Fixing layout problems on phones and tablets",
          "Custom Bootstrap themes that match your brand",
          "Moving Bootstrap projects to Tailwind CSS when a custom design is needed",
        ],
      },
      {
        heading: "When Bootstrap is the right choice",
        paragraphs: [
          "Bootstrap is a good fit when you want a reliable, familiar layout quickly, for example for an internal tool or an admin area, or when your existing site is already built with it. For a highly custom design, Tailwind CSS usually gives more freedom.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Bootstrap still used?",
        a: "Yes. Bootstrap is still widely used, especially for admin panels, dashboards and business websites, and Bootstrap 5 is actively maintained.",
      },
      {
        q: "Can you upgrade my site to Bootstrap 5?",
        a: "Yes. We update the code, replace parts that changed between versions and test every page on phones, tablets and desktops.",
      },
      {
        q: "My Bootstrap site looks broken on phones. Can you fix it?",
        a: "Yes. We find the layout problems, fix them and test on real screen sizes so the site works for mobile visitors.",
      },
      {
        q: "Bootstrap or Tailwind CSS?",
        a: "Bootstrap for quick, familiar layouts and admin areas; Tailwind CSS for custom designs. We work with both and will recommend the better fit.",
      },
      {
        q: "Does Bootstrap work with Laravel and Django?",
        a: "Yes. Bootstrap works well with Laravel Blade templates, Django templates and React, which is why it's common in admin panels.",
      },
      {
        q: "How much does Bootstrap development cost?",
        a: "Small fixes and upgrades are quoted after we review your site. New custom-coded websites start from $2,500.",
      },
    ],
    related: ["/services/tailwind-css-development", "/services/frontend-development", "/services/laravel-development", "/services/website-redesign"],
  },
];

export const devPosts: ContentPageData[] = [
  {
    path: "/blog/web-designer-vs-web-developer",
    kind: "blog",
    label: "Web Designer vs Web Developer",
    title: "Web Designer vs Web Developer: Who Do You Need?",
    description:
      "Web designer vs web developer vs full stack developer: what each one does, what they cost and which you need for your small business website or app.",
    eyebrow: "Guide",
    h1: "Web Designer vs Web Developer: What's the Difference and Who Do You Need?",
    date: "2026-11-10",
    readMinutes: 5,
    intro: [
      "When you start looking for help with a website, you'll see web designers, web developers and full stack developers. They overlap, but they're not the same, and hiring the wrong one can cost you time and money.",
      "Here's what each does, in plain English.",
    ],
    sections: [
      {
        heading: "What a web designer does",
        paragraphs: [
          "A web designer plans how your website looks and feels: layout, colors, fonts, images and how visitors move from page to page. Many designers also build the site on platforms like WordPress, Squarespace or Shopify.",
          "Hire a web designer when you need a professional business website, a redesign or an online store.",
        ],
      },
      {
        heading: "What a web developer does",
        paragraphs: [
          "A web developer writes the code that makes a website or app work. Frontend developers build what you see in the browser (React, Next.js, Tailwind CSS). Backend developers build the servers, databases and APIs behind it (NestJS, Express.js, Laravel, Django, MySQL).",
          "Hire a developer when you need custom features: logins, dashboards, bookings, integrations or a web app.",
        ],
      },
      {
        heading: "What a full stack developer does",
        paragraphs: [
          "A full stack developer does both frontend and backend. For a small business this means one team can build the whole product, from the screens to the database, with nothing lost in between.",
        ],
      },
      {
        heading: "Which one do you need?",
        bullets: [
          "A brochure website or online store: a web designer",
          "A website with a few custom features: a designer who also develops",
          "A web app, portal or SaaS product: a full stack developer",
          "Not sure: start with a free website audit and get a recommendation",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a web designer or web developer more expensive?",
        a: "Custom development usually costs more than a website built on a platform, because it takes more time. Our websites start from $300 and custom development from $2,500.",
      },
      {
        q: "What is considered a full stack developer?",
        a: "Someone who builds both the frontend (what users see) and the backend (servers, databases and APIs) of a website or app.",
      },
    ],
    related: ["/services/full-stack-web-development", "/services/small-business-web-design", "/pricing"],
  },
  {
    path: "/blog/choose-tech-stack-nextjs-laravel-django-nestjs",
    kind: "blog",
    label: "Next.js vs Laravel vs Django vs NestJS",
    title: "Next.js vs Laravel vs Django vs NestJS: Which Tech Stack?",
    description:
      "A plain-English guide to choosing a tech stack for your web app: Next.js, NestJS, Express.js, Laravel and Django compared on speed, cost, hiring and SEO.",
    eyebrow: "Guide",
    h1: "Next.js, NestJS, Laravel or Django: Which Tech Stack Is Right for Your Web App?",
    date: "2026-11-07",
    readMinutes: 7,
    intro: [
      "If you're planning a web app, portal or SaaS product, you'll hear a lot of names: Next.js, React, NestJS, Express.js, Laravel, Django. They're all good. The right one depends on what you're building, your budget and who will maintain it.",
      "Here's how they compare, without the jargon.",
    ],
    sections: [
      {
        heading: "The short answer",
        bullets: [
          "Next.js + NestJS or Express.js (TypeScript): best for modern, fast web apps where SEO and a smooth interface matter.",
          "Laravel (PHP + MySQL): best for classic business apps, admin panels and teams that already use PHP.",
          "Django (Python): best for data-heavy apps, reports, automation and AI features.",
          "Tailwind CSS works with all of them for the design layer.",
        ],
      },
      {
        heading: "Frontend vs backend in one minute",
        paragraphs: [
          "The frontend is what users see: pages, forms and dashboards, usually built with React or Next.js and styled with Tailwind CSS. The backend is the server and database behind it: logins, data, payments and business rules, built with NestJS, Express.js, Laravel or Django on MySQL or PostgreSQL. A full stack team builds both.",
        ],
      },
      {
        heading: "Next.js with NestJS or Express.js",
        bullets: [
          "One language (TypeScript) across frontend and backend",
          "Excellent speed and SEO thanks to server rendering",
          "Huge ecosystem and easy hosting on Vercel",
          "NestJS adds structure for larger teams; Express.js stays small and simple",
        ],
      },
      {
        heading: "Laravel",
        bullets: [
          "Very fast to build business features: logins, admin, email, queues",
          "Runs on almost any hosting, often cheaply",
          "Large pool of PHP developers if you hire later",
          "Pairs well with MySQL and with a React or Vue frontend",
        ],
      },
      {
        heading: "Django",
        bullets: [
          "Built-in admin panel and strong security defaults",
          "Python makes data processing, reports and AI features easier",
          "Django REST Framework for clean APIs",
          "Great with PostgreSQL and a React or Next.js frontend",
        ],
      },
      {
        heading: "How to decide",
        paragraphs: [
          "Start with the job: who uses the app, what data it stores and what it must connect to. Then think about who will maintain it in two years. If you already have developers, use their language. If not, choose the stack that fits the product, and a partner who can build both ends.",
          "Not sure? We build with all of these. Tell us about your project and we'll recommend the simplest stack that does the job.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Laravel or Django better?",
        a: "Neither is better overall. Laravel is often quicker for classic business apps in PHP; Django is stronger for data-heavy and Python-based projects.",
      },
      {
        q: "Is NestJS better than Express.js?",
        a: "NestJS is built on top of Express and adds structure and TypeScript patterns. Use Express for small APIs and NestJS for larger, long-lived backends.",
      },
    ],
    related: ["/services/full-stack-web-development", "/services/nextjs-development", "/services/laravel-development", "/services/django-development"],
  },
];
