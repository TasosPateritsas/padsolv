import type { StatId } from "@/config/site";

export type Locale = "en" | "el";

export type Dictionary = {
  nav: {
    home: string;
    services: string;
    work: string;
    team: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    place: string;
    line1: string;
    line2: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
  };
  services: {
    label: string;
    heading: string;
    intro: string;
    seeAll: string;
    items: Array<{
      title: string;
      description: string;
      icon: "app" | "agents" | "workflows" | "shop";
    }>;
  };
  work: {
    label: string;
    heading: string;
    intro: string;
    more: string;
    seeAll: string;
  };
  upcoming: {
    eyebrow: string;
    title: string;
    text: string;
    tags: string[];
    launch: string;
    soon: string;
    notify: string;
    viewProject: string;
    photoAlt: string;
  };
  team: {
    label: string;
    heading: string;
    intro: string;
    meet: string;
    photoSoon: string;
  };
  teamPage: {
    breadcrumb: string;
    titleLead: string;
    titleAccent: string;
    subtext: string;
    people: string;
    metaTitle: string;
    metaDescription: string;
    ogTitle: string;
    imageAlt: string;
  };
  contact: {
    label: string;
    heading: string;
    intro: string;
    introDetail: string;
    cta: string;
    directLabel: string;
  };
  contactPage: {
    metaTitle: string;
    metaDescription: string;
    hero: {
      /** One entry per line-mask line; the h1 reads them joined with spaces. */
      titleLines: string[];
      intro: string;
    };
    ways: {
      eyebrow: string;
      heading: string;
      message: { title: string; body: string };
      /** `{minutes}` is filled from `site.booking.durationMin`. */
      booking: { title: string; body: string; link: string };
      bookingConsent: { title: string; body: string; accept: string; cancel: string; policy: string };
      email: { title: string; body: string };
      phone: { title: string; body: string };
    };
    form: {
      firstName: string;
      lastName: string;
      email: string;
      category: string;
      categoryPlaceholder: string;
      categories: Array<{ value: string; label: string }>;
      otherLabel: string;
      description: string;
      submit: string;
      sending: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      error: string;
      privacyBefore: string;
      privacyLink: string;
      privacyAfter: string;
      errors: {
        firstName: string;
        lastName: string;
        emailRequired: string;
        emailInvalid: string;
        category: string;
        other: string;
        description: string;
      };
    };
    howWeWork: {
      title: string;
      steps: Array<{ title: string; body: string }>;
    };
    band: {
      slidesLabel: string;
      /** `{index}` is the 1-based slide number. */
      slideLabel: string;
    };
  };
  stats: Record<StatId, { label: string; note: string }>;
  reviews: {
    kicker: string;
    heading: string;
    reviewsOnGoogle: string;
    cardSource: string;
    ctaPrompt: string;
    cta: string;
    seeAll: string;
    pagesLabel: string;
    pageLabel: string;
    previous: string;
    next: string;
    rated: string;
  };
  backToTop: string;
  footer: {
    tagline: string;
    location: string;
    companyTitle: string;
    servicesTitle: string;
    contactTitle: string;
    services: Array<{ href: string; label: string }>;
    rights: string;
    privacy: string;
    cookies: string;
  };
  legal: {
    updated: string;
    privacy: { title: string; description: string; sections: Array<{ heading: string; body: string }> };
    cookies: { title: string; description: string; sections: Array<{ heading: string; body: string }> };
  };
  workPage: {
    breadcrumb: string;
    title: string;
    titleLines: [string, string];
    subtitle: string;
    metaTitle: string;
    metaDescription: string;
    viewProject: string;
    liveDivider: string;
    upcomingDivider: string;
    comingSoon: string;
    pagesLabel: string;
    previousPage: string;
    nextPage: string;
    ctaTitle: string;
    ctaBody: string;
    visitLive: string;
    metaClient: string;
    metaDid: string;
    metaStack: string;
    metaYear: string;
    briefHeading: string;
    builtHeading: string;
    insideHeading: string;
    allWork: string;
    nextProject: string;
  };
  servicesPage: {
    titleLines: Array<Array<{ text: string; accent?: true }>>;
    subtitle: string;
    metaTitle: string;
    metaDescription: string;
    divider: string;
    includedLabel: string;
    cta: string;
    proof: string;
    closingHeading: string;
    closingSubtext: string;
    closingCta: string;
    chips: Array<{
      href: string;
      label: string;
    }>;
    blocks: Array<{
      id: string;
      icon: "smartphone" | "bot" | "workflow" | "shopping-bag";
      kicker: string;
      heading: string;
      body: string;
      included: string[];
      steps: Array<{ title: string; detail: string }>;
      proof?: true;
    }>;
  };
};

