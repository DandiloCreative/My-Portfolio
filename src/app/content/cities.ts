// City and state landing pages (New York, Philadelphia, Texas, Toronto, Calgary/Edmonton, Vancouver, London,
// plus US states added in batches: California, Florida, Colorado, New Jersey, Illinois, Virginia, Georgia, North Carolina, Arizona, Washington, Massachusetts, Ohio),
// chosen from the CRM keyword export of 23 Nov 2026. We're a remote team: these pages never claim a local office or local clients.
// Each page carries facts specific to that place (rules, sales tax, currency, time zone) so it isn't a copy of the others.
import type { ContentPageData } from "./types";

export const cityPages: ContentPageData[] = [
  {
    path: "/web-design-new-york",
    kind: "service",
    label: "Web Design in New York",
    areaServed: ["New York City"],
    areaServedType: "City",
    title: "Web Design Agency for New York Small Businesses | Dandilo",
    description:
      "Affordable web design for New York City small businesses: WordPress, Shopify and custom-coded websites from $300, built for local search in all five boroughs.",
    eyebrow: "New York City",
    h1: "Affordable Web Design for New York City Small Businesses",
    intro: [
      "New York customers have more choice than almost anywhere else. When someone searches for a dentist in Brooklyn or a caterer in Midtown, they compare a few websites in seconds, mostly on a phone, and call the one that looks trustworthy and loads fast.",
      "Dandilo Digitals designs and builds websites for small businesses across New York City. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What New York businesses need from a website",
        bullets: [
          "A fast mobile site: most local searches happen on phones, often on the move",
          "A page for each service, so you show up for specific searches, not just your business name",
          "Neighborhood and borough pages if you serve several areas, such as Manhattan, Brooklyn, Queens, the Bronx or Staten Island",
          "A Google Business Profile that matches your website, with reviews",
          "Click-to-call, booking or a short quote form on every page",
        ],
      },
      {
        heading: "Accessibility matters in New York",
        paragraphs: [
          "New York is one of the states where lawsuits over inaccessible websites are most common. We build to the WCAG accessibility guidelines: readable contrast, keyboard navigation, image descriptions and properly labelled forms. We can't give legal advice, but accessible design lowers your risk and helps every visitor.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "Who we build for in New York",
        paragraphs: [
          "Restaurants, caf\u00e9s and bars, salons and spas, clinics and dentists, lawyers and accountants, contractors and home services, and online stores shipping across the US. If you sell in more than one language, we can build your site in English and another language using translations you provide.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does web design cost in New York?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website, with a fixed quote before work starts. Many New York agencies charge several thousand dollars for a similar small business site.",
      },
      {
        q: "Do you have an office in New York?",
        a: "No. We're a remote team and work with New York businesses online. That's how we keep prices lower than local agencies with Manhattan rent.",
      },
      {
        q: "Can you help me show up in local search in my borough?",
        a: "Yes. We create service and area pages, set up on-page SEO and help you connect your website to your Google Business Profile.",
      },
      {
        q: "Will my website be ADA accessible?",
        a: "We build to the WCAG guidelines that are usually referred to for ADA website accessibility. We can't give legal advice, but accessible design lowers your risk.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-philadelphia", "/blog/small-business-website-cost", "/pricing"],
  },
  {
    path: "/web-design-philadelphia",
    kind: "service",
    label: "Web Design in Philadelphia",
    areaServed: ["Philadelphia"],
    areaServedType: "City",
    title: "Web Design for Philadelphia Small Businesses | Dandilo",
    description:
      "Affordable web design for Philadelphia small businesses: WordPress, Shopify and custom-coded websites from $300, set up for local search across Philly and the suburbs.",
    eyebrow: "Philadelphia",
    h1: "Affordable Web Design for Philadelphia Small Businesses",
    intro: [
      "Whether you run a restaurant in Center City, a contractor business in the Northeast or a shop in the suburbs, your customers look you up online before they call. A slow or dated website sends them to the next result.",
      "Dandilo Digitals designs and builds websites for small businesses in Philadelphia and the surrounding area. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Philadelphia businesses",
        bullets: [
          "Small business websites on WordPress or Squarespace",
          "Shopify and WooCommerce stores, with Pennsylvania and local sales tax set up for your accountant to confirm",
          "Pages for each service and each area you cover, from Philly neighborhoods to the Main Line and South Jersey",
          "Quote forms, online booking and click-to-call",
          "Website redesigns that keep your Google rankings",
        ],
      },
      {
        heading: "Built to be found locally",
        paragraphs: [
          "People search for things like \"plumber in South Philly\" or \"family dentist near me\". Service pages, area pages and a complete Google Business Profile with reviews help you show up for those searches. We set up the website side and show you how to keep your profile active.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Philadelphia?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Philadelphia?",
        a: "No. We're a remote team and work with Philadelphia businesses online, on calls in your time zone.",
      },
      {
        q: "Can you build a website for a business that serves Philly and the suburbs?",
        a: "Yes. We create a page for each main area you serve so you can show up in searches there, without copying the same text on every page.",
      },
      {
        q: "Can my online store charge the right sales tax?",
        a: "Yes. Shopify and WooCommerce can charge state and local sales tax. Your accountant should confirm the rates that apply to you.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-new-york", "/services/small-business-web-design", "/pricing"],
  },
  {
    path: "/web-design-texas",
    kind: "service",
    label: "Web Design in Texas",
    areaServed: ["Texas"],
    areaServedType: "State",
    title: "Web Design for Texas Small Businesses: Dallas, Houston, Austin | Dandilo",
    description:
      "Affordable web design for Texas small businesses in Dallas, Houston, Austin, San Antonio and Fort Worth. Websites from $300, with English and Spanish options.",
    eyebrow: "Texas",
    h1: "Affordable Web Design for Small Businesses Across Texas",
    intro: [
      "Texas is full of fast-growing small businesses, from HVAC and roofing companies in Houston to restaurants in San Antonio and startups in Austin. Your customers compare a few websites before they call, and they expect yours to work perfectly on a phone.",
      "Dandilo Digitals designs and builds websites for small businesses across Texas, including Dallas, Fort Worth, Houston, Austin and San Antonio. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Texas businesses",
        bullets: [
          "Websites for home services and trades: HVAC, roofing, plumbing, electrical and remodeling, with quote forms and service area pages",
          "Restaurant, salon and clinic websites with online booking or ordering links",
          "Shopify and WooCommerce stores with Texas sales tax set up for your accountant to confirm",
          "English and Spanish (bilingual) websites, using translations you provide or from a translator you choose",
          "Websites and landing pages for startups and growing companies",
        ],
      },
      {
        heading: "Serving more than one Texas city?",
        paragraphs: [
          "Many Texas businesses cover a whole metro area or several cities. We create a genuinely useful page for each main area you serve, with the services, details and photos that apply there, so you can show up in local searches without copy-and-paste pages that Google ignores.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Texas?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you work with businesses in Dallas, Houston and Austin?",
        a: "Yes. We work remotely with small businesses anywhere in Texas and schedule calls in Central time, or Mountain time if you're in El Paso.",
      },
      {
        q: "Can you build a website in English and Spanish?",
        a: "Yes. We can build your site in both languages, with each language on its own pages so Google shows the right one.",
      },
      {
        q: "Do you build websites for HVAC and roofing companies?",
        a: "Yes. Trades websites get a page for each service, the areas you cover, a quote form, click-to-call and a project gallery.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-new-mexico", "/industries/contractor-web-design", "/services/landing-page-design", "/pricing"],
  },
  {
    path: "/web-design-toronto",
    kind: "service",
    label: "Web Design in Toronto",
    areaServed: ["Toronto"],
    areaServedType: "City",
    title: "Web Design for Toronto Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Toronto and GTA small businesses: WordPress, Shopify and custom-coded websites from about CA$415, built with AODA accessibility in mind.",
    eyebrow: "Toronto & the GTA",
    h1: "Affordable Web Design for Toronto Small Businesses",
    intro: [
      "From caf\u00e9s on Queen West to contractors in Mississauga and clinics in North York, Toronto customers check your website before they call, book or buy. If it's slow or hard to use on a phone, they move on to the next result.",
      "Dandilo Digitals designs and builds websites for small businesses in Toronto and across the GTA. We're a remote team, not a local studio, so you don't pay for downtown office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Toronto businesses",
        bullets: [
          "Small business websites on WordPress or Squarespace",
          "Shopify and WooCommerce stores with HST and Canadian shipping set up",
          "Pages for each service and each area you cover, such as Toronto, Mississauga, Brampton, Vaughan or Markham",
          "English and French (bilingual) websites if you also sell to customers in Quebec",
          "Website redesigns that keep your Google rankings",
        ],
      },
      {
        heading: "Built for Ontario rules",
        paragraphs: [
          "Ontario's accessibility law (AODA) requires many organisations' websites to meet WCAG accessibility guidelines, so we design with accessibility in mind from the start. We also add a clear privacy policy and consent checkboxes on email sign-up forms to help you follow Canada's anti-spam law (CASL). We can't give legal advice, but we build in the features these rules call for.",
        ],
      },
      {
        heading: "Approximate prices in Canadian dollars",
        bullets: [
          "Starter Website: from about CA$415",
          "Business Website: from about CA$1,240",
          "Online Store: from about CA$1,725",
          "Website Redesign: from about CA$415",
          "Care Plan: from about CA$137 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Toronto?",
        a: "Our websites start from about CA$415 for a starter site and about CA$1,240 for a full business website, depending on the exchange rate. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Toronto?",
        a: "No. We're a remote team and work with Toronto businesses online, with calls scheduled in Eastern time.",
      },
      {
        q: "Will my website meet AODA rules?",
        a: "We design to the WCAG guidelines that AODA refers to. We can't give legal advice, but we build your site with accessibility in mind from the start.",
      },
      {
        q: "Can my online store charge HST?",
        a: "Yes. Shopify and WooCommerce can charge the right sales tax for Ontario and other provinces. Your accountant should confirm your set-up.",
      },
      {
        q: "Can I pay in Canadian dollars?",
        a: "Our packages are priced in US dollars and most cards convert automatically. If you'd prefer a quote in Canadian dollars, just ask.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-canada", "/web-design-calgary", "/web-design-vancouver", "/blog/website-cost-canada"],
  },
  {
    path: "/web-design-calgary",
    kind: "service",
    label: "Web Design in Calgary & Edmonton",
    areaServed: ["Calgary", "Edmonton"],
    areaServedType: "City",
    title: "Web Design for Calgary & Edmonton Small Businesses | Dandilo",
    description:
      "Affordable web design for small businesses in Calgary, Edmonton and across Alberta: websites from about CA$415, built to win calls, quotes and bookings.",
    eyebrow: "Calgary & Edmonton",
    h1: "Affordable Web Design for Calgary and Edmonton Small Businesses",
    intro: [
      "Alberta's small businesses, from trades and energy services to restaurants and clinics, win most of their work from people who search, compare and then call. A clear, fast website with a quote form turns those searches into jobs.",
      "Dandilo Digitals designs and builds websites for small businesses in Calgary, Edmonton and across Alberta. We're a remote team, not a local studio, so you don't pay for downtown office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Alberta businesses",
        bullets: [
          "Trades and home services websites with quote forms, service area pages and project galleries",
          "Websites for energy, industrial and B2B service companies that need to look established",
          "Restaurant, salon and clinic websites with online booking or ordering links",
          "Shopify and WooCommerce stores with GST and Canadian shipping set up",
          "Website redesigns that keep your Google rankings",
        ],
      },
      {
        heading: "Built for Alberta and Canadian rules",
        paragraphs: [
          "Alberta has its own private-sector privacy law (PIPA), so we add a clear privacy policy and keep contact forms to the details you really need. Email sign-up forms get consent checkboxes to help you follow Canada's anti-spam law (CASL). We can't give legal advice, but we build in the features these rules call for.",
        ],
      },
      {
        heading: "Approximate prices in Canadian dollars",
        bullets: [
          "Starter Website: from about CA$415",
          "Business Website: from about CA$1,240",
          "Online Store: from about CA$1,725",
          "Website Redesign: from about CA$415",
          "Care Plan: from about CA$137 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Calgary or Edmonton?",
        a: "Our websites start from about CA$415 for a starter site and about CA$1,240 for a full business website, depending on the exchange rate. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Alberta?",
        a: "No. We're a remote team and work with Alberta businesses online, with calls scheduled in Mountain time.",
      },
      {
        q: "Can you build a website for a trades or construction company?",
        a: "Yes. You get a page for each service, the areas you cover, a quote form, click-to-call and a gallery of your work.",
      },
      {
        q: "Can my online store charge GST?",
        a: "Yes. Shopify and WooCommerce can charge GST for Alberta and the right sales tax for other provinces. Your accountant should confirm your set-up.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-canada", "/web-design-vancouver", "/web-design-toronto", "/industries/contractor-web-design"],
  },
  {
    path: "/web-design-vancouver",
    kind: "service",
    label: "Web Design in Vancouver",
    areaServed: ["Vancouver"],
    areaServedType: "City",
    title: "Web Design for Vancouver Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Vancouver and Lower Mainland small businesses: WordPress, Shopify and custom-coded websites from about CA$415. Free website audit.",
    eyebrow: "Vancouver & the Lower Mainland",
    h1: "Affordable Web Design for Vancouver Small Businesses",
    intro: [
      "Vancouver customers are quick to compare, whether they're booking a restaurant in Gastown, a physio in Burnaby or buying from a local online shop. A website that's slow, dated or hard to use on a phone loses them in seconds.",
      "Dandilo Digitals designs and builds websites for small businesses in Vancouver and across the Lower Mainland. We're a remote team, not a local studio, so you don't pay for downtown office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Vancouver businesses",
        bullets: [
          "Websites for restaurants, caf\u00e9s, tourism and hospitality businesses, with menus, bookings and photo galleries",
          "Shopify and WooCommerce stores with GST, BC PST and Canadian shipping set up for your accountant to confirm",
          "Clinic, wellness and salon websites with online booking",
          "Pages for each area you serve, such as Vancouver, Burnaby, Richmond, Surrey or North Vancouver",
          "Website redesigns that keep your Google rankings",
        ],
      },
      {
        heading: "Built for BC and Canadian rules",
        paragraphs: [
          "British Columbia has its own private-sector privacy law (PIPA), so we add a clear privacy policy and keep forms to the details you need. Email sign-up forms get consent checkboxes for Canada's anti-spam law (CASL), and we design to WCAG accessibility guidelines. We can't give legal advice, but we build in the features these rules call for.",
        ],
      },
      {
        heading: "Approximate prices in Canadian dollars",
        bullets: [
          "Starter Website: from about CA$415",
          "Business Website: from about CA$1,240",
          "Online Store: from about CA$1,725",
          "Website Redesign: from about CA$415",
          "Care Plan: from about CA$137 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Vancouver?",
        a: "Our websites start from about CA$415 for a starter site and about CA$1,240 for a full business website, depending on the exchange rate. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Vancouver?",
        a: "No. We're a remote team and work with Vancouver businesses online, with calls scheduled in Pacific time.",
      },
      {
        q: "Can my online store charge GST and PST?",
        a: "Yes. Shopify and WooCommerce can charge GST and BC PST. Your accountant should confirm your registrations and rates.",
      },
      {
        q: "Can you build a website for a restaurant or tourism business?",
        a: "Yes. We set up menus you can edit, booking or ordering links, photo galleries and clear opening hours, all fast on phones.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-canada", "/web-design-calgary", "/industries/restaurant-web-design", "/blog/website-cost-canada"],
  },
  {
    path: "/web-design-london",
    kind: "service",
    label: "Web Design in London",
    areaServed: ["London"],
    areaServedType: "City",
    title: "Web Design Agency for London Small Businesses | Dandilo",
    description:
      "Affordable web design for London small businesses: bespoke WordPress, Shopify and custom-coded websites from about \u00a3235, with UK GDPR cookie consent built in.",
    eyebrow: "London",
    h1: "Affordable Web Design for London Small Businesses",
    intro: [
      "London businesses compete with thousands of others for the same searches. Whether you run a restaurant in Shoreditch, a clinic in Clapham or a trades business in Croydon, your website has to look established, load fast and make it easy to get in touch.",
      "Dandilo Digitals designs and builds websites for small businesses across London. We're a remote team, not a London studio, so you don't pay for central London rent. Our working hours overlap with UK office hours, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for London businesses",
        bullets: [
          "Bespoke small business websites on WordPress or Squarespace",
          "Shopify and WooCommerce shops with VAT and UK shipping set up",
          "Pages for each service and each borough or area you cover",
          "Booking, enquiry and quote forms, plus click-to-call",
          "Website redesigns that keep your Google rankings",
        ],
      },
      {
        heading: "Built for UK rules",
        paragraphs: [
          "We add a cookie consent banner and a privacy policy so you can meet UK GDPR and PECR rules, and we design to WCAG accessibility guidelines, which helps you meet your duties under the Equality Act. We can't give legal advice, but we build in the features these rules call for.",
        ],
      },
      {
        heading: "Approximate prices in pounds",
        bullets: [
          "Starter Website: from about \u00a3235",
          "Business Website: from about \u00a3705",
          "Online Store: from about \u00a3980",
          "Website Redesign: from about \u00a3235",
          "Care Plan: from about \u00a378 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does web design cost in London?",
        a: "Our websites start from about \u00a3235 for a starter site and about \u00a3705 for a full business website, depending on the exchange rate. Many London agencies charge several thousand pounds for a similar site.",
      },
      {
        q: "Do you have an office in London?",
        a: "No. We're a remote team and work with London businesses online. That's how we keep prices well below central London agencies.",
      },
      {
        q: "Can you help my business show up in my borough?",
        a: "Yes. We create service and area pages, set up on-page SEO and help you connect your website to your Google Business Profile.",
      },
      {
        q: "Will my website have a cookie banner?",
        a: "Yes. If your website uses analytics or advertising cookies, we add a consent banner and a privacy policy so you can meet UK GDPR and PECR rules.",
      },
      {
        q: "Can I pay in pounds?",
        a: "Our packages are priced in US dollars and most cards convert automatically. If you'd prefer a quote in pounds, just ask.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-uk", "/blog/website-cost-uk", "/blog/uk-small-business-website-checklist", "/pricing"],
  },
  {
    path: "/web-design-california",
    kind: "service",
    label: "Web Design in California",
    areaServed: ["California"],
    areaServedType: "State",
    title: "Web Design for California Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for California small businesses in LA, San Diego, the Bay Area and beyond. Websites from $300, with privacy and accessibility built in.",
    eyebrow: "California",
    h1: "Affordable Web Design for California Small Businesses",
    intro: [
      "From restaurants in Los Angeles to wellness studios in San Diego and startups in the Bay Area, California customers expect a fast, polished website. If yours looks dated or breaks on a phone, they choose a competitor in seconds.",
      "Dandilo Digitals designs and builds websites for small businesses across California, including Los Angeles, San Diego, San Francisco, San Jose and Sacramento. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for California businesses",
        bullets: [
          "Small business websites on WordPress or Squarespace",
          "Shopify and WooCommerce stores with California sales tax set up for your accountant to confirm",
          "English and Spanish (bilingual) websites, using translations you provide or from a translator you choose",
          "Websites and landing pages for startups and tech companies",
          "Website redesigns that keep your Google rankings",
        ],
      },
      {
        heading: "Privacy and accessibility in California",
        paragraphs: [
          "California's online privacy law (CalOPPA) expects any commercial website that collects personal information from California residents, even just through a contact form, to post a privacy policy, so every site we build includes one. The larger California Consumer Privacy Act (CCPA) applies to businesses above certain size thresholds, and most small businesses fall below them.",
          "California also sees many lawsuits over inaccessible websites, under the ADA and the state's Unruh Act. We build to the WCAG accessibility guidelines: readable contrast, keyboard navigation, image descriptions and properly labelled forms. We can't give legal advice, so check with your lawyer if you're unsure whether a law applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in California?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in California?",
        a: "No. We're a remote team and work with California businesses online, with calls scheduled in Pacific time.",
      },
      {
        q: "Does my small business website need a privacy policy in California?",
        a: "If your site collects personal information from California residents, such as names and emails through a form, California's CalOPPA expects a privacy policy. Every website we build includes one.",
      },
      {
        q: "Can you build a website in English and Spanish?",
        a: "Yes. We can build your site in both languages, with each language on its own pages so Google shows the right one.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-texas", "/services/ecommerce-web-design", "/pricing"],
  },
  {
    path: "/web-design-florida",
    kind: "service",
    label: "Web Design in Florida",
    areaServed: ["Florida"],
    areaServedType: "State",
    title: "Web Design for Florida Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Florida small businesses in Miami, Tampa, Orlando, Jacksonville and Fort Lauderdale. Websites from $300, in English and Spanish.",
    eyebrow: "Florida",
    h1: "Affordable Web Design for Florida Small Businesses",
    intro: [
      "Florida runs on small businesses: restaurants and tourism in Orlando and Miami, home services like HVAC, roofing and pool care, real estate and medical practices across the state. Customers compare a few websites on their phone, then call the one that looks most trustworthy.",
      "Dandilo Digitals designs and builds websites for small businesses across Florida, including Miami, Tampa, Orlando, Jacksonville, Fort Lauderdale and Fort Myers. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Florida businesses",
        bullets: [
          "Home services websites (HVAC, roofing, pool, pest control) with quote forms, service area pages and click-to-call",
          "Restaurant, hospitality and tourism websites with menus, bookings and photo galleries",
          "Real estate and medical practice websites",
          "English and Spanish (bilingual) websites, using translations you provide or from a translator you choose",
          "Shopify and WooCommerce stores with Florida sales tax set up for your accountant to confirm",
        ],
      },
      {
        heading: "Accessibility and privacy in Florida",
        paragraphs: [
          "Florida is one of the states where lawsuits over inaccessible websites are most common. We build to the WCAG accessibility guidelines: readable contrast, keyboard navigation, image descriptions and properly labelled forms. Florida's own data privacy law mainly applies to very large companies, but every site we build still includes a clear privacy policy. We can't give legal advice, so check with your lawyer if you're unsure whether a law applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Florida?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Florida?",
        a: "No. We're a remote team and work with Florida businesses online, with calls scheduled in Eastern time, or Central time in the western Panhandle.",
      },
      {
        q: "Can you build a website in English and Spanish?",
        a: "Yes. Many Florida businesses serve customers in both languages. We put each language on its own pages so Google shows the right one.",
      },
      {
        q: "Will my website be ADA accessible?",
        a: "We build to the WCAG guidelines that are usually referred to for ADA website accessibility. We can't give legal advice, but accessible design lowers your risk.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/industries/contractor-web-design", "/industries/real-estate-web-design", "/pricing"],
  },
  {
    path: "/web-design-colorado",
    kind: "service",
    label: "Web Design in Colorado",
    areaServed: ["Colorado"],
    areaServedType: "State",
    title: "Web Design for Colorado Small Businesses: Denver & Beyond | Dandilo",
    description:
      "Affordable web design for Colorado small businesses in Denver, Colorado Springs, Boulder and Fort Collins. Websites from $300, built to win local customers.",
    eyebrow: "Colorado",
    h1: "Affordable Web Design for Colorado Small Businesses",
    intro: [
      "Colorado's small businesses range from outdoor and tourism companies in the mountains to trades in Colorado Springs, restaurants and breweries in Denver and startups in Boulder. Whatever you do, customers check your website before they book, call or buy.",
      "Dandilo Digitals designs and builds websites for small businesses across Colorado, including Denver, Colorado Springs, Aurora, Boulder and Fort Collins. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Colorado businesses",
        bullets: [
          "Tourism, outdoor and hospitality websites with bookings, seasonal information and photo galleries",
          "Trades and home services websites with quote forms and service area pages",
          "Restaurant, brewery and caf\u00e9 websites with menus you can edit",
          "Websites and landing pages for startups and growing companies",
          "Shopify and WooCommerce stores with Colorado sales tax set up for your accountant to confirm",
        ],
      },
      {
        heading: "Privacy in Colorado",
        paragraphs: [
          "The Colorado Privacy Act applies to businesses that handle the personal data of large numbers of Colorado residents (100,000 or more a year, or fewer if they sell data), so most small businesses fall below it. Every site we build still includes a clear privacy policy and only asks for the details you really need. We can't give legal advice, so check with your lawyer if you're unsure whether a law applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Colorado?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Colorado?",
        a: "No. We're a remote team and work with Colorado businesses online, with calls scheduled in Mountain time.",
      },
      {
        q: "Can you build a website for a seasonal or tourism business?",
        a: "Yes. We make it easy to update seasons, prices and availability yourself, and connect the booking tool you already use.",
      },
      {
        q: "Do you build websites for Denver startups?",
        a: "Yes. We build marketing websites, landing pages and custom web apps with Next.js and other modern tools.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-new-mexico", "/services/landing-page-design", "/industries/restaurant-web-design", "/pricing"],
  },
  {
    path: "/web-design-new-jersey",
    kind: "service",
    label: "Web Design in New Jersey",
    areaServed: ["New Jersey"],
    areaServedType: "State",
    title: "Web Design for New Jersey Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for New Jersey small businesses in Newark, Jersey City, Hoboken, Trenton and across NJ. Websites from $300, built for local search.",
    eyebrow: "New Jersey",
    h1: "Affordable Web Design for New Jersey Small Businesses",
    intro: [
      "New Jersey businesses compete for customers from their own towns and from the New York and Philadelphia areas. A fast, clear website with a page for each service and area helps you win those searches instead of losing them to bigger competitors.",
      "Dandilo Digitals designs and builds websites for small businesses across New Jersey, including Newark, Jersey City, Hoboken, Paterson and Trenton. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for New Jersey businesses",
        bullets: [
          "Contractor and home services websites with quote forms and service area pages",
          "Restaurant, salon and clinic websites with online booking or ordering links",
          "Websites for lawyers, accountants and other professional services",
          "Shopify and WooCommerce stores with New Jersey sales tax set up for your accountant to confirm",
          "Website redesigns that keep your Google rankings",
        ],
      },
      {
        heading: "Serving New Jersey, New York and Philadelphia",
        paragraphs: [
          "If you serve customers across state lines, we create a useful page for each main area, such as North Jersey, the Jersey Shore or South Jersey, so you can show up in searches there without copy-and-paste pages. See also our New York and Philadelphia pages.",
        ],
      },
      {
        heading: "Privacy in New Jersey",
        paragraphs: [
          "New Jersey's data privacy law applies to businesses that handle the personal data of large numbers of New Jersey residents (100,000 or more a year, or fewer if they sell data), so most small businesses fall below it. Every site we build still includes a clear privacy policy. We can't give legal advice, so check with your lawyer if you're unsure whether a law applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in New Jersey?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in New Jersey?",
        a: "No. We're a remote team and work with New Jersey businesses online, with calls scheduled in Eastern time.",
      },
      {
        q: "Can my website target customers in New York and Philadelphia too?",
        a: "Yes. We create a separate, useful page for each main area you serve, so you can show up in searches there.",
      },
      {
        q: "Do you build websites for contractors in NJ?",
        a: "Yes. Contractor websites get a page for each service, the towns you cover, a quote form, click-to-call and a project gallery.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-new-york", "/web-design-philadelphia", "/pricing"],
  },
  {
    path: "/web-design-illinois",
    kind: "service",
    label: "Web Design in Illinois",
    areaServed: ["Illinois"],
    areaServedType: "State",
    title: "Web Design for Illinois Small Businesses: Chicago & Beyond | Dandilo",
    description:
      "Affordable web design for Illinois small businesses in Chicago, Naperville, Aurora, Rockford and Springfield. Websites from $300, built to win local customers.",
    eyebrow: "Illinois",
    h1: "Affordable Web Design for Illinois Small Businesses",
    intro: [
      "Chicago is one of the most competitive local markets in the country, and businesses across Illinois, from Naperville to Springfield, face the same challenge: customers compare a few websites and call the one that's clearest and fastest.",
      "Dandilo Digitals designs and builds websites for small businesses across Illinois, including Chicago, Aurora, Naperville, Joliet, Rockford and Springfield. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Illinois businesses",
        bullets: [
          "Restaurant, caf\u00e9 and bar websites with menus, bookings and ordering links",
          "Websites for lawyers, accountants and other professional services",
          "Websites for manufacturers, logistics and B2B companies that need to look established",
          "Neighborhood and suburb pages if you serve several areas of Chicagoland",
          "Shopify and WooCommerce stores with Illinois sales tax set up for your accountant to confirm",
        ],
      },
      {
        heading: "Biometric privacy in Illinois",
        paragraphs: [
          "Illinois has a strict biometric privacy law (BIPA). If your website or app ever collects fingerprints, face scans or similar data, for example for logins or virtual try-on, you need written consent first. Most business websites don't collect this kind of data, and we'll flag it if a feature would. Every site we build includes a clear privacy policy. We can't give legal advice, so check with your lawyer if you're unsure whether a law applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Illinois?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Illinois?",
        a: "No. We're a remote team and work with Illinois businesses online, with calls scheduled in Central time.",
      },
      {
        q: "Can you help my Chicago business show up in local search?",
        a: "Yes. We create service and neighborhood pages, set up on-page SEO and help you connect your website to your Google Business Profile.",
      },
      {
        q: "Do you build websites for manufacturers and B2B companies?",
        a: "Yes. We build clear B2B websites with product or capability pages, quote request forms and downloadable spec sheets.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/industries/restaurant-web-design", "/industries/law-firm-web-design", "/pricing"],
  },
  {
    path: "/web-design-virginia",
    kind: "service",
    label: "Web Design in Virginia",
    areaServed: ["Virginia"],
    areaServedType: "State",
    title: "Web Design for Virginia Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Virginia small businesses in Virginia Beach, Richmond, Arlington, Alexandria and Norfolk, including government contractors. From $300.",
    eyebrow: "Virginia",
    h1: "Affordable Web Design for Virginia Small Businesses",
    intro: [
      "Virginia's small businesses include government contractors in Northern Virginia, tourism and hospitality in Virginia Beach, and trades and professional services in Richmond and Norfolk. Each needs a website that builds trust quickly with the people who matter to them.",
      "Dandilo Digitals designs and builds websites for small businesses across Virginia, including Virginia Beach, Richmond, Arlington, Alexandria, Norfolk and Chesapeake. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in your time zone, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Virginia businesses",
        bullets: [
          "Websites for government contractors, with capabilities, past performance (your real projects only), certifications and company codes clearly laid out",
          "Professional services websites for consultants, lawyers and accountants",
          "Tourism and hospitality websites with bookings and photo galleries",
          "Trades and home services websites with quote forms and service area pages",
          "Shopify and WooCommerce stores with Virginia sales tax set up for your accountant to confirm",
        ],
      },
      {
        heading: "Privacy in Virginia",
        paragraphs: [
          "Virginia's Consumer Data Protection Act applies to businesses that handle the personal data of large numbers of Virginia residents (100,000 or more a year, or fewer if most of their revenue comes from selling data), so most small businesses fall below it. Every site we build still includes a clear privacy policy. We can't give legal advice, so check with your lawyer if you're unsure whether a law applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Virginia?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Virginia?",
        a: "No. We're a remote team and work with Virginia businesses online, with calls scheduled in Eastern time.",
      },
      {
        q: "Do you build websites for government contractors?",
        a: "Yes. We lay out your capabilities, past performance, certifications and company codes (such as your UEI, CAGE code and NAICS codes) clearly, using only the facts you provide.",
      },
      {
        q: "Can you help my business show up in Richmond or Virginia Beach searches?",
        a: "Yes. We create service and area pages, set up on-page SEO and help you connect your website to your Google Business Profile.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/services/enterprise-web-development", "/services/small-business-web-design", "/pricing"],
  },
  {
    path: "/web-design-georgia",
    kind: "service",
    label: "Web Design in Georgia",
    areaServed: ["Georgia"],
    areaServedType: "State",
    title: "Web Design for Georgia Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Georgia small businesses in Atlanta, Savannah, Augusta, Columbus and Athens, from trades to film and logistics firms. From $300.",
    eyebrow: "Georgia",
    h1: "Affordable Web Design for Georgia Small Businesses",
    intro: [
      "Georgia's small businesses range from Atlanta's startups, agencies and creative studios to Savannah's tourism and port-related firms, and trades, farms and professional services in towns across the state. Each needs a website that is quick to read on a phone and easy to contact.",
      "Dandilo Digitals designs and builds websites for small businesses across Georgia, including Atlanta, Savannah, Augusta, Columbus, Athens and Macon. We're a remote team, not a local studio, so you don't pay for big-city office rent. We schedule calls in Eastern time, and you see and approve every design before we build it.",
    ],
    sections: [
      {
        heading: "What we build for Georgia businesses",
        bullets: [
          "Websites for Atlanta startups, creative studios and professional services, with clear service pages and a fast enquiry form",
          "Tourism, event and hospitality websites for places like Savannah, with galleries, bookings and visitor information",
          "Film and media freelancers and production companies: showreels, project galleries and a simple contact route",
          "Logistics, trades and home services websites with quote forms and service area pages",
          "Farms and food producers with online ordering through Shopify or WooCommerce, with sales tax set up for your accountant to confirm",
        ],
      },
      {
        heading: "Selling online from Georgia",
        paragraphs: [
          "Georgia has a state sales tax and local sales taxes that vary by county, so an online store needs its tax settings checked by your accountant before launch. We set up the store; we don't give tax advice.",
        ],
      },
      {
        heading: "Privacy, accessibility and licences",
        paragraphs: [
          "Privacy and accessibility rules change over time and differ between states. Every site we build includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus. If your trade is licensed in Georgia, we can show your licence details on the site when you give them to us. We can't give legal advice, so check with your lawyer if you're unsure whether a rule applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Georgia?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Georgia?",
        a: "No. We're a remote team and work with Georgia businesses online, with calls scheduled in Eastern time.",
      },
      {
        q: "Can you build a website for my Atlanta business?",
        a: "Yes. We build service pages, set up on-page SEO and help you connect your website to your Google Business Profile so customers in Atlanta can find and contact you.",
      },
      {
        q: "Can you build a booking or events website for a Savannah tourism business?",
        a: "Yes. We can add galleries, visitor information and a booking or enquiry form, and connect an online booking tool if you use one.",
      },
      {
        q: "How long does it take to build a website?",
        a: "Most small business websites take 2 to 6 weeks, depending on the number of pages, the features and how quickly your text and photos are ready.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-alabama", "/industries/contractor-web-design", "/services/small-business-web-design", "/pricing"],
  },
  {
    path: "/web-design-north-carolina",
    kind: "service",
    label: "Web Design in North Carolina",
    areaServed: ["North Carolina"],
    areaServedType: "State",
    title: "Web Design for North Carolina Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for North Carolina small businesses in Charlotte, Raleigh, Durham, Greensboro, Asheville and Wilmington, from tech to tourism. From $300.",
    eyebrow: "North Carolina",
    h1: "Affordable Web Design for North Carolina Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for North Carolina small businesses from $300, working remotely on Eastern time. You see and approve a design before we build, and you own the finished site.",
      "North Carolina's small businesses include tech and life science startups around the Research Triangle, financial and professional services in Charlotte, furniture makers and showrooms around High Point, and tourism, vacation rental and craft businesses from Asheville to the Outer Banks. We design and build websites for businesses across the state, including Charlotte, Raleigh, Durham, Greensboro, Winston-Salem, Wilmington, Asheville and Fayetteville. We're a remote team, not a local studio, so you don't pay for office rent.",
    ],
    sections: [
      {
        heading: "What we build for North Carolina businesses",
        bullets: [
          "Startup and B2B websites for Raleigh, Durham and Chapel Hill companies, with clear product pages, team pages and demo or contact forms",
          "Professional services websites for Charlotte accountants, advisers, consultants and law firms, written to build trust before the first call",
          "Furniture, home decor and manufacturing websites with product catalogues, trade enquiry forms and online stores",
          "Vacation rental, tourism and hospitality websites for the mountains and the coast, with galleries, availability and direct booking",
          "Breweries, restaurants and makers in places like Asheville, with menus, events and online ordering",
          "Trades and home services websites with quote forms and service area pages",
        ],
      },
      {
        heading: "Selling online from North Carolina",
        paragraphs: [
          "North Carolina charges a 4.75% state sales tax, and counties add their own local rate on top, so the total your customer pays depends on where the order goes. An online store needs these tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Vacation rental websites on the coast and in the mountains",
        paragraphs: [
          "Many owners on the Outer Banks, around Wilmington and in the mountains rent homes directly to guests. North Carolina has a Vacation Rental Act that covers rental agreements, so your terms, deposit and cancellation details should be clear on the site and agreed with your lawyer or property manager. We build the booking pages and show those terms clearly; we don't write the legal terms.",
        ],
      },
      {
        heading: "Privacy, data breaches and licences",
        paragraphs: [
          "North Carolina's Identity Theft Protection Act requires businesses to tell people if certain personal information they hold is exposed in a security breach. The simplest protection is to collect only what you need: our forms send enquiries to your email or CRM, and we keep your website, plugins and logins secure. Every site includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
          "If you're a general contractor licensed by the North Carolina Licensing Board for General Contractors, or hold another state licence, we can show your licence details on the site when you give them to us. We can't give legal advice, so check with your lawyer if you're unsure whether a rule applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in North Carolina?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in North Carolina?",
        a: "No. We're a remote team and work with North Carolina businesses online, with calls scheduled in Eastern time.",
      },
      {
        q: "Can you build a website for my Charlotte or Raleigh business?",
        a: "Yes. We build service pages, set up on-page SEO and help you connect your website to your Google Business Profile so customers in Charlotte, Raleigh and nearby towns can find and contact you.",
      },
      {
        q: "Can you build a direct booking website for my Outer Banks or mountain vacation rental?",
        a: "Yes. We can build a site with photos, availability and online booking through a booking tool, so guests can book you directly. Your rental terms should come from you or your lawyer.",
      },
      {
        q: "Do you set up sales tax for North Carolina online stores?",
        a: "We set up the tax settings in Shopify or WooCommerce, but the rates and rules should be confirmed by your accountant, because North Carolina's state rate is combined with county rates.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/blog/online-booking-for-small-business-website", "/services/small-business-web-design", "/pricing"],
  },
  {
    path: "/web-design-arizona",
    kind: "service",
    label: "Web Design in Arizona",
    areaServed: ["Arizona"],
    areaServedType: "State",
    title: "Web Design for Arizona Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Arizona small businesses in Phoenix, Tucson, Scottsdale, Mesa, Chandler and Flagstaff, from home services to tourism. From $300.",
    eyebrow: "Arizona",
    h1: "Affordable Web Design for Arizona Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Arizona small businesses from $300, working remotely and scheduling calls to suit Arizona time. You see and approve a design before we build, and you own the finished site.",
      "Arizona's small businesses include home services such as pool care, landscaping, air conditioning and roofing, builders and real estate, resorts, golf and tour operators, healthcare and senior living, and tech and manufacturing firms around the Phoenix area. We design and build websites for businesses across the state, including Phoenix, Tucson, Scottsdale, Mesa, Chandler, Tempe, Gilbert, Glendale and Flagstaff. We're a remote team, not a local studio, so you don't pay for office rent.",
    ],
    sections: [
      {
        heading: "What we build for Arizona businesses",
        bullets: [
          "Home and outdoor services websites with quote forms, service area pages and clear before-and-after galleries",
          "Contractor and builder websites that show your work, your licence details and a simple way to request an estimate",
          "Real estate and property management websites for homes, rentals and short-term stays",
          "Resort, tour, golf and hospitality websites with photo galleries, itineraries and online booking",
          "Clinic, wellness and senior care websites with clear service pages and appointment requests",
          "Tech and B2B websites with product pages, team pages and demo request forms",
        ],
      },
      {
        heading: "Serving seasonal and visiting customers",
        paragraphs: [
          "Many Arizona businesses see demand rise and fall with the seasons, with winter visitors, summer heat and event weekends changing what customers search for. A good website helps you keep up: seasonal offers you can update yourself, clear opening hours, and a Google Business Profile that matches your site so people nearby can find and contact you.",
        ],
      },
      {
        heading: "Selling online from Arizona",
        paragraphs: [
          "Arizona uses a transaction privilege tax, which is charged on the seller's business activity, and state, county and city rates can all apply. That makes the rules for an online store different from a simple sales tax, so ask your accountant or the Arizona Department of Revenue what applies to you before launch. We set up the store on Shopify or WooCommerce and enter the settings you give us; we don't give tax advice.",
        ],
      },
      {
        heading: "Licences, data breaches and privacy",
        paragraphs: [
          "Arizona contractors are generally licensed through the Arizona Registrar of Contractors, and many customers check a licence before hiring. When you give us your licence details, we show them clearly on your site.",
          "Arizona also has a data breach notification law that can require businesses to tell people if certain personal information is exposed. The simplest protection is to collect only what you need: our forms send enquiries to your email or CRM, and we keep your website, plugins and logins secure. Every site includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus. We can't give legal advice, so check with your lawyer if you're unsure whether a rule applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Arizona?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Arizona?",
        a: "No. We're a remote team and work with Arizona businesses online. Arizona doesn't change its clocks for daylight saving time, so we agree call times in advance to avoid mix-ups.",
      },
      {
        q: "Can you build a website for my Phoenix or Tucson home services business?",
        a: "Yes. We build service pages and quote forms, set up on-page SEO and help you connect your website to your Google Business Profile so customers in Phoenix, Tucson and nearby towns can find and contact you.",
      },
      {
        q: "Can you show my Arizona contractor licence on my website?",
        a: "Yes. Send us your licence details and we'll show them clearly on your site. Check the details with the licensing authority if you're unsure how to display them.",
      },
      {
        q: "Do you set up sales tax for Arizona online stores?",
        a: "We set up the tax settings in Shopify or WooCommerce, but the rates and rules should be confirmed by your accountant, because Arizona uses a transaction privilege tax with state, county and city rates.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-new-mexico", "/industries/contractor-web-design", "/services/small-business-web-design", "/pricing"],
  },
  {
    path: "/web-design-washington",
    kind: "service",
    label: "Web Design in Washington State",
    areaServed: ["Washington"],
    areaServedType: "State",
    title: "Web Design for Washington State Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Washington State small businesses in Seattle, Spokane, Tacoma, Bellevue and Vancouver, WA, from clinics to wineries. From $300.",
    eyebrow: "Washington State",
    h1: "Affordable Web Design for Washington State Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Washington State small businesses from $300, working remotely on Pacific time. You see and approve a design before we build, and you own the finished site.",
      "Washington's small businesses include software startups and consultancies around Seattle, Bellevue and Redmond, aerospace and manufacturing suppliers, coffee shops and restaurants, wineries in Woodinville, Walla Walla and the Yakima Valley, orchards and food producers east of the Cascades, and outdoor and tourism businesses from the San Juan Islands to Spokane. We design and build websites for businesses across the state, including Seattle, Spokane, Tacoma, Vancouver, Bellevue, Everett, Olympia, Bellingham and Yakima. We're a remote team, not a local studio, so you don't pay for Seattle office rent.",
    ],
    sections: [
      {
        heading: "What we build for Washington businesses",
        bullets: [
          "Startup, SaaS and consultancy websites for Seattle and Eastside companies, with clear product pages, case studies and demo forms",
          "Clinic, therapy, fitness and wellness websites built with Washington's health data privacy law in mind (see below)",
          "Winery, tasting room and farm websites with visit booking, events and online shops",
          "Coffee shop, restaurant and bakery websites with menus, opening hours and online ordering",
          "Manufacturing and B2B supplier websites with capability pages, certifications and quote requests",
          "Contractor and home services websites with quote forms, service areas and your registration number shown clearly",
        ],
      },
      {
        heading: "Health and wellness websites: My Health My Data Act",
        paragraphs: [
          "Washington's My Health My Data Act protects consumer health data, and it can apply to businesses well beyond hospitals, such as clinics, therapists, gyms, wellness apps and shops selling health products. Among other things, it expects a separate consumer health data privacy policy linked from your homepage, and consent before you collect or share health information.",
          "We keep health questions out of website forms unless you need them, avoid sending form data to tracking and advertising tools, and add the policy link your lawyer gives you. We can't tell you whether the law applies to your business or write the policy itself; ask your lawyer.",
        ],
      },
      {
        heading: "Selling online from Washington",
        paragraphs: [
          "Washington has a state sales tax plus local rates that depend on where the order is delivered, and businesses also pay the state's business and occupation (B&O) tax on gross receipts. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Contractor registration and licences",
        paragraphs: [
          "Washington contractors register with the Department of Labor & Industries (L&I), and registered contractors are expected to show their registration number in their advertising. We put your registration number on your website, alongside any other licences you give us, so customers can look you up.",
          "Every site includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus. We can't give legal advice, so check with your lawyer if you're unsure whether a rule applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts. If your business is in Vancouver, British Columbia rather than Vancouver, Washington, see our Vancouver, BC page for Canadian dollar details.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Washington State?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Seattle or elsewhere in Washington?",
        a: "No. We're a remote team and work with Washington businesses online, with calls scheduled in Pacific time.",
      },
      {
        q: "Does the My Health My Data Act affect my website?",
        a: "It can if your business collects health-related information, for example through a booking or enquiry form at a clinic, gym or wellness business. We build forms that collect only what you need and keep that data away from ad trackers, and your lawyer can confirm what the law requires of you.",
      },
      {
        q: "Should my contractor registration number be on my website?",
        a: "Washington expects registered contractors to show their L&I registration number in advertising, and your website counts. We add it to your site, usually in the footer and on your contact page.",
      },
      {
        q: "Can you build a website for my winery or tasting room?",
        a: "Yes. We build winery websites with tasting bookings, events, a wine club sign-up and an online shop. Selling and shipping wine has its own licence and age-check rules, so confirm those with your licensing adviser.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-idaho", "/web-design-vancouver", "/industries/contractor-web-design", "/pricing"],
  },
  {
    path: "/web-design-massachusetts",
    kind: "service",
    label: "Web Design in Massachusetts",
    areaServed: ["Massachusetts"],
    areaServedType: "State",
    title: "Web Design for Massachusetts Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Massachusetts small businesses in Boston, Worcester, Springfield, Cambridge and Cape Cod, from clinics to contractors. From $300.",
    eyebrow: "Massachusetts",
    h1: "Affordable Web Design for Massachusetts Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Massachusetts small businesses from $300, working remotely on Eastern time. You see and approve a design before we build, and you own the finished site.",
      "Massachusetts small businesses include life science and tech startups around Cambridge and Boston, clinics, tutors and professional services that serve the state's universities and hospitals, seafood and fishing businesses on the South Coast, cranberry growers and farms, and tourism and rental businesses on Cape Cod, Martha's Vineyard and Nantucket. We design and build websites for businesses across the state, including Boston, Worcester, Springfield, Cambridge, Lowell, Quincy, New Bedford and the Cape. We're a remote team, not a local studio, so you don't pay for Boston office rent.",
    ],
    sections: [
      {
        heading: "What we build for Massachusetts businesses",
        bullets: [
          "Startup and B2B websites for Cambridge and Boston companies, with clear product pages, team pages and demo or contact forms",
          "Clinic, therapy, dental and wellness websites with online booking and clear service pages",
          "Tutoring, coaching and education websites for families and students, with course pages and enquiry forms",
          "Seasonal rental, inn and tourism websites for Cape Cod and the islands, with galleries, availability and direct booking",
          "Seafood, farm and food producer websites with product pages and online ordering",
          "Home improvement and trades websites with quote forms, service areas and your registration number shown clearly",
        ],
      },
      {
        heading: "Massachusetts data security rules (201 CMR 17.00)",
        paragraphs: [
          "Massachusetts has its own data security regulation, 201 CMR 17.00, for businesses that hold personal information about Massachusetts residents. Among other things, it expects a written information security program and reasonable safeguards for that data.",
          "Your website can make this easier. We keep forms short, avoid collecting sensitive details you don't need, send enquiries securely to your email or CRM, use https everywhere, and keep logins, updates and backups in order. We can't tell you what the regulation requires of your business; ask your lawyer or IT adviser.",
        ],
      },
      {
        heading: "Selling online from Massachusetts",
        paragraphs: [
          "Massachusetts charges a 6.25% statewide sales tax, with no extra local sales tax on most goods, and some items have their own rules (for example, most clothing under $175 is exempt). An online store needs these tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Home improvement contractor registration",
        paragraphs: [
          "Home improvement contractors in Massachusetts register with the state, and the registration number is expected to appear in their advertising. We put your registration number, and any construction supervisor licence you hold, on your website so homeowners can check you.",
          "Every site includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus. We can't give legal advice, so check with your lawyer if you're unsure whether a rule applies to you.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Massachusetts?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Boston or elsewhere in Massachusetts?",
        a: "No. We're a remote team and work with Massachusetts businesses online, with calls scheduled in Eastern time.",
      },
      {
        q: "Does 201 CMR 17.00 affect my website?",
        a: "It can if your website collects personal information about Massachusetts residents, for example through forms or an online store. We build forms that collect only what you need and keep the site secure, and your lawyer or IT adviser can confirm what the regulation requires of you.",
      },
      {
        q: "Should my home improvement registration number be on my website?",
        a: "Massachusetts expects registered home improvement contractors to show their registration number in advertising, and your website counts. We add it to your site, usually in the footer and on your contact page.",
      },
      {
        q: "Can you build a booking website for my Cape Cod rental or inn?",
        a: "Yes. We can build a site with photos, availability and online booking through a booking tool, so guests can book you directly. Your rental terms and policies should come from you or your lawyer.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/blog/small-business-website-security", "/industries/contractor-web-design", "/pricing"],
  },
  {
    path: "/web-design-ohio",
    kind: "service",
    label: "Web Design in Ohio",
    areaServed: ["Ohio"],
    areaServedType: "State",
    title: "Web Design for Ohio Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Ohio small businesses in Columbus, Cleveland, Cincinnati, Toledo, Akron and Dayton, from manufacturers to clinics. From $300.",
    eyebrow: "Ohio",
    h1: "Affordable Web Design for Ohio Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Ohio small businesses from $300, working remotely on Eastern time. You see and approve a design before we build, and you own the finished site.",
      "Ohio small businesses include manufacturers and industrial suppliers, logistics and trucking firms, insurance and financial services around Columbus, clinics and healthcare practices, farms and food producers, trades and home services, and tourism and rental businesses along Lake Erie. We design and build websites for businesses across the state, including Columbus, Cleveland, Cincinnati, Toledo, Akron and Dayton. We're a remote team, not a local studio, so you don't pay for a downtown office.",
    ],
    sections: [
      {
        heading: "What we build for Ohio businesses",
        bullets: [
          "Manufacturer and industrial supplier websites with product and capability pages, spec downloads and request-a-quote forms",
          "Logistics, trucking and B2B services websites that explain what you do and make it easy to get a quote",
          "Clinic, dental, therapy and wellness websites with clear service pages and online booking",
          "Insurance, accounting, legal and financial adviser websites that build trust before the first call",
          "Farm, brewery, food producer and farm-market websites with product pages and online ordering",
          "Lake Erie and Hocking Hills rental, lodging and tourism websites with galleries and direct booking",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
        ],
      },
      {
        heading: "Ohio's cybersecurity safe harbor",
        paragraphs: [
          "Ohio's Data Protection Act gives businesses a legal defence in some data breach lawsuits if they had a written cybersecurity program that follows a recognised framework. Whether it fits your business is a question for your lawyer or IT adviser.",
          "Your website is one part of that picture. We keep forms short, avoid collecting details you don't need, send enquiries securely to your email or CRM, use https everywhere, and keep logins, updates and backups in order. We can't give legal advice, so check with a professional before relying on any rule.",
        ],
      },
      {
        heading: "Selling online from Ohio",
        paragraphs: [
          "Ohio has a 5.75% state sales tax, and counties and transit authorities add their own rates, so the total depends on where the buyer is. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Trade licences on your website",
        paragraphs: [
          "Some trades in Ohio, such as electrical, plumbing, HVAC and refrigeration, are licensed through the Ohio Construction Industry Licensing Board, and many cities and counties have their own contractor registration. Which rules apply depends on your trade and where you work.",
          "We show the licence or registration details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Ohio?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Columbus, Cleveland or Cincinnati?",
        a: "No. We're a remote team and work with Ohio businesses online, with calls scheduled in Eastern time.",
      },
      {
        q: "Can you build a website for a manufacturer or industrial supplier?",
        a: "Yes. We build clear product and capability pages, downloadable spec sheets and request-a-quote forms, so buyers can find what you make and contact you easily.",
      },
      {
        q: "Does Ohio's Data Protection Act mean my website needs something special?",
        a: "The law is about having a written cybersecurity program, not about a particular website feature. We build secure sites with short forms, https and regular updates, and your lawyer or IT adviser can tell you what your program should include.",
      },
      {
        q: "Can you show my licence or registration on my website?",
        a: "Yes. Send us your licence or registration details and we add them to your footer and contact page. Which licences you need depends on your trade and your city or county, so check with the relevant board or your local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-kentucky", "/blog/small-business-website-security", "/industries/contractor-web-design", "/pricing"],
  },
  {
    path: "/web-design-michigan",
    kind: "service",
    label: "Web Design in Michigan",
    areaServed: ["Michigan"],
    areaServedType: "State",
    title: "Web Design for Michigan Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Michigan small businesses in Detroit, Grand Rapids, Ann Arbor, Lansing and Traverse City, from auto suppliers to resorts. From $300.",
    eyebrow: "Michigan",
    h1: "Affordable Web Design for Michigan Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Michigan small businesses from $300, working remotely, mostly on Eastern time. You see and approve a design before we build, and you own the finished site.",
      "Michigan small businesses include automotive suppliers and machine shops, furniture and office-product makers around Grand Rapids, university and healthcare services around Ann Arbor, craft breweries and restaurants, trades and home services, and tourism and rental businesses along the Great Lakes, in Traverse City and in the Upper Peninsula. We design and build websites for businesses across the state, including Detroit, Grand Rapids, Ann Arbor, Lansing, Flint and Kalamazoo. We're a remote team, not a local studio, so you don't pay for a downtown office.",
    ],
    sections: [
      {
        heading: "What we build for Michigan businesses",
        bullets: [
          "Automotive supplier, tooling and manufacturing websites with capability pages, certifications and request-a-quote forms",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, therapy and wellness websites with clear service pages and online booking",
          "Restaurant, brewery, cidery and winery websites with menus, events and online ordering",
          "Cottage, cabin and resort websites for Northern Michigan, the Lake Michigan shore and the Upper Peninsula, with galleries and direct booking",
          "Cherry, apple and other farm and farm-market websites with product pages and online ordering",
          "Professional services websites for accountants, lawyers and advisers that build trust before the first call",
        ],
      },
      {
        heading: "Seasonal and tourism businesses",
        paragraphs: [
          "Many Michigan businesses make most of their money in a short season, such as summer on the lakes or fall colour and winter sports in the north. A good website for these businesses shows availability and prices clearly, loads fast on a phone and lets guests book or enquire without calling.",
          "We build the pages that guests search for, such as rooms or rentals, local activities, getting there and FAQs, and we keep your booking or enquiry form simple. We can't give legal advice on short-term rental rules, which differ by city and township, so check local requirements before you list.",
        ],
      },
      {
        heading: "Customer data and breach notices",
        paragraphs: [
          "Michigan's Identity Theft Protection Act requires businesses that hold residents' personal information to notify them in some cases when that information is breached. Whether it applies to you is a question for your lawyer.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, send enquiries securely to your email or CRM, use https everywhere, and keep logins, updates and backups in order. We can't give legal advice, so check with a professional before relying on any rule.",
        ],
      },
      {
        heading: "Selling online from Michigan",
        paragraphs: [
          "Michigan has a 6% state sales tax, and it has no separate city or county sales taxes, which keeps rates simpler than in many states. An online store still needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Trade licences on your website",
        paragraphs: [
          "Some trades in Michigan, such as residential builders and maintenance and alteration contractors, are licensed by the state's Department of Licensing and Regulatory Affairs, and electricians, plumbers and mechanical contractors have their own licensing. Which rules apply depends on your trade and where you work.",
          "We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Michigan?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Detroit, Grand Rapids or Ann Arbor?",
        a: "No. We're a remote team and work with Michigan businesses online, with calls scheduled to suit your time zone.",
      },
      {
        q: "Can you build a website for an automotive supplier or manufacturer?",
        a: "Yes. We build clear capability and product pages, downloadable spec sheets and request-a-quote forms, so buyers can find what you make and contact you easily.",
      },
      {
        q: "Can you build a booking website for a cottage, cabin or resort?",
        a: "Yes. We build rental and lodging websites with photo galleries, rates, availability and a booking or enquiry form. Short-term rental rules differ by city and township, so check local requirements, as we can't give legal advice.",
      },
      {
        q: "Can you show my licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/blog/small-business-website-security", "/blog/online-booking-for-small-business-website", "/pricing"],
  },
  {
    path: "/web-design-tennessee",
    kind: "service",
    label: "Web Design in Tennessee",
    areaServed: ["Tennessee"],
    areaServedType: "State",
    title: "Web Design for Tennessee Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Tennessee small businesses in Nashville, Memphis, Knoxville and Chattanooga, from healthcare firms to Smoky Mountains rentals. From $300.",
    eyebrow: "Tennessee",
    h1: "Affordable Web Design for Tennessee Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Tennessee small businesses from $300, working remotely and scheduling calls in Eastern or Central time to suit you. You see and approve a design before we build, and you own the finished site.",
      "Tennessee small businesses include healthcare and health-services firms around Nashville, music and entertainment businesses, logistics and distribution companies around Memphis, automotive and manufacturing suppliers, whiskey and craft food producers, trades and home services, and tourism and rental businesses in the Great Smoky Mountains, in Gatlinburg and Pigeon Forge and across the state. We design and build websites for businesses across Tennessee, including Nashville, Memphis, Knoxville, Chattanooga, Clarksville and Murfreesboro. We're a remote team, not a local studio, so you don't pay for a downtown office.",
    ],
    sections: [
      {
        heading: "What we build for Tennessee businesses",
        bullets: [
          "Healthcare, clinic, dental and wellness websites with clear service pages and online booking",
          "Music studio, venue, event and creative-business websites with galleries, schedules and ticket or booking links",
          "Logistics, distribution and manufacturing websites with capability pages and request-a-quote forms",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Cabin, rental and attraction websites for the Smoky Mountains and across the state, with galleries and direct booking",
          "Distillery, brewery, restaurant and farm-market websites with menus, tours, events and online ordering",
          "Professional services websites for accountants, lawyers and advisers that build trust before the first call",
        ],
      },
      {
        heading: "Visitor and tourism businesses",
        paragraphs: [
          "Tourism is a big part of the economy in places like Nashville, Memphis and the Smoky Mountains. Visitors search on their phones, often while travelling, so a website for a rental, tour or attraction should load fast, show prices and availability clearly and let guests book or enquire in a few taps.",
          "We build the pages visitors search for, such as rooms or rentals, things to do nearby, getting there and FAQs. We can't give legal advice on short-term rental rules, which differ by city and county, so check local requirements before you list.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Tennessee has a data breach notification law, and a state consumer privacy law, the Tennessee Information Protection Act, that applies mainly to larger businesses meeting its revenue and data-volume thresholds. Most small businesses fall below those thresholds, but whether a rule applies to you is a question for your lawyer.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, send enquiries securely to your email or CRM, use https everywhere, and keep logins, updates and backups in order. We can't give legal advice, so check with a professional before relying on any rule.",
        ],
      },
      {
        heading: "Selling online from Tennessee",
        paragraphs: [
          "Tennessee charges a state sales tax, and cities and counties add local sales taxes on top, so the total rate depends on where the sale is taxed. An online store still needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Trade licences on your website",
        paragraphs: [
          "Some trades in Tennessee are licensed at state level, for example contractors through the Tennessee Board for Licensing Contractors for jobs above a set value, and electricians and plumbers have their own licensing. Which rules apply depends on your trade, the size of the job and where you work.",
          "We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Tennessee?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Nashville, Memphis or Knoxville?",
        a: "No. We're a remote team and work with Tennessee businesses online, with calls scheduled to suit your time zone, whether you're on Eastern or Central time.",
      },
      {
        q: "Can you build a website for a healthcare or wellness business?",
        a: "Yes. We build clear service pages, provider profiles and online booking. We keep forms short and don't ask for health details you don't need. Which privacy rules apply to you is a question for your lawyer or compliance adviser.",
      },
      {
        q: "Can you build a booking website for a cabin, rental or attraction?",
        a: "Yes. We build rental and attraction websites with photo galleries, rates, availability and a booking or enquiry form. Short-term rental rules differ by city and county, so check local requirements, as we can't give legal advice.",
      },
      {
        q: "Can you show my licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-mississippi", "/web-design-arkansas", "/web-design-alabama", "/web-design-kentucky", "/blog/small-business-website-security", "/blog/online-booking-for-small-business-website", "/pricing"],
  },
  {
    path: "/web-design-maryland",
    kind: "service",
    label: "Web Design in Maryland",
    areaServed: ["Maryland"],
    areaServedType: "State",
    title: "Web Design for Maryland Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Maryland small businesses in Baltimore, Bethesda, Annapolis and Frederick, from biotech and healthcare to Chesapeake seafood. From $300.",
    eyebrow: "Maryland",
    h1: "Affordable Web Design for Maryland Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Maryland small businesses from $300, working remotely and scheduling calls in Eastern time. You see and approve a design before we build, and you own the finished site.",
      "Maryland small businesses include biotech and health-services firms along the I-270 corridor and around Baltimore, government contractors and cybersecurity firms near Fort Meade and Washington, DC, professional and financial services, Chesapeake Bay seafood and watermen, Eastern Shore farms, and tourism and rental businesses in Ocean City, Annapolis and Deep Creek Lake. We design and build websites for businesses across Maryland, including Baltimore, Bethesda, Rockville, Annapolis, Frederick, Columbia and Silver Spring. We're a remote team, not a local studio, so you don't pay for a downtown office.",
    ],
    sections: [
      {
        heading: "What we build for Maryland businesses",
        bullets: [
          "Biotech, clinic, dental and wellness websites with clear service pages and online booking",
          "Government-contractor and professional services websites that explain capabilities, certifications and how to get in touch",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Seafood, restaurant, farm-market and brewery websites with menus, seasonal items, events and online ordering",
          "Rental, marina and attraction websites for Ocean City, the Bay and western Maryland, with galleries and direct booking",
          "Online stores for Maryland makers and retailers, built on Shopify or WooCommerce",
          "Accountant, lawyer and adviser websites that build trust before the first call",
        ],
      },
      {
        heading: "Contractors and professional firms near Washington, DC",
        paragraphs: [
          "Many Maryland firms sell to government agencies and larger contractors. Buyers in that world check a website quickly and carefully, so the site should say plainly what you do, who you serve and how to contact you, with any certifications or contract vehicles you hold shown accurately.",
          "We build clear capability pages, short contact forms and fast, accessible pages. We only publish facts you give us, and we never add claims about clients or results you can't back up.",
        ],
      },
      {
        heading: "Visitor and seasonal businesses",
        paragraphs: [
          "Ocean City, Annapolis, the Chesapeake Bay and Deep Creek Lake bring visitors who search on their phones, often while travelling. A website for a rental, charter, restaurant or attraction should load fast, show rates and hours clearly, and let guests book or enquire in a few taps.",
          "We build the pages visitors search for, such as rooms or rentals, things to do nearby, getting there and FAQs. We can't give legal advice on short-term rental or licensing rules, which differ by county and town, so check local requirements before you list.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Maryland has a data breach notification law and a consumer privacy law, the Maryland Online Data Privacy Act, whose thresholds are based on how many Maryland residents' personal data a business handles. Whether it applies to you depends on your size and the data you collect, so ask your lawyer.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, send enquiries securely to your email or CRM, use https everywhere, and keep logins, updates and backups in order. We can't give legal advice, so check with a professional before relying on any rule.",
        ],
      },
      {
        heading: "Selling online from Maryland",
        paragraphs: [
          "Maryland charges a single statewide sales tax and does not add separate local sales taxes, but some items are taxed differently, so an online store still needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Home improvement licences on your website",
        paragraphs: [
          "Maryland licenses home improvement contractors through the Maryland Home Improvement Commission, and other trades such as electricians and plumbers have their own licensing. Which rules apply depends on your trade and the work you do, and advertising rules can include showing your licence number.",
          "We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Maryland?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Baltimore, Annapolis or Bethesda?",
        a: "No. We're a remote team and work with Maryland businesses online, with calls scheduled to suit Eastern time.",
      },
      {
        q: "Can you build a website for a government contractor or professional firm?",
        a: "Yes. We build clear capability pages, short contact forms and fast, accessible pages. We only show certifications and details you give us. Contract and procurement rules are a question for your own advisers.",
      },
      {
        q: "Can you build a booking website for a rental, charter or attraction?",
        a: "Yes. We build rental and attraction websites with photo galleries, rates, availability and a booking or enquiry form. Short-term rental rules differ by county and town, so check local requirements, as we can't give legal advice.",
      },
      {
        q: "Can you show my licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/blog/small-business-website-security", "/blog/online-booking-for-small-business-website", "/pricing"],
  },
  {
    path: "/web-design-pennsylvania",
    kind: "service",
    label: "Web Design in Pennsylvania",
    areaServed: ["Pennsylvania"],
    areaServedType: "State",
    title: "Web Design for Pennsylvania Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Pennsylvania small businesses in Pittsburgh, Harrisburg, Lancaster, Allentown and the Poconos, from healthcare to tourism. From $300.",
    eyebrow: "Pennsylvania",
    h1: "Affordable Web Design for Pennsylvania Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Pennsylvania small businesses from $300, working remotely and scheduling calls in Eastern time. You see and approve a design before we build, and you own the finished site.",
      "Pennsylvania small businesses include healthcare and university-linked firms in Pittsburgh, manufacturers and suppliers across the state, farms and food producers around Lancaster, trades and home services, breweries and wineries, and tourism and rental businesses in the Poconos, Hershey and Lake Erie. We design and build websites for businesses across Pennsylvania, including Pittsburgh, Harrisburg, Lancaster, Allentown, Erie, Scranton and State College. If you're in Philadelphia, see our Philadelphia page. We're a remote team, not a local studio, so you don't pay for a downtown office.",
    ],
    sections: [
      {
        heading: "What we build for Pennsylvania businesses",
        bullets: [
          "Clinic, dental and wellness websites with clear service pages and online booking",
          "Manufacturer and supplier websites that show products, capabilities and a simple request-a-quote form",
          "Trades and home services websites with quote forms, service areas and your registration details shown clearly",
          "Farm, market, brewery, winery and restaurant websites with menus, seasonal items, events and online ordering",
          "Rental, resort and attraction websites for the Poconos, Lancaster County and Lake Erie, with galleries and direct booking",
          "Online stores for Pennsylvania makers and retailers, built on Shopify or WooCommerce",
          "Accountant, lawyer and adviser websites that build trust before the first call",
        ],
      },
      {
        heading: "Manufacturers, suppliers and trades",
        paragraphs: [
          "Many Pennsylvania firms sell to other businesses, often by referral or by a buyer searching for a specific part, service or capability. A website for that kind of company should say plainly what you make or do, which industries you serve and how to ask for a quote.",
          "We build clear product and capability pages, short quote forms and fast, accessible pages that work on a phone in the workshop or on site. We only publish facts you give us, and we never add claims about clients or results you can't back up.",
        ],
      },
      {
        heading: "Visitor and seasonal businesses",
        paragraphs: [
          "The Poconos, Lancaster County, Hershey and Lake Erie bring visitors who search on their phones, often while travelling. A website for a rental, restaurant, farm stand or attraction should load fast, show rates and hours clearly, and let guests book or enquire in a few taps.",
          "We build the pages visitors search for, such as rooms or rentals, things to do nearby, getting there and FAQs. We can't give legal advice on short-term rental or licensing rules, which differ by municipality, so check local requirements before you list.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Pennsylvania has a data breach notification law that can require a business to notify affected residents if certain personal information is exposed. Whether and how it applies to you depends on the data you hold, so ask your lawyer.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, send enquiries securely to your email or CRM, use https everywhere, and keep logins, updates and backups in order. We can't give legal advice, so check with a professional before relying on any rule.",
        ],
      },
      {
        heading: "Selling online from Pennsylvania",
        paragraphs: [
          "Pennsylvania charges a state sales tax, and some areas, such as Philadelphia and Allegheny County, add a local rate. Some items, including many clothing items, are treated differently, so an online store still needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Contractor registration on your website",
        paragraphs: [
          "Pennsylvania's Home Improvement Consumer Protection Act requires many home improvement contractors to register with the Attorney General's office, and the registration number is generally expected in advertising and contracts. Some trades and some towns have their own licences too, and the rules depend on your work, so check with the relevant office.",
          "We show the registration or licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also includes a clear privacy policy and follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Pennsylvania?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Pittsburgh, Harrisburg or Lancaster?",
        a: "No. We're a remote team and work with Pennsylvania businesses online, with calls scheduled to suit Eastern time.",
      },
      {
        q: "Can you build a website for a manufacturer or supplier?",
        a: "Yes. We build clear product and capability pages, short quote forms and fast, accessible pages. We only show certifications and details you give us.",
      },
      {
        q: "Can you build a booking website for a rental, farm stay or attraction?",
        a: "Yes. We build rental and attraction websites with photo galleries, rates, availability and a booking or enquiry form. Short-term rental rules differ by municipality, so check local requirements, as we can't give legal advice.",
      },
      {
        q: "Can you show my contractor registration number on my website?",
        a: "Yes. Send us your registration or licence details and we add them to your footer and contact page. Which ones you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-philadelphia", "/blog/small-business-website-security", "/blog/online-booking-for-small-business-website", "/pricing"],
  },
  {
    path: "/web-design-minnesota",
    kind: "service",
    label: "Web Design in Minnesota",
    areaServed: ["Minnesota"],
    areaServedType: "State",
    title: "Web Design for Minnesota Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Minnesota small businesses in Minneapolis, St. Paul, Rochester, Duluth and lake country, from clinics to resorts. From $300.",
    eyebrow: "Minnesota",
    h1: "Affordable Web Design for Minnesota Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Minnesota small businesses from $300, working remotely and scheduling calls in Central time. You see and approve a design before we build, and you own the finished site.",
      "Minnesota small businesses include health care and medical technology firms around Rochester and the Twin Cities, food and agriculture businesses, professional services, trades and home services, and cabins, resorts, outfitters and restaurants in lake country and along Lake Superior. We design and build websites for businesses across Minnesota, including Minneapolis, St. Paul, Rochester, Duluth, Bloomington and St. Cloud. We're a remote team, not a local studio, so you don't pay for a downtown office.",
    ],
    sections: [
      {
        heading: "What we build for Minnesota businesses",
        bullets: [
          "Clinic, dental, therapy and wellness websites with clear service pages and online booking",
          "Small manufacturer and supplier websites that show capabilities and a simple request-a-quote form",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Cabin, resort, outfitter and guide websites with galleries, rates, availability and direct booking",
          "Farm, market, brewery, bakery and restaurant websites with menus, seasonal items, events and online ordering",
          "Online stores for Minnesota makers and retailers, built on Shopify or WooCommerce",
          "Accountant, lawyer and adviser websites that build trust before the first call",
        ],
      },
      {
        heading: "Lake country and seasonal businesses",
        paragraphs: [
          "Minnesota's lakes, the North Shore and the northern woods bring visitors in short seasons, such as fishing, boating, summer cabins and winter sports. Most of them search on a phone and compare several places in a few minutes.",
          "A website for a cabin, resort or outfitter should load fast, show rates, dates and what's included, and let guests book or enquire in a few taps. We build the pages visitors search for, such as rentals, things to do nearby, getting there and FAQs, and we can set up seasonal banners you can change yourself. We can't give legal advice on short-term rental or licensing rules, which differ by city and county, so check local requirements before you list.",
        ],
      },
      {
        heading: "Health care and professional services",
        paragraphs: [
          "Health care is a major employer in Minnesota, and many small clinics, therapists and wellness businesses rely on new patients finding them online. Their websites need plain service pages, clear contact and booking options, and careful handling of personal details.",
          "We keep health-related forms short, avoid asking for sensitive details you don't need, and send enquiries securely to your email or CRM. If you handle patient records, check with your lawyer which health privacy rules apply to you, as we can't give legal advice.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Minnesota has a consumer data privacy law and a data breach notification law. The privacy law is aimed mainly at businesses that handle a large amount of personal data and has exemptions, so many small businesses fall outside it, but whether it applies to you depends on the data you hold. Ask your lawyer.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site. We can't give legal advice, so check with a professional before relying on any rule.",
        ],
      },
      {
        heading: "Selling online from Minnesota",
        paragraphs: [
          "Minnesota charges a state sales tax, and some cities and areas add local taxes. Some items, including most clothing, are treated differently, so an online store still needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Contractor licensing on your website",
        paragraphs: [
          "Minnesota requires many residential building and remodeling contractors to be licensed through the state Department of Labor and Industry, and some trades have their own licences too. The rules depend on your work, so check with the relevant office.",
          "We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Minnesota?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Minneapolis, Rochester or Duluth?",
        a: "No. We're a remote team and work with Minnesota businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a booking website for a cabin, resort or outfitter?",
        a: "Yes. We build rental and guide websites with photo galleries, rates, availability and a booking or enquiry form. Short-term rental rules differ by city and county, so check local requirements, as we can't give legal advice.",
      },
      {
        q: "Can you build a website for a clinic or therapist?",
        a: "Yes. We build clear service pages, online booking and short, secure contact forms. If you handle patient records, ask your lawyer which health privacy rules apply, as we can't give legal advice.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-iowa", "/blog/online-booking-for-small-business-website", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-missouri",
    kind: "service",
    label: "Web Design in Missouri",
    areaServed: ["Missouri"],
    areaServedType: "State",
    title: "Web Design for Missouri Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Missouri small businesses in Kansas City, St. Louis, Springfield, Columbia and the Ozarks, from trades to resorts. From $300.",
    eyebrow: "Missouri",
    h1: "Affordable Web Design for Missouri Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Missouri small businesses from $300, working remotely and scheduling calls in Central time. You see and approve a design before we build, and you own the finished site.",
      "Missouri small businesses include logistics and distribution firms, manufacturers and suppliers, health care and bioscience companies, farms and food producers, trades and home services, and tourism businesses in Branson, the Lake of the Ozarks and the Ozark hills. We design and build websites for businesses across Missouri, including Kansas City, St. Louis, Springfield, Columbia and Jefferson City. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Missouri businesses",
        bullets: [
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Manufacturer, supplier and logistics websites that show capabilities and a simple request-a-quote form",
          "Clinic, dental, therapy and wellness websites with clear service pages and online booking",
          "Resort, cabin, show venue and attraction websites with galleries, rates, availability and direct booking",
          "Farm, market, winery, brewery, barbecue and restaurant websites with menus, events and online ordering",
          "Online stores for Missouri makers and retailers, built on Shopify or WooCommerce",
          "Accountant, lawyer, insurance and real estate websites that build trust before the first call",
        ],
      },
      {
        heading: "Branson, the Lake of the Ozarks and seasonal visitors",
        paragraphs: [
          "Branson and the Lake of the Ozarks draw visitors for shows, lakes, boating and family trips, mostly in warmer months. Most of them search on a phone and compare several places in a few minutes.",
          "A website for a rental, resort, boat business or attraction should load fast, show rates, dates and what's included, and let guests book or enquire in a few taps. We build the pages visitors search for, such as rooms and rentals, things to do nearby, getting there and FAQs, and we can add seasonal banners you can change yourself. Short-term rental and licensing rules differ by city and county, and we can't give legal advice, so check local requirements before you list.",
        ],
      },
      {
        heading: "Kansas City and St. Louis: two different markets",
        paragraphs: [
          "Kansas City and St. Louis are Missouri's two largest metro areas, and customers in each tend to search for businesses near their own part of the city. The Kansas City area also crosses into Kansas, so a service business there may serve customers in both states.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in either city.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Missouri has a data breach notification law, and other privacy rules may apply depending on your industry, your customers and the data you hold. Which rules apply to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Missouri",
        paragraphs: [
          "Missouri charges a state sales tax, and cities and other local areas add their own. An online store still needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Contractor licensing on your website",
        paragraphs: [
          "Licensing for contractors and trades in Missouri depends on the trade and often on the city or county you work in, so requirements can differ from one place to the next. Check with the relevant local or state office.",
          "We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Missouri?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Kansas City or St. Louis?",
        a: "No. We're a remote team and work with Missouri businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a booking website for a resort, rental or attraction?",
        a: "Yes. We build rental and attraction websites with photo galleries, rates, availability and a booking or enquiry form. Short-term rental rules differ by city and county, so check local requirements, as we can't give legal advice.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade and location, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-kansas", "/web-design-nebraska", "/web-design-iowa", "/web-design-arkansas", "/blog/online-booking-for-small-business-website", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-indiana",
    kind: "service",
    label: "Web Design in Indiana",
    areaServed: ["Indiana"],
    areaServedType: "State",
    title: "Web Design for Indiana Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Indiana small businesses in Indianapolis, Fort Wayne, Evansville, South Bend and Bloomington, from manufacturers to trades. From $300.",
    eyebrow: "Indiana",
    h1: "Affordable Web Design for Indiana Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Indiana small businesses from $300, working remotely and scheduling calls to suit Eastern or Central time. You see and approve a design before we build, and you own the finished site.",
      "Indiana small businesses include manufacturers and suppliers, trucking and logistics firms, life science and health care companies, farms and agribusiness, trades and home services, and shops, restaurants and attractions in college towns and small cities. We design and build websites for businesses across Indiana, including Indianapolis, Fort Wayne, Evansville, South Bend, Bloomington and Carmel. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Indiana businesses",
        bullets: [
          "Manufacturer, fabricator and supplier websites that show capabilities, certifications and a simple request-a-quote form",
          "Trucking, logistics and warehouse websites with clear service areas and contact routes",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, therapy and wellness websites with clear service pages and online booking",
          "Farm, market, restaurant, brewery and winery websites with menus, events and online ordering",
          "Online stores for Indiana makers and retailers, built on Shopify or WooCommerce",
          "Accountant, lawyer, insurance and real estate websites that build trust before the first call",
        ],
      },
      {
        heading: "Manufacturers and B2B suppliers",
        paragraphs: [
          "Indiana has a large base of manufacturers and suppliers, and many of their buyers are other businesses. Those buyers often check a website before they ask for a quote, looking for what you make, the materials and tolerances you work with, your certifications and how to reach a real person.",
          "We build clear pages for each product or capability, a spec and equipment section, a short quote form that asks for the details you need, and fast-loading pages that work on a phone in a plant or on a truck. We only publish certifications and customer names you give us permission to show.",
        ],
      },
      {
        heading: "Indianapolis, Fort Wayne, Evansville and the college towns",
        paragraphs: [
          "Indianapolis is the state's largest market, with Fort Wayne, Evansville and South Bend each serving their own regions, and college towns such as Bloomington and West Lafayette serving a mix of students, staff and families. Customers in each place usually search for businesses near them.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these cities.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Indiana has a data breach notification law and a consumer data privacy law, and other rules may apply depending on your industry, your customers and the data you hold. The privacy law is aimed mainly at businesses that handle large amounts of personal data, so many small businesses fall outside it. Whether it applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Indiana",
        paragraphs: [
          "Indiana charges a single statewide sales tax and, as far as we know, cities and counties don't add their own sales tax. An online store still needs its tax settings checked by your accountant before launch, including what you sell and where your customers are. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zones and licensing on your website",
        paragraphs: [
          "Most of Indiana is on Eastern time, while some counties in the northwest, near Chicago, and the southwest, near Evansville, are on Central time. If you take bookings or show opening hours, we make sure the times are clear for your customers.",
          "Licensing for contractors and trades in Indiana depends on the trade, and some requirements are set by the state and others by the city or county you work in. Check with the relevant office. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Indiana?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Indianapolis or Fort Wayne?",
        a: "No. We're a remote team and work with Indiana businesses online, with calls scheduled to suit your time zone.",
      },
      {
        q: "Can you build a website for a manufacturer or supplier?",
        a: "Yes. We build manufacturer and supplier websites with product or capability pages, a quote request form and clear contact details. We only show certifications and customer names you have permission to publish.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade and location, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-kentucky", "/blog/small-business-website-security", "/blog/what-pages-does-a-small-business-website-need", "/pricing"],
  },
  {
    path: "/web-design-wisconsin",
    kind: "service",
    label: "Web Design in Wisconsin",
    areaServed: ["Wisconsin"],
    areaServedType: "State",
    title: "Web Design for Wisconsin Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Wisconsin small businesses in Milwaukee, Madison, Green Bay, Appleton and Eau Claire, from manufacturers to tourism. From $300.",
    eyebrow: "Wisconsin",
    h1: "Affordable Web Design for Wisconsin Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Wisconsin small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Wisconsin small businesses include manufacturers and metal fabricators, dairy, cheese and farm businesses, breweries and restaurants, health care and insurance firms, trades and home services, and resorts, cabins and attractions in tourist areas. We design and build websites for businesses across Wisconsin, including Milwaukee, Madison, Green Bay, Appleton, Eau Claire and La Crosse. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Wisconsin businesses",
        bullets: [
          "Manufacturer, fabricator and supplier websites that show capabilities and a simple request-a-quote form",
          "Dairy, cheese, farm stand and farmers market websites with product pages, seasonal updates and online ordering",
          "Brewery, restaurant, supper club and cafe websites with menus, events and reservations",
          "Resort, cabin, campground and outfitter websites with online booking and clear seasonal information",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, insurance and accountant websites that build trust before the first call",
          "Online stores for Wisconsin makers and retailers, built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Manufacturers, farms and food producers",
        paragraphs: [
          "Wisconsin has a long tradition of manufacturing and of dairy and food production. Buyers, whether other businesses or shoppers, usually look at a website before they call, checking what you make, how to order and whether a real person will answer.",
          "We build clear pages for each product or capability, a short quote or order form that asks for the details you need, and fast pages that work on a phone in a shop or on a farm. Food producers can add a simple online store, with shipping options you choose. We only publish certifications and customer names you give us permission to show.",
        ],
      },
      {
        heading: "Milwaukee, Madison, Green Bay and the Northwoods",
        paragraphs: [
          "Milwaukee and Madison are the largest markets, with Green Bay, Appleton, Eau Claire and La Crosse serving their own regions. Tourist areas such as Door County, the Wisconsin Dells and the northern lakes have businesses that depend on seasonal visitors, who usually search and book on their phones before they travel.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. For seasonal businesses we make opening dates, rates and booking easy to update. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Wisconsin has a data breach notification law, and other rules may apply depending on your industry, your customers and the data you hold. If you have customers in other states or countries, their laws can apply too. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Wisconsin",
        paragraphs: [
          "Sales tax in Wisconsin can include local taxes on top of the state tax, depending on where the sale is made, and what you sell can change how it is taxed. An online store needs its tax settings checked by your accountant before launch, including where your customers are. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licensing on your website",
        paragraphs: [
          "Wisconsin is on Central time. If you take bookings or show opening hours, we make sure the times are clear, which matters for visitors travelling from other time zones.",
          "Licensing for contractors and trades in Wisconsin depends on the trade, and some credentials are issued by the state while others are set by your city or county. Check with the relevant office. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Wisconsin?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Milwaukee or Madison?",
        a: "No. We're a remote team and work with Wisconsin businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for a resort, cabin or seasonal business?",
        a: "Yes. We build websites with online booking, clear rates and opening dates, photo galleries and a simple way for you to update seasonal information.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade and location, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-iowa", "/blog/online-booking-for-small-business-website", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-oregon",
    kind: "service",
    label: "Web Design in Oregon",
    areaServed: ["Oregon"],
    areaServedType: "State",
    title: "Web Design for Oregon Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Oregon small businesses in Portland, Eugene, Salem, Bend and Medford, from craft food and wine to outdoor brands and trades. From $300.",
    eyebrow: "Oregon",
    h1: "Affordable Web Design for Oregon Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Oregon small businesses from $300, working remotely and scheduling calls to suit Pacific time. You see and approve a design before we build, and you own the finished site.",
      "Oregon small businesses include craft breweries, wineries and food makers, outdoor and apparel brands, farms and nurseries, trades and home services, tech and software firms, health and wellness practices, and lodges, rentals and guides serving visitors to the coast, the mountains and the high desert. We design and build websites for businesses across Oregon, including Portland, Eugene, Salem, Bend and Medford. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Oregon businesses",
        bullets: [
          "Brewery, distillery, winery, cafe and food maker websites with menus, events, tasting bookings and online ordering",
          "Outdoor, apparel and gear brand websites with online stores built on Shopify or WooCommerce",
          "Farm, nursery and farm stand websites with product pages, seasonal updates and pickup or delivery options",
          "Lodge, vacation rental, guide and outfitter websites with online booking and clear seasonal information",
          "Trades and home services websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, studio and wellness practice websites with online booking and clear service pages",
          "Software, design and consulting firm websites that explain what you do and make it easy to get in touch",
        ],
      },
      {
        heading: "Craft food, drink and outdoor brands",
        paragraphs: [
          "Oregon is known for craft beer, wine, food makers and outdoor brands, and customers usually look at a website before they visit, order or buy. They want to see what you make, where to find it and how to get it.",
          "We build clear product and menu pages, tasting and event listings, and online stores with shipping options you choose. Pages are fast on a phone, which is how most visitors browse on the road or at a trailhead. We only publish awards, certifications and customer names you give us permission to show.",
        ],
      },
      {
        heading: "Portland, Eugene, Salem, Bend and Medford",
        paragraphs: [
          "Portland is the largest market, with Eugene, Salem, Bend and Medford each serving their own regions. Coastal towns, the Columbia Gorge and the Cascades have businesses that depend on seasonal visitors, who usually search and book on their phones before they travel.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. For seasonal businesses we make opening dates, rates and booking easy to update. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Oregon has a data breach notification law and a consumer privacy law. Whether the privacy law applies depends on the size of your business and the amount of personal data you handle, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Oregon",
        paragraphs: [
          "Oregon does not have a state sales tax, but if you sell to customers in other states, their sales tax rules may apply to your orders. An online store needs its tax settings checked by your accountant before launch, including where your customers are. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licensing on your website",
        paragraphs: [
          "Most of Oregon is on Pacific time, with a small part of the east on Mountain time. If you take bookings or show opening hours, we make sure the times are clear, which matters for visitors travelling from other time zones.",
          "Construction contractors in Oregon are generally licensed through a state board, and other trades and professions have their own rules. Check with the relevant office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Oregon?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Portland or Bend?",
        a: "No. We're a remote team and work with Oregon businesses online, with calls scheduled to suit Pacific time.",
      },
      {
        q: "Can you build an online store for my brewery, winery or outdoor brand?",
        a: "Yes. We build online stores on Shopify or WooCommerce with product pages, shipping options and secure checkout. Rules on shipping alcohol vary, so check what applies to you before you sell.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade and location, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-idaho", "/blog/online-booking-for-small-business-website", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-utah",
    kind: "service",
    label: "Web Design in Utah",
    areaServed: ["Utah"],
    areaServedType: "State",
    title: "Web Design for Utah Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Utah small businesses in Salt Lake City, Provo, Ogden, St. George and Park City, from software firms to outdoor and tourism. From $300.",
    eyebrow: "Utah",
    h1: "Affordable Web Design for Utah Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Utah small businesses from $300, working remotely and scheduling calls to suit Mountain time. You see and approve a design before we build, and you own the finished site.",
      "Utah small businesses include software and tech start-ups, home builders and trades, health and wellness companies, online and direct-sales brands, outdoor and adventure operators, ski and resort lodging, farms and food makers, and professional firms. We design and build websites for businesses across Utah, including Salt Lake City, Provo and Orem, Ogden, St. George and Park City. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Utah businesses",
        bullets: [
          "Software, start-up and tech company websites that explain the product clearly and make it easy to book a demo or get in touch",
          "Online stores for wellness, supplement, apparel and gear brands built on Shopify or WooCommerce",
          "Home builder, remodeller and trades websites with quote forms, service areas and your licence details shown clearly",
          "Tour, guide, outfitter, lodge and vacation rental websites with online booking and clear seasonal information",
          "Clinic, dental, therapy and fitness studio websites with online booking and clear service pages",
          "Farm, bakery, cafe and food maker websites with menus, ordering and pickup details",
          "Accountant, lawyer, consultant and agency websites that build trust and bring in enquiries",
        ],
      },
      {
        heading: "Tech, online brands and professional firms",
        paragraphs: [
          "Utah has a large tech and online business community, so many of your customers and competitors are comfortable buying and comparing online. A clear, fast website is the first thing they judge you on.",
          "For software and service firms we write plain-English pages about what you do, who it's for and what it costs, with a clear next step. For online brands we build stores with the product pages, shipping options and secure checkout you choose. We only publish awards, certifications and customer names you give us permission to show.",
        ],
      },
      {
        heading: "Salt Lake City, Provo, Ogden, St. George and Park City",
        paragraphs: [
          "The Wasatch Front, from Ogden through Salt Lake City to Provo, is where most Utah businesses are based, while St. George and the south, and mountain towns such as Park City, depend more on visitors and seasonal trade. Visitors to the national parks, ski areas and lakes usually search and book on their phones before they travel.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. For seasonal businesses we make opening dates, rates and booking easy to update. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Utah has a data breach notification law and a consumer privacy law. Whether the privacy law applies depends on the size and revenue of your business and the amount of personal data you handle, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Utah",
        paragraphs: [
          "Sales tax in Utah can include both state and local amounts, and if you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licensing on your website",
        paragraphs: [
          "Utah is on Mountain time and observes daylight saving. If you take bookings or show opening hours, we make sure the times are clear, which matters for visitors travelling from other time zones.",
          "Construction contractors in Utah are generally licensed through the state, and other trades and professions have their own rules. Check with the relevant office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Utah?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Salt Lake City or Provo?",
        a: "No. We're a remote team and work with Utah businesses online, with calls scheduled to suit Mountain time.",
      },
      {
        q: "Can you build an online store for my wellness or gear brand?",
        a: "Yes. We build online stores on Shopify or WooCommerce with product pages, shipping options and secure checkout. Some products, such as supplements, have their own labelling and advertising rules, so check what applies before you sell.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade and location, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-idaho", "/blog/online-booking-for-small-business-website", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-nevada",
    kind: "service",
    label: "Web Design in Nevada",
    areaServed: ["Nevada"],
    areaServedType: "State",
    title: "Web Design for Nevada Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Nevada small businesses in Las Vegas, Henderson, Reno, Sparks and Carson City, from hospitality and events to trades. From $300.",
    eyebrow: "Nevada",
    h1: "Affordable Web Design for Nevada Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Nevada small businesses from $300, working remotely and scheduling calls to suit Pacific time. You see and approve a design before we build, and you own the finished site.",
      "Nevada small businesses include restaurants and bars, event, wedding and entertainment companies, tour and activity operators, short-term rental hosts, home builders and trades, logistics and warehouse suppliers, health and wellness clinics, and professional firms. We design and build websites for businesses across Nevada, including Las Vegas, Henderson, Reno, Sparks and Carson City. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Nevada businesses",
        bullets: [
          "Restaurant, bar, cafe and food truck websites with menus, opening hours, online ordering and reservation links",
          "Event, wedding, photography, DJ and entertainment websites with galleries, packages and enquiry or booking forms",
          "Tour, activity and vacation rental websites with online booking and clear seasonal information",
          "Home builder, remodeller, pool, solar and trades websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, med spa, therapy and fitness studio websites with online booking and clear service pages",
          "Online stores for local brands built on Shopify or WooCommerce",
          "Accountant, lawyer, real estate and consultant websites that build trust and bring in enquiries",
        ],
      },
      {
        heading: "Hospitality, events and visitors",
        paragraphs: [
          "Tourism, hospitality and entertainment are a large part of Nevada's economy, especially around Las Vegas. Many of your customers are visitors who search on their phones, compare you with several competitors and decide quickly, often the same day.",
          "We build fast, mobile-first websites that put your offer, price range, hours, location and booking button where people can see them at once. For businesses that work with visitors from abroad we can add clear information in a second language if you give us the text. We only publish reviews, awards and customer names you give us permission to show.",
        ],
      },
      {
        heading: "Las Vegas, Henderson, Reno, Sparks and Carson City",
        paragraphs: [
          "Most Nevada businesses are based in the Las Vegas valley, which includes Henderson, or in the Reno and Sparks area in the north, with Carson City as the state capital. The Las Vegas area is shaped by visitors and events, while Reno and Sparks also serve warehouses, logistics and the nearby Lake Tahoe area.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Nevada has a data breach notification law and a privacy law that gives consumers some rights over the sale of certain personal information collected by websites and online services. Whether it applies depends on what your business does and what data you collect, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Nevada",
        paragraphs: [
          "Sales tax in Nevada is made up of a state rate plus local amounts that differ by county, and if you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licensing on your website",
        paragraphs: [
          "Nevada is mostly on Pacific time and observes daylight saving, with a small area on the Utah border on Mountain time. If you take bookings or show opening hours, we make sure the times are clear, which matters for visitors travelling from other time zones.",
          "Construction contractors in Nevada are generally licensed through the State Contractors Board, and other trades and professions have their own rules. Check with the relevant office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Nevada?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Las Vegas or Reno?",
        a: "No. We're a remote team and work with Nevada businesses online, with calls scheduled to suit Pacific time.",
      },
      {
        q: "Can you build a website with online booking for my event or tour business?",
        a: "Yes. We can add online booking, enquiry forms and calendars so visitors can see availability and book from their phone. We connect the booking tool you choose, and you keep control of your bookings.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade and location, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-idaho", "/blog/online-booking-for-small-business-website", "/blog/restaurant-website-must-haves", "/pricing"],
  },
  {
    path: "/web-design-oklahoma",
    kind: "service",
    label: "Web Design in Oklahoma",
    areaServed: ["Oklahoma"],
    areaServedType: "State",
    title: "Web Design for Oklahoma Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Oklahoma small businesses in Oklahoma City, Tulsa, Norman, Edmond and Broken Arrow, from energy suppliers to trades. From $300.",
    eyebrow: "Oklahoma",
    h1: "Affordable Web Design for Oklahoma Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Oklahoma small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Oklahoma small businesses include energy and oilfield service suppliers, aviation and aerospace suppliers, farms, ranches and agribusiness, home builders and trades, clinics and health care providers, restaurants and shops, and professional firms. We design and build websites for businesses across Oklahoma, including Oklahoma City, Tulsa, Norman, Edmond and Broken Arrow. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Oklahoma businesses",
        bullets: [
          "Energy, oilfield service, equipment and industrial supplier websites with clear service lists, safety and certification details, and quote forms",
          "Aviation, aerospace and manufacturing supplier websites that explain what you make and how buyers can reach you",
          "Farm, ranch, feed, nursery and agribusiness websites with product lists, online ordering and clear contact details",
          "Home builder, roofer, remodeller and trades websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, therapy and fitness studio websites with online booking and clear service pages",
          "Online stores for local brands built on Shopify or WooCommerce",
          "Accountant, lawyer, real estate and consultant websites that build trust and bring in enquiries",
        ],
      },
      {
        heading: "Energy, aviation and agriculture",
        paragraphs: [
          "Energy, aerospace and agriculture are all major parts of Oklahoma's economy, and many small businesses supply them. Their buyers are often other businesses that check a website before they ask for a quote.",
          "We build clear, fast websites for B2B suppliers: one page for each service or product line, plain descriptions of what you do and where you work, any certifications you hold, and a quote form that goes straight to you. We only publish customer names, logos and reviews you give us permission to show.",
        ],
      },
      {
        heading: "Oklahoma City, Tulsa, Norman, Edmond and Broken Arrow",
        paragraphs: [
          "Oklahoma City and Tulsa are the two biggest markets, with Norman, Edmond and Broken Arrow in their metro areas. Many businesses serve customers across several towns or across the whole state.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Oklahoma has a data breach notification law. Privacy rules for businesses are changing in many states, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Oklahoma",
        paragraphs: [
          "Sales tax in Oklahoma is made up of a state rate plus city and county amounts that can differ by location, and if you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licensing on your website",
        paragraphs: [
          "Oklahoma is on Central time and observes daylight saving. If you take bookings or show opening hours, we make sure the times are clear, which matters when customers or suppliers are in other time zones.",
          "Several construction trades in Oklahoma, such as electrical, plumbing and mechanical work, are licensed through the state, and other trades and professions have their own rules, sometimes set by the city. Check with the relevant office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Oklahoma?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Oklahoma City or Tulsa?",
        a: "No. We're a remote team and work with Oklahoma businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for an energy or industrial supplier?",
        a: "Yes. We build clear service pages, show the certifications and safety details you give us, and add a quote form that goes straight to you. Buyers can see what you do before they call.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. Which licences you need depends on your trade and location, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-new-mexico", "/web-design-kansas", "/web-design-texas", "/web-design-arkansas", "/web-design-louisiana", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-connecticut",
    kind: "service",
    label: "Web Design in Connecticut",
    areaServed: ["Connecticut"],
    areaServedType: "State",
    title: "Web Design for Connecticut Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Connecticut small businesses in Hartford, New Haven, Stamford, Bridgeport and Waterbury, from insurance firms to trades. From $300.",
    eyebrow: "Connecticut",
    h1: "Affordable Web Design for Connecticut Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Connecticut small businesses from $300, working remotely and scheduling calls to suit Eastern time. You see and approve a design before we build, and you own the finished site.",
      "Connecticut small businesses include insurance and financial firms, aerospace and defense suppliers, manufacturers and machine shops, health care and life science companies, shoreline restaurants and tourism businesses, farms and wineries, home builders and trades, and professional firms. We design and build websites for businesses across Connecticut, including Hartford, New Haven, Stamford, Bridgeport and Waterbury. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Connecticut businesses",
        bullets: [
          "Insurance agency, accountant, financial adviser and consultant websites that build trust and bring in enquiries",
          "Manufacturer, machine shop and aerospace or defense supplier websites that explain what you make, your capabilities and how buyers can reach you",
          "Clinic, dental, therapy and fitness studio websites with online booking and clear service pages",
          "Restaurant, cafe, shoreline tourism, inn and rental websites with menus, bookings and seasonal updates",
          "Farm, farm stand, winery and craft food websites with product lists and online ordering",
          "Home builder, roofer, remodeller and trades websites with quote forms, service areas and your registration details shown clearly",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Insurance, manufacturing and health care",
        paragraphs: [
          "Hartford is known for insurance, Fairfield County for finance, and the state has a long manufacturing tradition, with many small suppliers serving larger aerospace, defense and industrial companies. New Haven has a strong health care and life science sector. Many of these businesses win work because a buyer checked their website first.",
          "We build clear, fast websites for these businesses: one page for each service or product line, plain descriptions of what you do, any certifications you hold, and a contact or quote form that goes straight to you. We only publish customer names, logos and reviews you give us permission to show.",
        ],
      },
      {
        heading: "Hartford, New Haven, Stamford, Bridgeport and Waterbury",
        paragraphs: [
          "These are some of Connecticut's largest cities, and many businesses serve customers across several towns, along the shoreline or in neighbouring states.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Connecticut has a data breach notification law and a consumer data privacy law. The privacy law applies mainly to businesses that handle larger amounts of personal data, so many small businesses fall outside it, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Connecticut",
        paragraphs: [
          "Connecticut charges sales tax, and the rules can differ by type of product. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and registration on your website",
        paragraphs: [
          "Connecticut is on Eastern time and observes daylight saving. If you take bookings or show opening hours, we make sure the times are clear, which matters when customers or suppliers are in other time zones.",
          "Home improvement contractors in Connecticut are required to register with the state, and some trades and professions have their own licences. Check with the relevant state or local office about what applies to you. We show the registration or licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Connecticut?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Hartford or Stamford?",
        a: "No. We're a remote team and work with Connecticut businesses online, with calls scheduled to suit Eastern time.",
      },
      {
        q: "Can you build a website for a manufacturer or machine shop?",
        a: "Yes. We build clear service and capability pages, show the certifications you give us, and add a quote form that goes straight to you. Buyers can see what you do before they call.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor registration on my website?",
        a: "Yes. Send us your registration or licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-new-york", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-south-carolina",
    kind: "service",
    label: "Web Design in South Carolina",
    areaServed: ["South Carolina"],
    areaServedType: "State",
    title: "Web Design for South Carolina Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for South Carolina small businesses in Charleston, Columbia, Greenville, Spartanburg and Myrtle Beach, from tourism to trades. From $300.",
    eyebrow: "South Carolina",
    h1: "Affordable Web Design for South Carolina Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for South Carolina small businesses from $300, working remotely and scheduling calls to suit Eastern time. You see and approve a design before we build, and you own the finished site.",
      "South Carolina small businesses include tourism and hospitality firms along the coast, restaurants and event businesses, manufacturers and suppliers serving the automotive and aerospace sectors, port and logistics companies, farms and food producers, home builders and trades, clinics and professional firms. We design and build websites for businesses across the state, including Charleston, Columbia, Greenville, Spartanburg and Myrtle Beach. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for South Carolina businesses",
        bullets: [
          "Hotel, inn, vacation rental, tour and event venue websites with clear booking and enquiry forms",
          "Restaurant, cafe, bakery and caterer websites with menus, hours and online ordering",
          "Manufacturer, supplier and logistics websites that explain what you make or move and how buyers can reach you",
          "Farm, farm stand and craft food websites with product lists and online ordering",
          "Home builder, roofer, remodeller and trades websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Tourism, hospitality and the coast",
        paragraphs: [
          "Charleston, Myrtle Beach, Hilton Head and the wider coast draw many visitors, and many local businesses depend on them. Visitors usually search on their phone, compare a few options and book the one that looks clear and trustworthy.",
          "We build fast, mobile-friendly websites with plain descriptions, clear prices where you can share them, photos you provide, and a booking or enquiry form that goes straight to you. Seasonal changes such as summer hours or holiday offers are easy to update.",
        ],
      },
      {
        heading: "Manufacturers, suppliers and logistics",
        paragraphs: [
          "South Carolina has a large manufacturing base, especially around Greenville and Spartanburg, along with port-related logistics businesses. Many small suppliers win work because a buyer checked their website first.",
          "We build one page for each service or product line, state your capabilities and any certifications you hold, and add a quote form. We only publish customer names, logos and reviews you give us permission to show.",
        ],
      },
      {
        heading: "Charleston, Columbia, Greenville, Spartanburg and Myrtle Beach",
        paragraphs: [
          "These are some of the state's best-known cities and resort areas, and many businesses serve customers across several towns or counties.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "South Carolina has a data breach notification law. Other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from South Carolina",
        paragraphs: [
          "South Carolina charges sales tax, and local taxes can also apply in some places. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "South Carolina is on Eastern time and observes daylight saving. If you take bookings or show opening hours, we make sure the times are clear, which matters when customers are visiting from other time zones.",
          "Some trades and professions in South Carolina need a state licence, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in South Carolina?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Charleston or Greenville?",
        a: "No. We're a remote team and work with South Carolina businesses online, with calls scheduled to suit Eastern time.",
      },
      {
        q: "Can you build a website for a hotel, rental or tour business?",
        a: "Yes. We build clear pages for rooms, tours or properties, with your photos, a booking or enquiry form, and seasonal updates that are easy to make.",
      },
      {
        q: "Should I make a separate page for each town I serve?",
        a: "Usually no. Near-identical town pages can look like spam to search engines. One strong page per service, plus a clear list of the areas you cover, works better. We only add a dedicated page when it has genuinely different content.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-north-carolina", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-louisiana",
    kind: "service",
    label: "Web Design in Louisiana",
    areaServed: ["Louisiana"],
    areaServedType: "State",
    title: "Web Design for Louisiana Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Louisiana small businesses in New Orleans, Baton Rouge, Lafayette, Shreveport and Lake Charles, from hospitality to trades. From $300.",
    eyebrow: "Louisiana",
    h1: "Affordable Web Design for Louisiana Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Louisiana small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Louisiana small businesses include restaurants, caterers and food producers, hotels, tour operators and event businesses, music and festival organisers, seafood and farm businesses, energy and industrial suppliers, port and shipping firms, home builders and trades, clinics and professional firms. We design and build websites for businesses across the state, including New Orleans, Baton Rouge, Lafayette, Shreveport and Lake Charles. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Louisiana businesses",
        bullets: [
          "Restaurant, bakery, caterer and food truck websites with menus, hours, catering enquiries and online ordering",
          "Hotel, bed and breakfast, vacation rental, tour and event venue websites with clear booking and enquiry forms",
          "Seafood, farm and craft food websites with product lists and online ordering",
          "Industrial supplier, fabricator and shipping websites that explain what you do and how buyers can request a quote",
          "Home builder, roofer, remodeller and trades websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Food, music, tourism and events",
        paragraphs: [
          "Food, live music, festivals and tourism are a big part of life in places like New Orleans, Lafayette and Baton Rouge, and many small businesses depend on visitors who search on their phone before they decide where to eat, stay or book.",
          "We build fast, mobile-friendly websites with plain descriptions, current opening hours, your own photos, and a booking, catering or enquiry form that goes straight to you. Seasonal and festival-week changes are easy to update, and we can add a short banner for special hours or events.",
        ],
      },
      {
        heading: "Energy, ports and industrial suppliers",
        paragraphs: [
          "Energy, chemicals and shipping are important to Louisiana's economy, and many small suppliers, fabricators and service companies work with larger businesses. Their buyers often check a website before they ask for a quote.",
          "We build one page for each service or product line, state your capabilities and any certifications you hold, and add a quote form. We only publish customer names, logos and reviews you give us permission to show.",
        ],
      },
      {
        heading: "New Orleans, Baton Rouge, Lafayette, Shreveport and Lake Charles",
        paragraphs: [
          "These are some of the state's best-known cities, and many businesses serve customers across several cities and parishes. Louisiana uses parishes rather than counties, so we use the names your customers use when we write your service areas.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Storms and closures: keeping customers informed",
        paragraphs: [
          "Hurricane season and severe weather can force businesses to close at short notice. We can add a simple notice banner to your website that you can switch on and off, and we make sure your phone number, hours and Google Business Profile details tell the same story, so customers know whether you are open.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Louisiana has a data breach notification law. Other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Louisiana",
        paragraphs: [
          "Louisiana charges sales tax, and parish and local taxes can also apply. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice. If you ship food or alcohol, check the rules that apply to your products first.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "Louisiana is on Central time and observes daylight saving. If you take bookings or show opening hours, we make sure the times are clear, which matters when customers are visiting from other time zones.",
          "Some trades and professions in Louisiana need a state licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Louisiana?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in New Orleans or Baton Rouge?",
        a: "No. We're a remote team and work with Louisiana businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for a restaurant or caterer?",
        a: "Yes. We build clear menu, hours and catering enquiry pages with your own photos, and online ordering if you want it. Seasonal menus and special hours are easy to update.",
      },
      {
        q: "Can you add a notice to my website when I have to close for a storm?",
        a: "Yes. We can add a simple banner you can switch on and off, and we help you keep your hours and contact details consistent across your website and Google Business Profile.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-mississippi", "/web-design-arkansas", "/web-design-alabama", "/web-design-texas", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-kentucky",
    kind: "service",
    label: "Web Design in Kentucky",
    areaServed: ["Kentucky"],
    areaServedType: "State",
    title: "Web Design for Kentucky Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Kentucky small businesses in Louisville, Lexington, Bowling Green, Owensboro and Northern Kentucky, from distilleries to trades. From $300.",
    eyebrow: "Kentucky",
    h1: "Affordable Web Design for Kentucky Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Kentucky small businesses from $300, working remotely and scheduling calls to suit Eastern or Central time. You see and approve a design before we build, and you own the finished site.",
      "Kentucky small businesses include distilleries and craft food and drink makers, horse and farm businesses, tourism and hospitality firms, manufacturers and auto suppliers, logistics and warehousing companies, health care practices, home builders and trades, and professional firms. We design and build websites for businesses across the state, including Louisville, Lexington, Bowling Green, Owensboro and Northern Kentucky. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Kentucky businesses",
        bullets: [
          "Distillery, brewery, winery and craft food websites with tour and tasting booking, event pages and online ordering where it is allowed",
          "Horse farm, stable, equine service and farm business websites with clear services, photos and enquiry forms",
          "Hotel, cabin, bed and breakfast, tour and attraction websites with simple booking and enquiry forms",
          "Manufacturer, auto supplier and logistics websites that explain what you make or move and how buyers can request a quote",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Bourbon, horses and visitor businesses",
        paragraphs: [
          "Bourbon, horse racing and breeding, and outdoor attractions bring many visitors to Kentucky, and visitors usually search on their phone before they decide where to go, eat or stay.",
          "We build fast, mobile-friendly websites with plain descriptions, current opening hours, your own photos, and a booking or enquiry form that goes straight to you. Seasonal changes, race-week or festival hours and special events are easy to update.",
        ],
      },
      {
        heading: "Manufacturers, suppliers and logistics",
        paragraphs: [
          "Manufacturing and distribution are important parts of the Kentucky economy, and many small suppliers, fabricators and transport firms work with larger companies. Their buyers often check a website before they ask for a quote.",
          "We build one page for each service or product line, state your capabilities and any certifications you hold, and add a quote form. We only publish customer names, logos and reviews you give us permission to show.",
        ],
      },
      {
        heading: "Louisville, Lexington, Bowling Green, Owensboro and Northern Kentucky",
        paragraphs: [
          "These are some of the state's best-known cities and regions, and many businesses serve customers across several towns and counties. Northern Kentucky is part of the Cincinnati area, so some businesses there serve customers in Ohio as well.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Kentucky has a data breach notification law and a consumer data privacy law, and the privacy law mainly applies to larger data holders. Other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Kentucky",
        paragraphs: [
          "Kentucky charges sales tax, and if you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
          "Shipping alcohol is tightly regulated and the rules differ by state, so if you sell bourbon or other drinks, check what you are allowed to ship and sell online before we build checkout. We can build the website, tours, events and enquiry forms either way.",
        ],
      },
      {
        heading: "Time zones and licences on your website",
        paragraphs: [
          "Most of Kentucky, including Louisville and Lexington, is on Eastern time, while the western part of the state, including Bowling Green and Owensboro, is on Central time. If you take bookings or show opening hours, we make sure the time zone is clear, which matters for visitors and for customers who book from another state.",
          "Some trades and professions in Kentucky need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Kentucky?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Louisville or Lexington?",
        a: "No. We're a remote team and work with Kentucky businesses online, with calls scheduled to suit Eastern or Central time.",
      },
      {
        q: "Can you build a website for a distillery or craft drink business?",
        a: "Yes. We build tour, tasting and event pages with your own photos and a booking or enquiry form. Selling and shipping alcohol online is regulated, so check what you are allowed to do before we add checkout.",
      },
      {
        q: "Can you build a website for a horse farm or farm business?",
        a: "Yes. We build clear pages for your services, animals or products, photos and a simple enquiry form, and an online shop if you sell products directly.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-tennessee", "/web-design-ohio", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-alabama",
    kind: "service",
    label: "Web Design in Alabama",
    areaServed: ["Alabama"],
    areaServedType: "State",
    title: "Web Design for Alabama Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Alabama small businesses in Birmingham, Huntsville, Mobile, Montgomery and Tuscaloosa, from suppliers to trades. From $300.",
    eyebrow: "Alabama",
    h1: "Affordable Web Design for Alabama Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Alabama small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Alabama small businesses include aerospace, defense and engineering suppliers, auto and manufacturing suppliers, health care and research practices, farms and food businesses, port and shipping firms, Gulf Coast tourism and rental businesses, home builders and trades, and professional firms. We design and build websites for businesses across the state, including Birmingham, Huntsville, Mobile, Montgomery and Tuscaloosa. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Alabama businesses",
        bullets: [
          "Engineering, aerospace, defense and technology supplier websites that explain your capabilities and let buyers request a quote",
          "Manufacturer and auto supplier websites with one page for each product line or service",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Farm, food and craft business websites with product pages, photos and online ordering",
          "Beach rental, hotel, tour and charter websites with simple booking and enquiry forms",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Suppliers, manufacturers and technical firms",
        paragraphs: [
          "Aerospace, defense, engineering and manufacturing are important parts of the Alabama economy, especially around Huntsville, Birmingham and Mobile, and many small firms supply or support larger companies. Their buyers often check a website before they ask for a quote.",
          "We build one page for each service or product line, state your capabilities and any certifications you hold, and add a quote form. We only publish customer names, logos and reviews you give us permission to show, which matters if your clients have confidentiality rules.",
        ],
      },
      {
        heading: "Gulf Coast and seasonal visitor businesses",
        paragraphs: [
          "Beach, fishing and event visitors bring seasonal business to the Gulf Coast, and visitors usually search on their phone before they decide where to stay, eat or book.",
          "We build fast, mobile-friendly websites with plain descriptions, current opening hours, your own photos, and a booking or enquiry form that goes straight to you. Seasonal changes, weather closures and special event hours are easy to update.",
        ],
      },
      {
        heading: "Birmingham, Huntsville, Mobile, Montgomery and Tuscaloosa",
        paragraphs: [
          "These are some of the state's best-known cities, and many businesses serve customers across several towns and counties.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Alabama has a data breach notification law, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Alabama",
        paragraphs: [
          "Alabama businesses may need to collect sales tax, and state and local rules can both matter. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "Alabama is on Central time, which we make clear on bookings and opening hours, including for customers who book from another state or country.",
          "Some trades and professions in Alabama need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Alabama?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Birmingham or Huntsville?",
        a: "No. We're a remote team and work with Alabama businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for an engineering or defense supplier?",
        a: "Yes. We build clear capability pages, a quote form and a page for each service. We never publish a client name or logo without permission.",
      },
      {
        q: "Can you build a website for a beach rental or tourism business?",
        a: "Yes. We build booking or enquiry pages with your own photos, clear seasonal information and mobile-friendly design for visitors searching on their phones.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-mississippi", "/web-design-georgia", "/web-design-tennessee", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-iowa",
    kind: "service",
    label: "Web Design in Iowa",
    areaServed: ["Iowa"],
    areaServedType: "State",
    title: "Web Design for Iowa Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Iowa small businesses in Des Moines, Cedar Rapids, Davenport, Sioux City and Iowa City, from farms to trades. Sites from $300.",
    eyebrow: "Iowa",
    h1: "Affordable Web Design for Iowa Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Iowa small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Iowa small businesses include farms and agribusiness suppliers, food producers, manufacturers, insurance and financial firms, health care practices, home builders and trades, and lake and small-town tourism businesses. We design and build websites for businesses across the state, including Des Moines, Cedar Rapids, Davenport, Sioux City and Iowa City. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Iowa businesses",
        bullets: [
          "Farm, grain, equipment and agribusiness supplier websites with clear service pages and a quote or contact form",
          "Local food, farm stand and craft producer websites with product pages, photos and online ordering",
          "Manufacturer and B2B supplier websites with one page for each product line or service",
          "Insurance agency, accountant and financial adviser websites that build trust and book consultations",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Farms, food and agribusiness",
        paragraphs: [
          "Agriculture is a big part of Iowa life, and many small businesses sell to farmers, grain buyers and food companies, or sell direct to customers. Buyers and customers often check a website, on a phone, before they call.",
          "We build one page for each product or service, show your service area, hours and seasonal details clearly, and add a simple enquiry or ordering form. If you sell food online, rules on labelling and shipping can apply, so check with the relevant state or federal office.",
        ],
      },
      {
        heading: "Des Moines, Cedar Rapids, Davenport, Sioux City and Iowa City",
        paragraphs: [
          "These are some of the state's best-known cities, and many Iowa businesses serve customers across several towns and counties.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Insurance, finance and professional firms",
        paragraphs: [
          "Des Moines is known for its insurance and financial services firms, and smaller agencies, advisers and accountants around the state compete for the same search traffic.",
          "We build websites with a clear page for each service, plain-English explanations, a booking form and the licence or registration details you give us. Some professional services have advertising rules, so check what applies to your profession.",
        ],
      },
      {
        heading: "Lakes, small towns and seasonal businesses",
        paragraphs: [
          "Lake, trail and small-town events bring seasonal visitors to parts of Iowa, and visitors usually search on their phone before they decide where to stay, eat or shop.",
          "We build fast, mobile-friendly websites with current opening hours, your own photos, and a booking or enquiry form that goes straight to you. Seasonal changes and special event hours are easy to update.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Iowa has a data breach notification law and a consumer data privacy law. The privacy law mainly applies to larger businesses that handle a lot of consumer data, so many small businesses fall outside it, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Iowa",
        paragraphs: [
          "Iowa businesses may need to collect sales tax, and state and local rules can both matter. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "Iowa is on Central time, which we make clear on bookings and opening hours, including for customers who book from another state or country.",
          "Some trades and professions in Iowa need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Iowa?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Des Moines?",
        a: "No. We're a remote team and work with Iowa businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for a farm or agribusiness?",
        a: "Yes. We build clear service or product pages, show your service area and seasonal details, and add an enquiry or ordering form that goes straight to you.",
      },
      {
        q: "Can you build a website for an insurance agency or financial adviser?",
        a: "Yes. We build plain-English service pages with a booking form and the licence details you give us. Check what advertising rules apply to your profession.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-minnesota", "/web-design-missouri", "/web-design-nebraska", "/web-design-wisconsin", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-mississippi",
    kind: "service",
    label: "Web Design in Mississippi",
    areaServed: ["Mississippi"],
    areaServedType: "State",
    title: "Web Design for Mississippi Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Mississippi small businesses in Jackson, Gulfport, Biloxi, Hattiesburg and Southaven, from farms to Gulf Coast tourism. Sites from $300.",
    eyebrow: "Mississippi",
    h1: "Affordable Web Design for Mississippi Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Mississippi small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Mississippi small businesses include farms and food producers, Gulf Coast tourism and rental businesses, manufacturers and port or shipyard suppliers, health care practices, home builders and trades, and music, museum and heritage tourism businesses. We design and build websites for businesses across the state, including Jackson, Gulfport, Biloxi, Hattiesburg and Southaven. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Mississippi businesses",
        bullets: [
          "Farm, timber, catfish, poultry and agribusiness supplier websites with clear service pages and a quote or contact form",
          "Restaurant, caf\u00e9, farm stand and local food brand websites with menus, photos and online ordering",
          "Hotel, vacation rental, charter and tour websites with clear rates, photos and an enquiry or booking form",
          "Manufacturer, port and shipyard supplier websites with one page for each product line or service",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Farms, food and agribusiness",
        paragraphs: [
          "Agriculture and forestry are a big part of Mississippi's economy, and many small businesses sell to farmers and processors or sell direct to customers. Buyers often check a website, on a phone, before they call.",
          "We build one page for each product or service, show your service area, hours and seasonal details clearly, and add a simple enquiry or ordering form. If you sell food online, rules on labelling and shipping can apply, so check with the relevant state or federal office.",
        ],
      },
      {
        heading: "Jackson, Gulfport, Biloxi, Hattiesburg and Southaven",
        paragraphs: [
          "These are some of the state's best-known cities, and many Mississippi businesses serve customers across several towns and counties.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Gulf Coast tourism and rentals",
        paragraphs: [
          "Beaches, fishing, restaurants and events bring visitors to the Gulf Coast, and visitors usually search on their phone before they decide where to stay, eat or book a trip.",
          "We build fast, mobile-friendly websites with current rates, your own photos and an enquiry or booking form that goes straight to you. Because storms can close businesses at short notice, we can add a banner you can switch on to show closures and reopening dates.",
        ],
      },
      {
        heading: "Music, heritage and small-town businesses",
        paragraphs: [
          "Blues, museums, historic sites and small-town festivals draw visitors across Mississippi, and the shops, galleries, venues and guides that serve them are often small teams.",
          "We build websites with event dates, opening hours, maps and a way to contact you or buy tickets and products online, and we make seasonal updates easy.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Mississippi has a data breach notification law, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Mississippi",
        paragraphs: [
          "Mississippi businesses may need to collect sales tax, and state and local rules can both matter. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "Mississippi is on Central time, which we make clear on bookings and opening hours, including for customers who book from another state or country.",
          "Some trades and professions in Mississippi need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Mississippi?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Jackson?",
        a: "No. We're a remote team and work with Mississippi businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for a Gulf Coast rental or tour business?",
        a: "Yes. We build mobile-friendly sites with your photos, rates and an enquiry or booking form, plus a banner you can switch on for storm closures.",
      },
      {
        q: "Can you build a website for a farm or food producer?",
        a: "Yes. We build clear product or service pages, show your service area and seasonal details, and add an enquiry or ordering form that goes straight to you.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-alabama", "/web-design-arkansas", "/web-design-louisiana", "/web-design-tennessee", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-arkansas",
    kind: "service",
    label: "Web Design in Arkansas",
    areaServed: ["Arkansas"],
    areaServedType: "State",
    title: "Web Design for Arkansas Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Arkansas small businesses in Little Rock, Fayetteville, Bentonville, Fort Smith and Jonesboro, from farms to Ozarks tourism. Sites from $300.",
    eyebrow: "Arkansas",
    h1: "Affordable Web Design for Arkansas Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Arkansas small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Arkansas small businesses include farms and food producers, suppliers and service firms in the Northwest Arkansas business community, Hot Springs and Ozarks tourism and cabin rentals, trucking and logistics firms, health care practices, home builders and trades. We design and build websites for businesses across the state, including Little Rock, Fayetteville, Bentonville, Fort Smith and Jonesboro. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Arkansas businesses",
        bullets: [
          "Farm, agribusiness and equipment supplier websites with clear service pages and a quote or contact form",
          "Restaurant, caf\u00e9, farm stand and local food brand websites with menus, photos and online ordering",
          "Cabin, lodge, vacation rental, guide and outfitter websites with clear rates, photos and an enquiry or booking form",
          "Supplier, manufacturer and trucking company websites with one page for each product line or service",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Farms, food and agribusiness",
        paragraphs: [
          "Farming is a big part of the Arkansas economy, with crops such as rice and soybeans and a large poultry industry. Many small businesses sell to farmers and processors or sell direct to customers, and buyers often check a website, on a phone, before they call.",
          "We build one page for each product or service, show your service area, hours and seasonal details clearly, and add a simple enquiry or ordering form. If you sell food online, rules on labelling and shipping can apply, so check with the relevant state or federal office.",
        ],
      },
      {
        heading: "Selling to large retailers and national buyers",
        paragraphs: [
          "Northwest Arkansas is home to a well-known retail head office, and many small suppliers, brokers, packaging firms and agencies work around it. If buyers are likely to look you up before a meeting, your website is part of the first impression.",
          "We build clear, professional websites that explain what you make or do, who you serve, your capacity and how to start a conversation, with a contact form that goes straight to you. We don't make promises about winning any particular buyer's business.",
        ],
      },
      {
        heading: "Little Rock, Fayetteville, Bentonville, Fort Smith and Jonesboro",
        paragraphs: [
          "These are some of the state's best-known cities, and many Arkansas businesses serve customers across several towns and counties.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Hot Springs, Ozarks and outdoor tourism",
        paragraphs: [
          "Lakes, rivers, hiking, hot springs and mountain views bring visitors, and they usually search on their phone before they decide where to stay or who to book.",
          "We build fast, mobile-friendly websites with current rates, your own photos and an enquiry or booking form that goes straight to you, plus a banner you can switch on for seasonal closures or weather notices.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Arkansas has a data breach notification law, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Arkansas",
        paragraphs: [
          "Arkansas businesses may need to collect sales tax, and state and local rules can both matter. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "Arkansas is on Central time, which we make clear on bookings and opening hours, including for customers who book from another state or country.",
          "Some trades and professions in Arkansas need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Arkansas?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Little Rock?",
        a: "No. We're a remote team and work with Arkansas businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for a cabin, lodge or outfitter?",
        a: "Yes. We build mobile-friendly sites with your photos, rates and an enquiry or booking form, plus a banner you can switch on for seasonal closures.",
      },
      {
        q: "Can you build a website for a farm or food producer?",
        a: "Yes. We build clear product or service pages, show your service area and seasonal details, and add an enquiry or ordering form that goes straight to you.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-mississippi", "/web-design-louisiana", "/web-design-tennessee", "/web-design-missouri", "/web-design-oklahoma", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-kansas",
    kind: "service",
    label: "Web Design in Kansas",
    areaServed: ["Kansas"],
    areaServedType: "State",
    title: "Web Design for Kansas Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Kansas small businesses in Wichita, Overland Park, Kansas City, Topeka and Olathe, from farms to aviation suppliers. Sites from $300.",
    eyebrow: "Kansas",
    h1: "Affordable Web Design for Kansas Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Kansas small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Kansas small businesses include farms, grain and cattle businesses and their suppliers, aviation and manufacturing suppliers, health care practices, trades and home builders, and service firms across the Kansas City area. We design and build websites for businesses across the state, including Wichita, Overland Park, Kansas City, Topeka and Olathe. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Kansas businesses",
        bullets: [
          "Farm, grain, livestock and equipment supplier websites with clear service pages and a quote or contact form",
          "Manufacturer, machine shop and aviation supplier websites with one page for each product line or capability",
          "Restaurant, caf\u00e9, brewery and local food brand websites with menus, photos and online ordering",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Accountant, insurance, real estate and professional services websites that explain what you do and make contact easy",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Farms, agriculture and rural suppliers",
        paragraphs: [
          "Agriculture is a major part of life in Kansas, with wheat, corn, soybeans and cattle among the best-known products. Many small businesses sell to farms and ranches, or sell direct to customers, and buyers often check a website, on a phone, before they call.",
          "We build one page for each product or service, show your service area, hours and seasonal details clearly, and add a simple enquiry or ordering form. If you sell food online, rules on labelling and shipping can apply, so check with the relevant state or federal office.",
        ],
      },
      {
        heading: "Aviation, manufacturing and industrial suppliers",
        paragraphs: [
          "Wichita is well known for aviation and manufacturing, and many small machine shops, parts makers and engineering firms work in that supply chain. Buyers and procurement teams often look a supplier up online before asking for a quote.",
          "We build clear, professional websites that explain what you make or do, the materials and processes you work with, and how to request a quote, with a contact form that goes straight to you. We don't make promises about winning any particular buyer's business.",
        ],
      },
      {
        heading: "Wichita, Overland Park, Kansas City, Topeka and Olathe",
        paragraphs: [
          "These are some of the state's best-known cities. Overland Park, Olathe and Kansas City, Kansas are part of the wider Kansas City area, which also crosses the state line into Missouri, so many businesses serve customers on both sides.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Kansas has a data breach notification law, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Kansas",
        paragraphs: [
          "Kansas businesses may need to collect sales tax, and state and local rules can both matter. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "Most of Kansas is on Central time, with a few western counties on Mountain time. We make your time zone clear on bookings and opening hours, including for customers who book from another state or country.",
          "Some trades and professions in Kansas need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Kansas?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Wichita?",
        a: "No. We're a remote team and work with Kansas businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for a farm or agricultural supplier?",
        a: "Yes. We build clear product or service pages, show your service area and seasonal details, and add an enquiry or ordering form that goes straight to you.",
      },
      {
        q: "Can you build a website for a machine shop or manufacturer?",
        a: "Yes. We build a page for each capability or product line, explain your materials and processes, and add a quote request form that goes straight to you.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-nebraska", "/web-design-missouri", "/web-design-oklahoma", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-nebraska",
    kind: "service",
    label: "Web Design in Nebraska",
    areaServed: ["Nebraska"],
    areaServedType: "State",
    title: "Web Design for Nebraska Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Nebraska small businesses in Omaha, Lincoln, Bellevue, Grand Island and Kearney, from farms to insurance firms. Sites from $300.",
    eyebrow: "Nebraska",
    h1: "Affordable Web Design for Nebraska Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Nebraska small businesses from $300, working remotely and scheduling calls to suit Central time. You see and approve a design before we build, and you own the finished site.",
      "Nebraska small businesses include farms, ranches and agribusiness suppliers, food producers and processors, insurance and finance firms, health care practices, trades and home builders, and tourism and event businesses. We design and build websites for businesses across the state, including Omaha, Lincoln, Bellevue, Grand Island and Kearney. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Nebraska businesses",
        bullets: [
          "Farm, ranch, grain and equipment supplier websites with clear service pages and a quote or contact form",
          "Food producer, butcher and local food brand websites with product pages and online ordering",
          "Insurance, accountant, financial and professional services websites that explain what you do and make contact easy",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Restaurant, caf\u00e9, brewery and event venue websites with menus, photos and booking",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Farms, ranches and agribusiness",
        paragraphs: [
          "Agriculture is a major part of Nebraska life, with cattle, corn and soybeans among the best-known products. Many small businesses sell to farms and ranches, supply them with equipment or services, or sell food direct to customers, and buyers often check a website, on a phone, before they call.",
          "We build one page for each product or service, show your service area, hours and seasonal details clearly, and add a simple enquiry or ordering form. If you sell food online, rules on labelling and shipping can apply, so check with the relevant state or federal office.",
        ],
      },
      {
        heading: "Insurance, finance and professional services",
        paragraphs: [
          "Omaha is known as a centre for insurance and finance, and many small firms, independent agents, advisers and accountants serve customers in the city and well beyond it. Customers usually want to see who you are, what you cover and how to reach you before they get in touch.",
          "We build clear, professional websites with a page for each service, plain-English explanations and a contact form that goes straight to you. Regulated professions often have rules about what a website can say, so check with your licensing body or compliance adviser before publishing claims.",
        ],
      },
      {
        heading: "Omaha, Lincoln, Bellevue, Grand Island and Kearney",
        paragraphs: [
          "These are some of the state's best-known cities. Omaha and Lincoln are the two largest, and Bellevue is part of the wider Omaha area, which also reaches across the river into Iowa, so some businesses serve customers on both sides.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Nebraska has a data breach notification law, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Nebraska",
        paragraphs: [
          "Nebraska businesses may need to collect sales tax, and state and local rules can both matter. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "Most of Nebraska is on Central time, with part of the west on Mountain time. We make your time zone clear on bookings and opening hours, including for customers who book from another state or country.",
          "Some trades and professions in Nebraska need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Nebraska?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Omaha?",
        a: "No. We're a remote team and work with Nebraska businesses online, with calls scheduled to suit Central time.",
      },
      {
        q: "Can you build a website for a farm or agricultural supplier?",
        a: "Yes. We build clear product or service pages, show your service area and seasonal details, and add an enquiry or ordering form that goes straight to you.",
      },
      {
        q: "Can you build a website for an insurance agency or accountant?",
        a: "Yes. We build a page for each service, explain things in plain English and add a contact form that goes straight to you. Check any claims with your licensing body or compliance adviser before they go live.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-kansas", "/web-design-iowa", "/web-design-missouri", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-new-mexico",
    kind: "service",
    label: "Web Design in New Mexico",
    areaServed: ["New Mexico"],
    areaServedType: "State",
    title: "Web Design for New Mexico Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for New Mexico small businesses in Albuquerque, Santa Fe, Las Cruces, Rio Rancho and Roswell, from galleries to tour firms. Sites from $300.",
    eyebrow: "New Mexico",
    h1: "Affordable Web Design for New Mexico Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for New Mexico small businesses from $300, working remotely and scheduling calls to suit Mountain time. You see and approve a design before we build, and you own the finished site.",
      "New Mexico small businesses include galleries, artists and craft makers, tourism, tour and outdoor businesses, restaurants and food producers, farms and ranches, trades and home builders, health care practices, and suppliers to the state's science and technology employers. We design and build websites for businesses across the state, including Albuquerque, Santa Fe, Las Cruces, Rio Rancho and Roswell. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for New Mexico businesses",
        bullets: [
          "Gallery, artist, jeweller and craft maker websites with product pages, photos and online ordering",
          "Tour, outdoor activity, guest house and short-term rental websites with clear booking and seasonal details",
          "Restaurant, caf\u00e9, brewery and food brand websites with menus, photos and ordering",
          "Farm, ranch and local food producer websites with product pages and an enquiry or ordering form",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Arts, crafts and galleries",
        paragraphs: [
          "Santa Fe and other parts of the state are well known for art, jewellery and crafts, and many makers and galleries sell to visitors and to buyers far away. A good website lets people see your work properly, learn who made it and buy or enquire without a phone call.",
          "We build clear gallery and shop pages with large photos, a short story for each maker or collection, and simple ordering or enquiry forms. If you ship fragile or high-value items, we help you state delivery and returns clearly.",
        ],
      },
      {
        heading: "Tourism, tours and outdoor businesses",
        paragraphs: [
          "Visitors come to New Mexico for its landscapes, history, food and events, and many of them search on a phone while planning. Tour firms, guest houses, guides and event businesses need clear prices, availability and directions, and an easy way to book.",
          "We build mobile-friendly sites with booking or enquiry forms, photo galleries, maps and a short page for each experience. We can add a notice banner for weather, road or event changes, so visitors always see the latest information.",
        ],
      },
      {
        heading: "Albuquerque, Santa Fe, Las Cruces, Rio Rancho and Roswell",
        paragraphs: [
          "These are some of the state's best-known cities. Albuquerque is the largest, Santa Fe is the state capital, and Las Cruces, Rio Rancho and Roswell each serve their own areas. Many businesses also serve smaller towns and rural areas where customers may be far from a shop.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "New Mexico has a data breach notification law, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from New Mexico",
        paragraphs: [
          "New Mexico taxes businesses differently from many states, using a gross receipts tax rather than a standard sales tax, and local rates can also apply. If you sell to customers in other states, their rules may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zone and licences on your website",
        paragraphs: [
          "New Mexico is on Mountain time and observes daylight saving. We make your time zone clear on bookings and opening hours, including for visitors and customers who book from another state or country.",
          "Some trades and professions in New Mexico need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in New Mexico?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Albuquerque?",
        a: "No. We're a remote team and work with New Mexico businesses online, with calls scheduled to suit Mountain time.",
      },
      {
        q: "Can you build a website for a gallery or craft business?",
        a: "Yes. We build product and collection pages with large photos, a short story for each maker, and ordering or enquiry forms, and we help you state delivery and returns clearly.",
      },
      {
        q: "Can you build a website for a tour or outdoor business?",
        a: "Yes. We build mobile-friendly sites with clear prices, booking or enquiry forms, maps and a page for each experience, plus a notice banner for weather or event changes.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-arizona", "/web-design-colorado", "/web-design-texas", "/web-design-oklahoma", "/blog/small-business-website-security", "/pricing"],
  },
  {
    path: "/web-design-idaho",
    kind: "service",
    label: "Web Design in Idaho",
    areaServed: ["Idaho"],
    areaServedType: "State",
    title: "Web Design for Idaho Small Businesses | Dandilo Digitals",
    description:
      "Affordable web design for Idaho small businesses in Boise, Meridian, Nampa, Idaho Falls and Coeur d'Alene, from farms to outdoor firms. Sites from $300.",
    eyebrow: "Idaho",
    h1: "Affordable Web Design for Idaho Small Businesses",
    intro: [
      "In short: Dandilo Digitals builds websites for Idaho small businesses from $300, working remotely and scheduling calls to suit Mountain or Pacific time. You see and approve a design before we build, and you own the finished site.",
      "Idaho small businesses include farms and food producers, outdoor recreation and tourism businesses, trades and home builders, technology and manufacturing suppliers, health care practices, restaurants and retail. We design and build websites for businesses across the state, including Boise, Meridian, Nampa, Idaho Falls and Coeur d'Alene. We're a remote team, not a local studio, so you don't pay for a city office.",
    ],
    sections: [
      {
        heading: "What we build for Idaho businesses",
        bullets: [
          "Farm, orchard, ranch and local food producer websites with product pages and an enquiry or ordering form",
          "Outfitter, guide, lodge, ski and short-term rental websites with clear prices, booking and seasonal details",
          "Home builder, roofer, HVAC, electrician and plumber websites with quote forms, service areas and your licence details shown clearly",
          "Restaurant, caf\u00e9, brewery and food brand websites with menus, photos and ordering",
          "Clinic, dental, therapy and fitness studio websites with online booking",
          "Supplier and manufacturer websites with product ranges and quote request forms",
          "Online stores for local brands built on Shopify or WooCommerce",
        ],
      },
      {
        heading: "Farms, food producers and ranches",
        paragraphs: [
          "Agriculture is a big part of Idaho's economy, and many farms and food businesses sell directly to customers or to buyers in other states. A website helps buyers find you, see what you grow or make, and get in touch without a phone call.",
          "We build clear product and about pages with real photos, seasonal availability, farm shop or market details, and a simple ordering or enquiry form. If you ship food, we help you state delivery, storage and returns clearly. Food labelling and sales rules depend on what you sell, so check them with the relevant state or federal office.",
        ],
      },
      {
        heading: "Outdoor recreation and tourism",
        paragraphs: [
          "Visitors come to Idaho for its mountains, rivers, lakes, trails and ski areas, and many plan a trip on a phone. Guides, outfitters, lodges and rental businesses need clear prices, availability, directions and an easy way to book.",
          "We build mobile-friendly sites with booking or enquiry forms, photo galleries, maps and a short page for each trip or activity. We can add a notice banner for weather, road, snow or river conditions, so visitors always see the latest information.",
        ],
      },
      {
        heading: "Boise, Meridian, Nampa, Idaho Falls and Coeur d'Alene",
        paragraphs: [
          "These are some of the state's best-known cities. Boise is the state capital and largest city, Meridian and Nampa sit in the same wider area, Idaho Falls serves the east, and Coeur d'Alene serves the north. Many businesses also serve smaller towns and rural areas where customers may be far from a shop.",
          "We build one clear website with a page for each service and a short list of the areas you serve, written for real customers rather than a long list of near-identical town pages, which search engines treat as spam. We work online, so we don't claim a local office in any of these places.",
        ],
      },
      {
        heading: "Customer data and privacy",
        paragraphs: [
          "Idaho has a data breach notification law, and other rules may apply depending on your industry and where your customers live. Whether any of this applies to you is a question for your lawyer, as we can't give legal advice.",
          "The best protection is to collect less. We keep forms short, avoid asking for details you don't need, use https everywhere, and keep logins, updates and backups in order. We can add a clear privacy policy to your site.",
        ],
      },
      {
        heading: "Selling online from Idaho",
        paragraphs: [
          "If you sell products online, sales tax rules can depend on what you sell and where your customers are, and rules in other states may apply to your orders too. An online store needs its tax settings checked by your accountant before launch. We set up the store on Shopify or WooCommerce; we don't give tax advice.",
        ],
      },
      {
        heading: "Time zones and licences on your website",
        paragraphs: [
          "Most of Idaho is on Mountain time, while the northern part of the state is on Pacific time. We make your time zone clear on bookings and opening hours, which matters for customers and visitors who book from another part of the state or from another state or country.",
          "Some trades and professions in Idaho need a state or local licence or registration, and requirements depend on your trade and the size of the job. Check with the relevant state or local office about what applies to you. We show the licence details you give us on your website, usually in the footer and on your contact page, so customers can check you. Every site also follows common accessibility practice, such as readable text, descriptive image text and keyboard-friendly menus.",
        ],
      },
      {
        heading: "Prices in US dollars",
        bullets: [
          "Starter Website: from $300",
          "Business Website: from $899",
          "Online Store: from $1,250",
          "Website Redesign: from $300",
          "Care Plan: from $99 a month",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Start with a free website audit or a short call. We agree what the website needs, send a fixed quote, show you a design draft to approve, then build, test and launch it. You own your website, your domain and your accounts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost in Idaho?",
        a: "Our websites start from $300 for a starter site and $899 for a full business website. Online stores start from $1,250. You get a fixed quote before work starts.",
      },
      {
        q: "Do you have an office in Boise?",
        a: "No. We're a remote team and work with Idaho businesses online, with calls scheduled to suit Mountain or Pacific time.",
      },
      {
        q: "Can you build a website for a farm or food producer?",
        a: "Yes. We build product and about pages with real photos, seasonal availability and an ordering or enquiry form, and we help you state delivery and returns clearly.",
      },
      {
        q: "Can you build a website for an outdoor or tourism business?",
        a: "Yes. We build mobile-friendly sites with clear prices, booking or enquiry forms, maps and a page for each trip or activity, plus a notice banner for weather or conditions.",
      },
      {
        q: "Can you show my contractor licence on my website?",
        a: "Yes. Send us your licence details and we add them to your footer and contact page. What you need depends on your trade, so check with the relevant state or local office.",
      },
      {
        q: "Can I see a design before I pay?",
        a: "Yes. Ask for a free website prototype and we'll design your homepage within 48 hours, with no payment and no obligation. You only pay if you want us to build the full website.",
      },
    ],
    related: ["/web-design-usa", "/web-design-utah", "/web-design-oregon", "/web-design-washington", "/web-design-nevada", "/blog/small-business-website-security", "/pricing"],
  },
];