const serviceChipHrefs = {
  app: "#app-development",
  agents: "#ai-agents",
  workflows: "#ai-workflows",
  shop: "#websites-eshops",
} as const;

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      work: "Work",
      team: "Team",
      contact: "Contact",
      cta: "Let's talk",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skip: "Skip to content",
    },
    hero: {
      eyebrow: "PADSOLV · ATHENS, GR",
      place: "ATHENS, GR",
      line1: "Three engineers. One agency.",
      line2: "You talk to the builders.",
      subtext:
        "We build your product from start to finish — websites, eshops, apps, AI agents and AI workflows — and run the technology behind it, as your own in-house team would.",
      primaryCta: "Let's talk",
      secondaryCta: "See our work",
    },
    services: {
      label: "Services",
      heading: "What we offer",
      intro:
        "Everything your product needs, under one roof. Start with one service, add more as you grow.",
      seeAll: "See all services",
      items: [
        {
          title: "App Development",
          description:
            "Custom product development, from the first wireframe to production deploy.",
          icon: "app",
        },
        {
          title: "AI Agents",
          description:
            "Custom agents that handle repetitive tasks and connect to the tools you already use.",
          icon: "agents",
        },
        {
          title: "AI Workflows",
          description: "Automation and AI integration into your everyday processes.",
          icon: "workflows",
        },
        {
          title: "Websites & Eshops",
          description: "Marketing sites and online stores with SEO built in, ready to sell.",
          icon: "shop",
        },
      ],
    },
    work: {
      label: "Selected work",
      heading: "Live sites for real businesses.",
      intro:
        "Websites, eshops and booking platforms we designed, built and launched — live today, for real clients.",
      more: "Just a glimpse of what we've built.",
      seeAll: "Explore all projects",
    },
    upcoming: {
      eyebrow: "Upcoming projects",
      title: "Weddingflow",
      text: "A three-sided wedding marketplace — from the first venue search to the seating plan.",
      tags: ["Couples", "Venues", "Wedding pros"],
      launch: "Launch:",
      soon: "soon",
      notify: "Get notified at launch",
      viewProject: "View project",
      photoAlt: "Weddingflow — wedding table under olive trees",
    },
    team: {
      label: "The team",
      heading: "Meet the builders.",
      intro: "Small enough to move fast, experienced enough to own the full stack — from brief to launch.",
      meet: "Meet the team",
      photoSoon: "PHOTO SOON",
    },
    contact: {
      label: "Contact",
      heading: "Tell us what you want to build.",
      intro: "Whatever your project needs!",
      introDetail: "We reply within one business day and walk you through the next steps.",
      cta: "Fill out the form",
      directLabel: "Prefer to reach us directly by email or phone?",
    },
    contactPage: {
      metaTitle: "Contact: Get a Quote or Book a Call | PADsolv",
      metaDescription:
        "Send us a message or book an intro call with PADsolv. App development, AI agents, automations and websites for startups. Based in Athens, working worldwide.",
      hero: {
        titleLines: ["Let's build something", "great, together!"],
        intro:
          "Fill out the form and tell us your idea, whatever it is. We reply within one business day, once we've properly looked into it.",
      },
      ways: {
        eyebrow: "Get in touch",
        heading: "Four ways to reach us.",
        message: {
          title: "Send a message",
          body: "Tell us what you want to build. We reply within one business day.",
        },
        booking: {
          title: "Book a call",
          body: "Pick a {minutes}-minute slot that suits you.",
          link: "Open the calendar",
        },
        bookingConsent: {
          title: "Open the booking calendar?",
          body: "Booking runs on Calendly, a third-party service. Opening it loads content from calendly.com, which may set cookies and receives your IP address. Nothing is loaded until you continue.",
          accept: "Continue to Calendly",
          cancel: "Not now",
          policy: "Cookie Policy",
        },
        email: { title: "Email us", body: "For briefs, questions or a quick hello." },
        phone: { title: "Call us", body: "Mon–Fri 09:00–18:00 · Sat 10:00–14:00" },
      },
      form: {
        firstName: "First name *",
        lastName: "Last name *",
        email: "Email *",
        category: "Category *",
        categoryPlaceholder: "Select a category",
        categories: [
          { value: "app", label: "App Development" },
          { value: "agents", label: "AI Agents" },
          { value: "workflows", label: "AI Workflows" },
          { value: "shop", label: "Websites & Eshops" },
          { value: "other", label: "Other" },
        ],
        otherLabel: "What else do you need? *",
        description: "Description *",
        submit: "Send us your message",
        sending: "Sending...",
        successTitle: "Thank you!",
        successBody:
          "We've received your message. We'll get back to you within one business day.",
        sendAnother: "Send another message",
        error: "Something went wrong. Please try again.",
        privacyBefore: "By sending this form you agree to our ",
        privacyLink: "Privacy Policy",
        privacyAfter: ". We only use your details to reply to you.",
        errors: {
          firstName: "Enter your first name.",
          lastName: "Enter your last name.",
          emailRequired: "Enter your email.",
          emailInvalid: "Enter a valid email address.",
          category: "Select a category.",
          other: "Tell us what else you need.",
          description: "Enter a description.",
        },
      },
      howWeWork: {
        title: "How we work",
        steps: [
          {
            title: "You reach out",
            body: "Through the form, by email, by phone or by booking a meeting.",
          },
          {
            title: "We discuss your needs",
            body: "We learn what you need and ask the right questions.",
          },
          {
            title: "You get a written proposal",
            body: "Scope, timeline and cost.",
          },
          {
            title: "We get started",
            body: "With regular updates at every step, through to delivery.",
          },
        ],
      },
      band: {
        slidesLabel: "Facts about PADsolv",
        slideLabel: "Show fact {index}",
      },
    },
    stats: {
      engineers: { label: "Senior engineers", note: "" },
      projects: {
        label: "Projects delivered",
        note: "Websites, apps and eshops we've built and shipped.",
      },
      years: { label: "Years experience", note: "The team's experience, brought to every project." },
      inHouse: { label: "In-house team", note: "No outsourcing — the three of us build everything." },
    },
    reviews: {
      kicker: "Reviews",
      heading: "What our clients say",
      reviewsOnGoogle: "{count} reviews on Google",
      cardSource: "Review on Google",
      ctaPrompt: "Worked with us?",
      cta: "Leave us a review",
      seeAll: "See all reviews on Google",
      pagesLabel: "Reviews pages",
      pageLabel: "Page {page}",
      previous: "Previous",
      next: "Next",
      rated: "Rated {rating} out of 5",
    },
    backToTop: "Back to top",
    teamPage: {
      breadcrumb: "PADsolv › Team",
      titleLead: "The people behind ",
      titleAccent: "the code.",
      subtext:
        "Three engineers, no account managers, no outsourcing. The people you meet on the first call are the people who build your product.",
      people: "Despoina, Pantelis & Anastasis · Athens",
      metaTitle: "Meet the Team: Software Engineers in Athens | PADsolv",
      metaDescription:
        "Meet Despoina, Pantelis and Anastasis, the engineers behind PADsolv, a software development agency in Athens. Design, code and launch, with no outsourcing.",
      ogTitle: "Meet the Team: Software Engineers in Athens | PADsolv",
      imageAlt: "The PADsolv team: Despoina, Pantelis and Anastasis",
    },
    footer: {
      tagline: "Websites, apps and AI — designed, built and run by three engineers.",
      location: "Athens, Greece",
      companyTitle: "Company",
      servicesTitle: "Services",
      contactTitle: "Get in touch",
      services: [
        { href: "/services#app-development", label: "App development" },
        { href: "/services#ai-agents", label: "AI agents" },
        { href: "/services#ai-workflows", label: "AI workflows" },
        { href: "/services#websites-eshops", label: "Websites & eshops" },
      ],
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
    },
    legal: {
      updated: "Last updated: 19 December 2026.",
      privacy: {
        title: "Privacy Policy",
        description:
          "What personal data PADsolv collects through this site, why, who receives it, how long we keep it, and your rights.",
        sections: [
          {
            heading: "Who is responsible",
            body: "{name} is run by Despoina Ntolka, Pantelis Karamailis and Anastasis Pateritsas, three freelance engineers based in Athens, Greece. Together we decide how your data is used. For anything about your data, write to {email}.",
          },
          {
            heading: "What we collect and why",
            body: "- Contact form: your name, email address, the category you choose and your message. We use them to reply and, if you ask, to prepare a proposal. Legal basis: steps taken at your request before a contract (Article 6(1)(b) GDPR).\n- Launch list: your email address, optionally your role, the language and page you signed up from, and the wording you agreed to. We use them only to tell you when the product launches. Legal basis: your consent (Article 6(1)(a)).\n- Email, phone and booking: if you write to a @padsolv.com address, call us or book a call, we keep what you send and the details of the call so we can answer you. Legal basis: steps taken at your request, or our legitimate interest in running our business (Article 6(1)(b) and (f)).\n- Technical data: when you visit, our hosting provider processes your IP address and basic request details (page, time, browser) to deliver the site and keep it secure. Legal basis: our legitimate interest in a working, secure site (Article 6(1)(f)).",
          },
          {
            heading: "What we do not do",
            body: "We do not sell your data. We do not run analytics, advertising or social media trackers on this site, we do not profile visitors and we make no automated decisions about you.",
          },
          {
            heading: "Who receives your data",
            body: "Only the providers we need to run the site and answer you:\n\n- Cloudflare, Inc.: hosts and delivers this site and forwards email sent to @padsolv.com addresses.\n- Google (Gmail): the personal inboxes of the three of us, where forwarded email arrives.\n- Resend: sends what you submit through the contact form and the launch list to our inbox.\n- Calendly: only if you choose to book a call. See the Cookie Policy.\n\nWe do not share your data with anyone else, except where the law requires it.",
          },
          {
            heading: "Transfers outside the EU",
            body: "Cloudflare, Google, Resend and Calendly are based in the United States. Where any of our providers handles your data outside the EU, the transfer relies on the EU–US Data Privacy Framework or on the EU Standard Contractual Clauses.",
          },
          {
            heading: "How long we keep it",
            body: "- Contact enquiries: up to 24 months after our last exchange with you. If we work together, we keep what the contract and the law (for example tax records) require.\n- Launch list: until you unsubscribe, or 12 months after we send the launch email, whichever comes first.\n- Server logs: kept by our hosting provider for a short period only.\n\nYou can ask us to delete your data sooner at any time.",
          },
          {
            heading: "Your rights",
            body: "You can ask us to access, correct or delete your data, to limit or object to how we use it, and to give you a copy you can move elsewhere. Where we rely on your consent, you can withdraw it at any time. Write to {email}; we answer within one month.\n\nYou can also lodge a complaint with the Hellenic Data Protection Authority (www.dpa.gr).",
          },
          {
            heading: "Changes",
            body: "If we change how we handle your data, we will update this page and its date.",
          },
        ],
      },
      cookies: {
        title: "Cookie Policy",
        description: "Which cookies and similar storage PADsolv uses. Short answer: none, apart from Calendly when you book a call.",
        sections: [
          {
            heading: "The short version",
            body: "This site sets no cookies and stores nothing in your browser, so there is no cookie banner. We use no analytics, advertising or social media trackers.",
          },
          {
            heading: "Booking a call (Calendly)",
            body: "Calendly is the only third-party service on the site. It loads only after you choose to book and confirm in the notice that appears; until then nothing from Calendly is loaded. Once it loads, Calendly can set its own cookies and receives your IP address, under its own privacy policy.\n\nWe remember your confirmation only for the current browser tab, in session storage. It is removed when you close the tab.",
          },
          {
            heading: "Fonts, images and video",
            body: "Fonts, images and videos on this site are served from our own domain. They do not contact other companies.",
          },
          {
            heading: "Links to other sites",
            body: "Links to GitHub, LinkedIn, Google and our clients' websites open other sites. Their cookies and privacy policies apply once you leave.",
          },
          {
            heading: "Your browser",
            body: "You can block or delete cookies and site storage in your browser settings at any time.",
          },
          {
            heading: "If this changes",
            body: "If we ever add analytics or other third-party tools, this page will say so and we will ask for your consent before they switch on.",
          },
        ],
      },
    },
    workPage: {
      breadcrumb: "Work",
      title: "Websites, eshops and booking sites — live and working.",
      titleLines: ["Websites, eshops and booking", "sites — live and working."],
      subtitle: "Real businesses that run on what we built — every site here is live and in use.",
      metaTitle: "Work: Websites, Eshops & Booking Sites | PADsolv",
      metaDescription:
        "Websites, eshops and booking sites we designed and built for real businesses, like Salty Boat Trips, Dr. Baumann and Techne. All live and in use.",
      viewProject: "View project",
      liveDivider: "Live projects",
      upcomingDivider: "Upcoming",
      comingSoon: "Coming soon",
      pagesLabel: "Project pages",
      previousPage: "Previous page",
      nextPage: "Next page",
      ctaTitle: "Have a project in mind?",
      ctaBody: "Tell us what you want to build — we reply within one business day.",
      visitLive: "Visit live site",
      metaClient: "Client",
      metaDid: "What we did",
      metaStack: "Built with",
      metaYear: "Year",
      briefHeading: "The brief",
      builtHeading: "What we built",
      insideHeading: "Inside the site",
      allWork: "All work",
      nextProject: "Next project",
    },
    servicesPage: {
      titleLines: [
        [{ text: "Everything your product needs" }],
        [{ text: "to launch " }, { text: "and grow.", accent: true }],
      ],
      subtitle:
        "App development, AI agents, workflow automation, and websites & eshops — all under one roof.",
      metaTitle: "Services: Apps, AI Agents & Websites | PADsolv",
      metaDescription:
        "Custom app development, AI agents, AI workflow automation, websites and eshops for startups and small businesses. Based in Athens, working worldwide.",
      divider: "Services",
      includedLabel: "What's included",
      cta: "Book a discovery call",
      proof: "See related work",
      closingHeading: "Not sure what you need?",
      closingSubtext:
        "A free 30-minute call scopes the right starting point — and every project gets a written proposal with scope, timeline and cost before any work starts.",
      closingCta: "Let's talk",
      blocks: [
        {
          id: "app-development",
          icon: "smartphone",
          kicker: "App development",
          heading: "Custom products, ready to succeed.",
          body: "Product development, from the first wireframe to production deploy — websites, mobile apps, and internal tools built around how your business actually works.",
          included: [
            "Discovery and technical scoping",
            "UI/UX design and prototyping",
            "Development (web, mobile, or both)",
            "QA testing and production deployment",
            "Optional ongoing maintenance and feature support",
          ],
          steps: [
            { title: "Discover", detail: "Scope + requirements" },
            { title: "Build", detail: "Design + development" },
            { title: "Launch", detail: "Deploy + support" },
          ],
        },
        {
          id: "ai-agents",
          icon: "bot",
          kicker: "AI agents",
          heading: "Custom agents, ready to work for you.",
          body: "Custom agents that handle repetitive tasks and connect to the tools you already use — support triage, lead qualification, internal ops.",
          included: [
            "Workflow audit and use-case scoping",
            "Custom agent build, integrated with your CRM/tools",
            "Testing and staged rollout",
            "Optional yearly plan for monitoring and updates",
          ],
          steps: [
            { title: "Discover", detail: "Audit + roadmap" },
            { title: "Build", detail: "Design + integrate" },
            { title: "Launch", detail: "Roll out + support" },
          ],
        },
        {
          id: "ai-workflows",
          icon: "workflow",
          kicker: "AI workflows",
          heading: "Custom workflows, ready to save you hours.",
          body: "Automation and AI integration into your everyday processes — so your team spends less time on manual work and more time on what matters.",
          included: [
            "Process audit and automation opportunity mapping",
            "Custom workflow design and AI integration",
            "Integration with your existing tools (CRM, email, spreadsheets, etc.)",
            "Testing and staged rollout",
            "Optional yearly plan for monitoring and updates",
          ],
          steps: [
            { title: "Discover", detail: "Audit + opportunities" },
            { title: "Build", detail: "Design + integrate" },
            { title: "Launch", detail: "Roll out + support" },
          ],
        },
        {
          id: "websites-eshops",
          icon: "shopping-bag",
          kicker: "Websites & eshops",
          heading: "Custom sites and stores, ready to sell.",
          body: "Marketing sites and online stores, built fast, with SEO wired in from day one — so you're ready to launch and start selling immediately.",
          included: [
            "Discovery and content/structure planning",
            "Custom design and development (no templates)",
            "Eshop setup — checkout, inventory, product pages (if applicable)",
            "Technical SEO and page speed optimization",
            "QA testing and launch",
            "Optional ongoing maintenance and content updates",
          ],
          steps: [
            { title: "Discover", detail: "Scope + content" },
            { title: "Build", detail: "Design + development" },
            { title: "Launch", detail: "SEO + deploy" },
          ],
          proof: true,
        },
      ],
      chips: [
        { href: serviceChipHrefs.app, label: "App development" },
        { href: serviceChipHrefs.agents, label: "AI agents" },
        { href: serviceChipHrefs.workflows, label: "AI workflows" },
        { href: serviceChipHrefs.shop, label: "Websites & eshops" },
      ],
    },
  },
  el: {
    nav: {
      home: "Αρχική",
      services: "Υπηρεσίες",
      work: "Έργα",
      team: "Ομάδα",
      contact: "Επικοινωνία",
      cta: "Ας μιλήσουμε",
      openMenu: "Άνοιγμα μενού",
      closeMenu: "Κλείσιμο μενού",
      skip: "Μετάβαση στο περιεχόμενο",
    },
    hero: {
      eyebrow: "PADSOLV · ΑΘΗΝΑ, GR",
      place: "ΑΘΗΝΑ",
      line1: "Τρεις μηχανικοί. Ένα agency.",
      line2: "Μιλάτε με αυτούς που χτίζουν.",
      subtext:
        "Φτιάχνουμε το προϊόν σας από την αρχή ως το τέλος — websites, eshops, εφαρμογές, AI agents και AI workflows — και αναλαμβάνουμε όλο το τεχνικό κομμάτι, όπως θα έκανε η δική σας in-house ομάδα.",
      primaryCta: "Ας μιλήσουμε",
      secondaryCta: "Δείτε τη δουλειά μας",
    },
    services: {
      label: "Υπηρεσίες",
      heading: "Τι προσφέρουμε",
      intro:
        "Όλα όσα χρειάζεται το προϊόν σας, κάτω από μία στέγη. Ξεκινήστε με μία υπηρεσία και προσθέστε κι άλλες καθώς μεγαλώνετε.",
      seeAll: "Δείτε όλες τις υπηρεσίες",
      items: [
        {
          title: "Ανάπτυξη εφαρμογών",
          description:
            "Ανάπτυξη προϊόντος από το πρώτο wireframe έως το production deploy.",
          icon: "app",
        },
        {
          title: "AI agents",
          description:
            "Agents που αναλαμβάνουν επαναλαμβανόμενες εργασίες και συνδέονται με τα εργαλεία που ήδη χρησιμοποιείτε.",
          icon: "agents",
        },
        {
          title: "AI workflows",
          description: "Αυτοματισμοί και ενσωμάτωση AI στις καθημερινές σας διαδικασίες.",
          icon: "workflows",
        },
        {
          title: "Websites & eshops",
          description:
            "Ιστοσελίδες και eshops με SEO από την πρώτη μέρα, έτοιμα να πουλήσουν.",
          icon: "shop",
        },
      ],
    },
    work: {
      label: "Επιλεγμένα έργα",
      heading: "Έργα που ήδη δουλεύουν για τους πελάτες μας.",
      intro:
        "Websites, eshops και πλατφόρμες κρατήσεων που σχεδιάσαμε, φτιάξαμε και βγάλαμε live — σε λειτουργία σήμερα, για πραγματικούς πελάτες.",
      more: "Μια μικρή γεύση από τη δουλειά μας.",
      seeAll: "Δείτε όλα τα έργα",
    },
    upcoming: {
      eyebrow: "Επερχόμενα έργα",
      title: "Weddingflow",
      text: "Ένα marketplace γάμου τριών πλευρών — από την πρώτη αναζήτηση χώρου ως το πλάνο τραπεζιών.",
      tags: ["Ζευγάρια", "Χώροι", "Επαγγελματίες γάμου"],
      launch: "Launch:",
      soon: "σύντομα",
      notify: "Ενημερώστε με στο launch",
      viewProject: "Δείτε το έργο",
      photoAlt: "Weddingflow — τραπέζι γάμου κάτω από ελιές",
    },
    team: {
      label: "Η ομάδα",
      heading: "Γνωρίστε αυτούς που χτίζουν.",
      intro:
        "Μικρή ομάδα για να κινούμαστε γρήγορα, με την εμπειρία να αναλάβουμε όλο το έργο — από την ιδέα ως το launch.",
      meet: "Γνωρίστε την ομάδα",
      photoSoon: "ΦΩΤΟΓΡΑΦΙΑ ΣΥΝΤΟΜΑ",
    },
    contact: {
      label: "Επικοινωνία",
      heading: "Πείτε μας τι θέλετε να φτιάξετε.",
      intro: "Ό,τι κι αν χρειάζεστε για το project σας!",
      introDetail: "Απαντάμε εντός μίας εργάσιμης ημέρας και σας λέμε τα επόμενα βήματα.",
      cta: "Συμπληρώστε τη φόρμα",
      directLabel: "Προτιμάτε κατευθείαν email ή κινητό;",
    },
    contactPage: {
      metaTitle: "Επικοινωνία: προσφορά ή ραντεβού | PADsolv",
      metaDescription:
        "Στείλτε μας μήνυμα ή κλείστε ραντεβού γνωριμίας. Ανάπτυξη εφαρμογών, AI agents, αυτοματισμοί και κατασκευή ιστοσελίδων, με έδρα την Αθήνα.",
      hero: {
        titleLines: ["Ας φτιάξουμε κάτι", "σπουδαίο μαζί!"],
        intro:
          "Συμπληρώστε τη φόρμα και πείτε μας την ιδέα σας, όποια κι αν είναι. Απαντάμε μέσα σε μία εργάσιμη μέρα, αφού τη δούμε προσεκτικά.",
      },
      ways: {
        eyebrow: "Επικοινωνία",
        heading: "Τέσσερις τρόποι να μας βρείτε.",
        message: {
          title: "Στείλτε μήνυμα",
          body: "Πείτε μας τι θέλετε να φτιάξετε. Απαντάμε μέσα σε μία εργάσιμη μέρα.",
        },
        booking: {
          title: "Κλείστε μια κλήση",
          body: "Διαλέξτε ένα {minutes}λεπτο που σας βολεύει.",
          link: "Ανοίξτε το ημερολόγιο",
        },
        bookingConsent: {
          title: "Να ανοίξει το ημερολόγιο κρατήσεων;",
          body: "Οι κρατήσεις γίνονται μέσω Calendly, υπηρεσίας τρίτου. Το άνοιγμα φορτώνει περιεχόμενο από το calendly.com, το οποίο μπορεί να ορίσει cookies και λαμβάνει τη διεύθυνση IP σας. Τίποτα δεν φορτώνεται μέχρι να συνεχίσετε.",
          accept: "Συνέχεια στο Calendly",
          cancel: "Όχι τώρα",
          policy: "Πολιτική cookies",
        },
        email: { title: "Στείλτε email", body: "Για brief, ερωτήσεις ή ένα γρήγορο γεια." },
        phone: { title: "Καλέστε μας", body: "Δευ–Παρ 09:00–18:00 · Σάβ 10:00–14:00" },
      },
      form: {
        firstName: "Όνομα *",
        lastName: "Επώνυμο *",
        email: "Email *",
        category: "Κατηγορία *",
        categoryPlaceholder: "Επιλέξτε κατηγορία",
        categories: [
          { value: "app", label: "Ανάπτυξη εφαρμογών" },
          { value: "agents", label: "AI agents" },
          { value: "workflows", label: "AI workflows" },
          { value: "shop", label: "Websites & eshops" },
          { value: "other", label: "Άλλο" },
        ],
        otherLabel: "Τι άλλο χρειάζεστε; *",
        description: "Περιγραφή *",
        submit: "Στείλτε το μήνυμα",
        sending: "Αποστολή...",
        successTitle: "Ευχαριστούμε!",
        successBody:
          "Λάβαμε το μήνυμά σας. Θα επικοινωνήσουμε μαζί σας εντός μίας εργάσιμης ημέρας.",
        sendAnother: "Στείλτε άλλο μήνυμα",
        error: "Κάτι πήγε στραβά. Δοκιμάστε ξανά.",
        privacyBefore: "Στέλνοντας τη φόρμα συμφωνείτε με την ",
        privacyLink: "Πολιτική απορρήτου",
        privacyAfter: ". Χρησιμοποιούμε τα στοιχεία σας μόνο για να σας απαντήσουμε.",
        errors: {
          firstName: "Συμπληρώστε το όνομά σας.",
          lastName: "Συμπληρώστε το επώνυμό σας.",
          emailRequired: "Συμπληρώστε το email σας.",
          emailInvalid: "Συμπληρώστε ένα έγκυρο email.",
          category: "Επιλέξτε κατηγορία.",
          other: "Πείτε μας τι άλλο χρειάζεστε.",
          description: "Συμπληρώστε την περιγραφή.",
        },
      },
      howWeWork: {
        title: "Πώς δουλεύουμε",
        steps: [
          {
            title: "Επικοινωνείτε",
            body: "Μέσω φόρμας, email, τηλεφώνου ή κλείνοντας ραντεβού.",
          },
          {
            title: "Συζητάμε τις ανάγκες σας",
            body: "Μαθαίνουμε τι χρειάζεστε και κάνουμε τις σωστές ερωτήσεις.",
          },
          {
            title: "Παίρνετε γραπτή πρόταση",
            body: "Αντικείμενο, χρονοδιάγραμμα και κόστος.",
          },
          {
            title: "Ξεκινάμε",
            body: "Με τακτικές ενημερώσεις σε κάθε βήμα, μέχρι την παράδοση.",
          },
        ],
      },
      band: {
        slidesLabel: "Στοιχεία για την PADsolv",
        slideLabel: "Δείτε το στοιχείο {index}",
      },
    },
    stats: {
      engineers: { label: "senior μηχανικοί", note: "" },
      projects: {
        label: "Έργα που παραδώσαμε",
        note: "Websites, εφαρμογές και eshops που έχουμε φτιάξει και παραδώσει.",
      },
      years: { label: "Χρόνια εμπειρίας", note: "Η εμπειρία της ομάδας μας, σε κάθε project." },
      inHouse: { label: "In-house ομάδα", note: "Χωρίς outsourcing — όλα τα φτιάχνουμε οι τρεις μας." },
    },
    reviews: {
      kicker: "Κριτικές",
      heading: "Τι λένε οι πελάτες μας",
      reviewsOnGoogle: "{count} κριτικές στο Google",
      cardSource: "Κριτική στο Google",
      ctaPrompt: "Συνεργαστήκαμε;",
      cta: "Αφήστε μας μια κριτική",
      seeAll: "Δείτε όλες τις κριτικές στο Google",
      pagesLabel: "Σελίδες κριτικών",
      pageLabel: "Σελίδα {page}",
      previous: "Προηγούμενη",
      next: "Επόμενη",
      rated: "Βαθμολογία {rating} από 5",
    },
    backToTop: "Επιστροφή στην κορυφή",
    teamPage: {
      breadcrumb: "PADsolv › Ομάδα",
      titleLead: "Οι άνθρωποι πίσω από ",
      titleAccent: "τον κώδικα.",
      subtext:
        "Τρεις μηχανικοί, χωρίς account managers, χωρίς outsourcing. Οι άνθρωποι που γνωρίζετε στην αρχική συνάντηση είναι αυτοί που χτίζουν το προϊόν σας.",
      people: "Δέσποινα, Παντελής & Αναστάσης · Αθήνα",
      metaTitle: "Η ομάδα: μηχανικοί λογισμικού στην Αθήνα | PADsolv",
      metaDescription:
        "Γνωρίστε τη Δέσποινα, τον Παντελή και τον Αναστάση, τους μηχανικούς της PADsolv, agency λογισμικού. Σχεδιασμός, κώδικας και launch, χωρίς outsourcing.",
      ogTitle: "Η ομάδα: μηχανικοί λογισμικού στην Αθήνα | PADsolv",
      imageAlt: "Η ομάδα της PADsolv: Δέσποινα, Παντελής και Αναστάσης",
    },
    footer: {
      tagline:
        "Websites, εφαρμογές και AI — σχεδιασμένα, χτισμένα και υποστηριζόμενα από τρεις μηχανικούς.",
      location: "Αθήνα, Ελλάδα",
      companyTitle: "Εταιρεία",
      servicesTitle: "Υπηρεσίες",
      contactTitle: "Επικοινωνία",
      services: [
        { href: "/services#app-development", label: "Ανάπτυξη εφαρμογών" },
        { href: "/services#ai-agents", label: "AI agents" },
        { href: "/services#ai-workflows", label: "AI workflows" },
        { href: "/services#websites-eshops", label: "Websites & eshops" },
      ],
      rights: "Με επιφύλαξη παντός δικαιώματος.",
      privacy: "Πολιτική απορρήτου",
      cookies: "Πολιτική cookies",
    },
    legal: {
      updated: "Τελευταία ενημέρωση: 19 Δεκεμβρίου 2026.",
      privacy: {
        title: "Πολιτική απορρήτου",
        description:
          "Ποια προσωπικά δεδομένα συλλέγει η PADsolv μέσω αυτού του site, γιατί, ποιος τα λαμβάνει, πόσο τα κρατάμε και ποια είναι τα δικαιώματά σας.",
        sections: [
          {
            heading: "Ποιος είναι υπεύθυνος",
            body: "Η {name} λειτουργεί από τη Δέσποινα Ντόλκα, τον Παντελή Καραμαϊλή και τον Αναστάση Πατερίτσα, τρεις ελεύθερους επαγγελματίες μηχανικούς στην Αθήνα. Αποφασίζουμε από κοινού πώς χρησιμοποιούνται τα δεδομένα σας. Για οτιδήποτε αφορά τα δεδομένα σας, γράψτε στο {email}.",
          },
          {
            heading: "Τι συλλέγουμε και γιατί",
            body: "- Φόρμα επικοινωνίας: το όνομά σας, το email σας, την κατηγορία που επιλέγετε και το μήνυμά σας. Τα χρησιμοποιούμε για να απαντήσουμε και, αν το ζητήσετε, να ετοιμάσουμε προσφορά. Νομική βάση: ενέργειες κατόπιν αιτήματός σας πριν από τη σύναψη σύμβασης (άρθρο 6 παρ. 1 β΄ ΓΚΠΔ).\n- Λίστα launch: το email σας, προαιρετικά τον ρόλο σας, τη γλώσσα και τη σελίδα από την οποία εγγραφήκατε, καθώς και το κείμενο που αποδεχτήκατε. Τα χρησιμοποιούμε μόνο για να σας ενημερώσουμε όταν κυκλοφορήσει το προϊόν. Νομική βάση: η συγκατάθεσή σας (άρθρο 6 παρ. 1 α΄).\n- Email, τηλέφωνο και κρατήσεις: αν γράψετε σε διεύθυνση @padsolv.com, μας καλέσετε ή κλείσετε ραντεβού, κρατάμε όσα μας στείλετε και τα στοιχεία της κλήσης για να σας απαντήσουμε. Νομική βάση: ενέργειες κατόπιν αιτήματός σας ή έννομο συμφέρον μας να λειτουργούμε την επιχείρησή μας (άρθρο 6 παρ. 1 β΄ και στ΄).\n- Τεχνικά δεδομένα: όταν επισκέπτεστε το site, ο πάροχος φιλοξενίας επεξεργάζεται τη διεύθυνση IP και βασικά στοιχεία του αιτήματος (σελίδα, ώρα, browser) για να παραδώσει το site και να το προστατεύει. Νομική βάση: έννομο συμφέρον μας για ένα λειτουργικό και ασφαλές site (άρθρο 6 παρ. 1 στ΄).",
          },
          {
            heading: "Τι δεν κάνουμε",
            body: "Δεν πουλάμε τα δεδομένα σας. Δεν χρησιμοποιούμε analytics, διαφημιστικά ή social trackers σε αυτό το site, δεν κάνουμε profiling επισκεπτών και δεν παίρνουμε αυτοματοποιημένες αποφάσεις για εσάς.",
          },
          {
            heading: "Ποιος λαμβάνει τα δεδομένα σας",
            body: "Μόνο οι πάροχοι που χρειαζόμαστε για να λειτουργεί το site και να σας απαντάμε:\n\n- Cloudflare, Inc.: φιλοξενεί και παραδίδει το site και προωθεί τα email που στέλνονται σε διευθύνσεις @padsolv.com.\n- Google (Gmail): τα προσωπικά εισερχόμενα των τριών μας, όπου φτάνουν τα προωθημένα email.\n- Resend: στέλνει στο inbox μας όσα υποβάλλετε από τη φόρμα επικοινωνίας και τη λίστα launch.\n- Calendly: μόνο αν επιλέξετε να κλείσετε ραντεβού. Δείτε την πολιτική cookies.\n\nΔεν μοιραζόμαστε τα δεδομένα σας με κανέναν άλλον, εκτός αν το απαιτεί ο νόμος.",
          },
          {
            heading: "Διαβιβάσεις εκτός ΕΕ",
            body: "Η Cloudflare, η Google, η Resend και το Calendly εδρεύουν στις ΗΠΑ. Όταν κάποιος πάροχός μας επεξεργάζεται τα δεδομένα σας εκτός ΕΕ, βασιζόμαστε στο πλαίσιο προστασίας δεδομένων ΕΕ–ΗΠΑ (Data Privacy Framework) ή στις Τυποποιημένες Συμβατικές Ρήτρες της ΕΕ.",
          },
          {
            heading: "Πόσο τα κρατάμε",
            body: "- Μηνύματα επικοινωνίας: έως 24 μήνες μετά την τελευταία μας επικοινωνία. Αν συνεργαστούμε, κρατάμε ό,τι απαιτούν η σύμβαση και ο νόμος (π.χ. φορολογικά στοιχεία).\n- Λίστα launch: μέχρι να διαγραφείτε ή 12 μήνες μετά την αποστολή του email κυκλοφορίας, ό,τι προηγηθεί.\n- Logs του διακομιστή: τα κρατά ο πάροχος φιλοξενίας μόνο για σύντομο διάστημα.\n\nΜπορείτε να ζητήσετε τη διαγραφή των δεδομένων σας νωρίτερα, οποτεδήποτε.",
          },
          {
            heading: "Τα δικαιώματά σας",
            body: "Μπορείτε να ζητήσετε πρόσβαση, διόρθωση ή διαγραφή των δεδομένων σας, περιορισμό ή αντίρρηση στη χρήση τους και αντίγραφο που μπορείτε να μεταφέρετε αλλού. Όπου βασιζόμαστε στη συγκατάθεσή σας, μπορείτε να την ανακαλέσετε οποτεδήποτε. Γράψτε στο {email}· απαντάμε εντός ενός μήνα.\n\nΜπορείτε επίσης να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (www.dpa.gr).",
          },
          {
            heading: "Αλλαγές",
            body: "Αν αλλάξει ο τρόπος που χειριζόμαστε τα δεδομένα σας, θα ενημερώσουμε αυτή τη σελίδα και την ημερομηνία της.",
          },
        ],
      },
      cookies: {
        title: "Πολιτική cookies",
        description: "Ποια cookies και παρόμοια αποθήκευση χρησιμοποιεί η PADsolv. Συνοπτικά: καμία, εκτός από το Calendly όταν κλείνετε ραντεβού.",
        sections: [
          {
            heading: "Συνοπτικά",
            body: "Αυτό το site δεν ορίζει cookies και δεν αποθηκεύει τίποτα στον browser σας, γι' αυτό δεν υπάρχει banner cookies. Δεν χρησιμοποιούμε analytics, διαφημιστικά ή social trackers.",
          },
          {
            heading: "Κράτηση ραντεβού (Calendly)",
            body: "Το Calendly είναι η μόνη υπηρεσία τρίτου στο site. Φορτώνει μόνο αφού επιλέξετε να κλείσετε ραντεβού και επιβεβαιώσετε στην ειδοποίηση που εμφανίζεται· μέχρι τότε δεν φορτώνεται τίποτα από το Calendly. Όταν φορτώσει, το Calendly μπορεί να ορίσει δικά του cookies και λαμβάνει τη διεύθυνση IP σας, σύμφωνα με τη δική του πολιτική απορρήτου.\n\nΤην επιβεβαίωσή σας την κρατάμε μόνο για την τρέχουσα καρτέλα του browser, σε session storage. Διαγράφεται όταν κλείσετε την καρτέλα.",
          },
          {
            heading: "Γραμματοσειρές, εικόνες και βίντεο",
            body: "Οι γραμματοσειρές, οι εικόνες και τα βίντεο αυτού του site σερβίρονται από το δικό μας domain. Δεν επικοινωνούν με άλλες εταιρείες.",
          },
          {
            heading: "Σύνδεσμοι σε άλλα sites",
            body: "Οι σύνδεσμοι προς GitHub, LinkedIn, Google και τα sites των πελατών μας ανοίγουν άλλα sites. Μόλις φύγετε, ισχύουν τα δικά τους cookies και οι δικές τους πολιτικές απορρήτου.",
          },
          {
            heading: "Ο browser σας",
            body: "Μπορείτε να μπλοκάρετε ή να διαγράψετε cookies και αποθηκευμένα δεδομένα sites από τις ρυθμίσεις του browser σας οποτεδήποτε.",
          },
          {
            heading: "Αν αλλάξει κάτι",
            body: "Αν ποτέ προσθέσουμε analytics ή άλλα εργαλεία τρίτων, η σελίδα αυτή θα το αναφέρει και θα ζητήσουμε τη συγκατάθεσή σας πριν ενεργοποιηθούν.",
          },
        ],
      },
    },
    workPage: {
      breadcrumb: "Έργα",
      title: "Websites, eshops και booking sites — live και σε λειτουργία.",
      titleLines: ["Websites, eshops και booking", "sites — live και σε λειτουργία."],
      subtitle: "Sites που φτιάξαμε για πραγματικές επιχειρήσεις — όλα είναι live και σε χρήση σήμερα.",
      metaTitle: "Έργα: websites, eshops και booking sites | PADsolv",
      metaDescription:
        "Websites, eshops και booking sites που σχεδιάσαμε και φτιάξαμε για πραγματικές επιχειρήσεις, όπως Salty Boat Trips, Dr. Baumann και Techne. Όλα live.",
      viewProject: "Δείτε το έργο",
      liveDivider: "Έργα σε λειτουργία",
      upcomingDivider: "Επερχόμενα έργα",
      comingSoon: "Σύντομα",
      pagesLabel: "Σελίδες έργων",
      previousPage: "Προηγούμενη σελίδα",
      nextPage: "Επόμενη σελίδα",
      ctaTitle: "Έχετε κάποιο project στο μυαλό σας;",
      ctaBody: "Πείτε μας τι θέλετε να φτιάξουμε — απαντάμε μέσα σε μία εργάσιμη.",
      visitLive: "Δείτε το live site",
      metaClient: "Πελάτης",
      metaDid: "Τι κάναμε",
      metaStack: "Τεχνολογία",
      metaYear: "Χρονιά",
      briefHeading: "Το ζητούμενο",
      builtHeading: "Τι φτιάξαμε",
      insideHeading: "Μέσα στο site",
      allWork: "Όλα τα έργα",
      nextProject: "Επόμενο έργο",
    },
    servicesPage: {
      titleLines: [
        [{ text: "Το προϊόν σας, από την ιδέα" }],
        [{ text: "στην πραγματικότητα.", accent: true }],
      ],
      subtitle:
        "Ανάπτυξη εφαρμογών, AI agents, αυτοματισμοί και websites & eshops — όλα σε ένα μέρος.",
      metaTitle: "Υπηρεσίες: εφαρμογές, AI agents & websites | PADsolv",
      metaDescription:
        "Ανάπτυξη εφαρμογών, AI agents, αυτοματισμοί, κατασκευή ιστοσελίδων και eshop για startups και μικρές επιχειρήσεις. Με έδρα την Αθήνα, για πελάτες παντού.",
      divider: "Υπηρεσίες",
      includedLabel: "Τι περιλαμβάνει",
      cta: "Κλείστε μια συνάντηση γνωριμίας",
      proof: "Δείτε σχετικά έργα",
      closingHeading: "Δεν ξέρετε τι χρειάζεστε;",
      closingSubtext:
        "Μια δωρεάν 30λεπτη συζήτηση ορίζει το σωστό σημείο εκκίνησης — και κάθε project παίρνει γραπτή προσφορά με scope, χρονοδιάγραμμα και κόστος πριν ξεκινήσει οποιαδήποτε δουλειά.",
      closingCta: "Ας μιλήσουμε",
      blocks: [
        {
          id: "app-development",
          icon: "smartphone",
          kicker: "Ανάπτυξη εφαρμογών",
          heading: "Custom προϊόντα, έτοιμα να πετύχουν.",
          body: "Ανάπτυξη προϊόντος, από το πρώτο wireframe έως το production deploy — websites, mobile apps και εσωτερικά εργαλεία, φτιαγμένα γύρω από το πώς δουλεύει πραγματικά η επιχείρησή σας.",
          included: [
            "Ανάλυση απαιτήσεων και τεχνικός σχεδιασμός",
            "UI/UX design και prototyping",
            "Ανάπτυξη (web, mobile, ή και τα δύο)",
            "Έλεγχος ποιότητας (QA) και production deployment",
            "Προαιρετική συνεχής συντήρηση και υποστήριξη νέων features",
          ],
          steps: [
            { title: "Ανάλυση", detail: "Scope + απαιτήσεις" },
            { title: "Ανάπτυξη", detail: "Design + development" },
            { title: "Παράδοση", detail: "Deploy + υποστήριξη" },
          ],
        },
        {
          id: "ai-agents",
          icon: "bot",
          kicker: "AI agents",
          heading: "Custom agents, έτοιμοι να δουλέψουν για σας.",
          body: "Custom agents που αναλαμβάνουν επαναλαμβανόμενες εργασίες και συνδέονται με τα εργαλεία που ήδη χρησιμοποιείτε — support, lead qualification, εσωτερικές διαδικασίες.",
          included: [
            "Ανάλυση διαδικασιών και ορισμός use-case",
            "Custom ανάπτυξη agent, ενσωματωμένο στο CRM/εργαλεία σας",
            "Δοκιμές και σταδιακή εφαρμογή",
            "Προαιρετικό ετήσιο πακέτο για monitoring και ενημερώσεις",
          ],
          steps: [
            { title: "Ανάλυση", detail: "Audit + roadmap" },
            { title: "Ανάπτυξη", detail: "Σχεδιασμός + ενσωμάτωση" },
            { title: "Παράδοση", detail: "Εφαρμογή + υποστήριξη" },
          ],
        },
        {
          id: "ai-workflows",
          icon: "workflow",
          kicker: "AI workflows",
          heading: "Custom αυτοματισμοί, έτοιμοι να σας γλιτώσουν ώρες.",
          body: "Αυτοματισμοί και ενσωμάτωση AI στις καθημερινές σας διαδικασίες — ώστε η ομάδα σας να ξοδεύει λιγότερο χρόνο σε χειροκίνητες εργασίες και περισσότερο σε αυτό που μετράει.",
          included: [
            "Ανάλυση διαδικασιών και εντοπισμός ευκαιριών αυτοματοποίησης",
            "Custom σχεδιασμός workflow και ενσωμάτωση AI",
            "Ενσωμάτωση με τα εργαλεία που ήδη χρησιμοποιείτε (CRM, email, spreadsheets κλπ)",
            "Δοκιμές και σταδιακή εφαρμογή",
            "Προαιρετικό ετήσιο πακέτο για monitoring και ενημερώσεις",
          ],
          steps: [
            { title: "Ανάλυση", detail: "Audit + ευκαιρίες" },
            { title: "Ανάπτυξη", detail: "Σχεδιασμός + ενσωμάτωση" },
            { title: "Παράδοση", detail: "Εφαρμογή + υποστήριξη" },
          ],
        },
        {
          id: "websites-eshops",
          icon: "shopping-bag",
          kicker: "Websites & eshops",
          heading: "Custom ιστοσελίδες και eshops, έτοιμα να πουλήσουν.",
          body: "Ιστοσελίδες και online καταστήματα, γρήγορα, με SEO ενσωματωμένο από την πρώτη μέρα — έτοιμα να βγουν live και να αρχίσουν να πουλάνε αμέσως.",
          included: [
            "Ανάλυση απαιτήσεων και σχεδιασμός περιεχομένου",
            "Custom design και ανάπτυξη (όχι templates)",
            "Στήσιμο eshop — checkout, inventory, σελίδες προϊόντων (όπου χρειάζεται)",
            "Τεχνικό SEO και βελτιστοποίηση ταχύτητας",
            "Έλεγχος ποιότητας (QA) και launch",
            "Προαιρετική συνεχής συντήρηση και ενημέρωση περιεχομένου",
          ],
          steps: [
            { title: "Ανάλυση", detail: "Scope + περιεχόμενο" },
            { title: "Ανάπτυξη", detail: "Design + development" },
            { title: "Παράδοση", detail: "SEO + deploy" },
          ],
          proof: true,
        },
      ],
      chips: [
        { href: serviceChipHrefs.app, label: "Ανάπτυξη εφαρμογών" },
        { href: serviceChipHrefs.agents, label: "AI agents" },
        { href: serviceChipHrefs.workflows, label: "AI workflows" },
        { href: serviceChipHrefs.shop, label: "Websites & eshops" },
      ],
    },
  },
};
