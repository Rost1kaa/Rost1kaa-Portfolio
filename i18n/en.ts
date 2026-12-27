/**
 * English dictionary. This file defines the shape of every translation.
 */
export type EducationStatus = "completed" | "current";

export type EducationItem = {
  status: EducationStatus;
  institution: string;
  title: string;
  note?: string;
  tech?: string[];
};

export const en = {
  meta: {
    title: "Rost1kaa — Developer & Digital Creator",
    description:
      "Portfolio of Rost1kaa, a developer and digital creator working with web development, artificial intelligence, SEO, website optimization and digital content creation.",
  },
  nav: {
    skip: "Skip to content",
    primary: "Primary",
    mobile: "Mobile",
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    language: "Language",
  },
  hero: {
    status: "Available for projects",
    role: "Developer & Digital Creator",
    titleTop: "Building digital experiences",
    titleAccent: "with purpose.",
    titleFull: "Building digital experiences with purpose.",
    description:
      "I'm a developer and digital creator. I use modern technologies and AI tools to turn ideas into practical digital solutions.",
    viewProjects: "View Projects",
    contactMe: "Contact Me",
    scroll: "Scroll",
    scrollLabel: "Scroll to selected work",
  },
  work: {
    index: "01",
    title: "Selected Work",
    description:
      "A selection of projects I've designed and developed, mostly for the Georgian market.",
    live: "Live Website",
    github: "GitHub",
    viewProject: "View project",
    opensNewTab: "opens in a new tab",
    techLabel: "Technologies:",
    highlightsLabel: "Highlights:",
    projects: {
      "bta-lab": {
        title: "BTA LAB",
        category: "Digital Agency / EdTech",
        description:
          "BTA LAB is a digital innovation laboratory of the Business and Technology Academy. It creates modern digital solutions — websites, online stores and digital experiences that help businesses grow.",
        purpose:
          "The BTA LAB website introduces the laboratory, its services and its team, showcases completed projects and gives businesses a simple way to get in touch. It presents BTA LAB as a place where digital solutions are built to help businesses grow.",
        contribution:
          "Frontend development: page structure, responsive layouts, reusable interface components and interactions across the site.",
        highlights: [
          "Modern websites",
          "Online stores",
          "Digital experiences for business growth",
        ],
        coverAlt:
          "BTA LAB homepage with a large Georgian headline and a black call-to-action button on a light background",
        galleryAlts: [
          "BTA LAB services section with three website packages and prices",
          "BTA LAB selected projects section with three project cards",
        ],
      },
      qey: {
        title: "Qey.ge",
        category: "E-commerce / Full-stack Web Application",
        description:
          "Qey.ge is a Georgian e-commerce platform for gifts, accessories, handmade souvenirs, paintings, and household products. The platform combines a modern shopping experience with backend functionality and integrated online payment capabilities.",
        purpose:
          "Qey.ge is a complete e-commerce application, not just a storefront. Shoppers can browse the product catalog, open product pages, add items to the cart and move to checkout, where online payment is integrated. Behind the interface, server-side functionality and backend architecture support the catalog, product management and the shopping flow.",
        contribution:
          "Full-stack development: the responsive storefront, product catalog and browsing, shopping cart, checkout flow with integrated online payments, and the backend architecture and server-side functionality that power the platform.",
        technical: [
          "Full-stack e-commerce application with a storefront and server-side functionality",
          "Backend architecture for the product catalog, product management and shopping cart",
          "Integrated online payment flow at checkout",
          "Responsive interface for product browsing, cart and checkout",
        ],
        highlights: [
          "Complete e-commerce functionality",
          "Online payment integration",
          "Backend architecture and server-side functionality",
          "Product catalog and management",
          "Shopping cart functionality",
          "Responsive user interface",
          "Product browsing and navigation",
        ],
        coverAlt:
          "Qey.ge homepage with the headline “Elegant gifts for a refined life”, a gold ring and category links",
        galleryAlts: [
          "Qey.ge collections section with category tiles for gifts, accessories and handmade items",
          "Qey.ge featured products row with rings, paintings and handmade vases with prices",
          "Qey.ge product page for a handmade ring with price, quantity selector and add-to-cart button",
          "Qey.ge shopping cart page with a product, quantity controls, total price and checkout button",
        ],
      },
      kotejebi: {
        title: "Kotejebi",
        category: "Marketplace / Accommodation",
        description:
          "A cottage rental marketplace in Georgia. Guests can discover accommodation listings by city, and property owners can publish and manage their own listings.",
        purpose:
          "Kotejebi is a cottage rental marketplace in Georgia. Guests can search accommodation listings by city, open the details of each property and register an account, while property owners can publish and manage their own listings. Owners can also upgrade listings with VIP packages paid online through Stripe.",
        contribution:
          "Frontend development: listing pages, city search, registration and the owner interface for publishing and managing listings. Listings are stored in Supabase, and VIP upgrades are paid online through Stripe.",
        highlights: [
          "Listing management",
          "Search by city",
          "User registration",
          "Marketplace functionality",
          "VIP upgrades with Stripe payments",
        ],
        coverAlt:
          "Kotejebi homepage with the headline “Find your cottage in Georgia” and a city search bar",
        galleryAlts: [
          "Kotejebi features section explaining secure payments, real user listings and priority placement",
        ],
      },
      "aurora-hotel": {
        title: "Hotel Aurora",
        category: "Hospitality / Hotel Website",
        description:
          "A modern hotel website with a premium visual design. It presents rooms and hotel services through a clean, responsive experience with an easy booking interface.",
        purpose:
          "Hotel Aurora is a hotel website built around a calm, premium presentation. It introduces the hotel, shows its rooms and services, and lets guests move through the booking interface to plan a stay.",
        contribution:
          "Frontend development: the homepage hero, room and service sections, the booking interface and responsive layouts with smooth visual transitions.",
        highlights: [
          "Room presentation",
          "Hotel services",
          "Booking interface",
          "Premium visual design",
          "Responsive experience",
        ],
        coverAlt:
          "Hotel Aurora homepage with a panoramic mountain view, the hotel name and booking buttons",
        galleryAlts: [
          "Hotel Aurora services section with six amenity cards including spa, pool and fitness",
          "Hotel Aurora location section with an aerial beach photo and a special offer banner",
        ],
      },
    },
  },
  project: {
    back: "Back to work",
    overview: "Purpose & functionality",
    technical: "Technical scope",
    features: "Main features",
    tech: "Technologies used",
    contribution: "My contribution",
    screenshots: "More screenshots",
    next: "Next project",
    opensNewTab: "opens in a new tab",
  },
  about: {
    index: "02",
    title: "A little about me.",
    body: "I'm a developer and digital creator focused on building complete digital solutions. My interests and capabilities include frontend and backend development, artificial intelligence, SEO, website optimization, and digital content creation.",
    facts: [
      { label: "Role", value: "Developer & Digital Creator" },
      { label: "Focus", value: "Frontend, backend, AI, SEO & content" },
    ],
    education: {
      label: "Education",
      completed: "Completed",
      current: "Currently studying",
      items: [
        {
          status: "completed",
          institution: "College",
          title: "Frontend Development",
          tech: [
            "HTML",
            "CSS",
            "Tailwind CSS",
            "SASS",
            "TypeScript",
            "React",
          ],
        },
        {
          status: "completed",
          institution: "College",
          title: "Artificial Intelligence Course",
          note: "Completed an Artificial Intelligence course.",
        },
        {
          status: "completed",
          institution: "College",
          title: "SEO & Website Optimization Course",
          note: "Completed a course covering SEO and website optimization.",
        },
        {
          status: "current",
          institution: "University",
          title: "Computer Science",
          note: "Currently studying Computer Science at university.",
        },
      ] as EducationItem[],
    },
  },
  stack: {
    index: "03",
    title: "Tech Stack",
    description:
      "The tools I use to build modern interfaces and backend functionality.",
    categories: [
      {
        title: "Frontend",
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
        ],
      },
      {
        title: "Backend",
        items: ["Node.js"],
      },
      {
        title: "Tools & Version Control",
        items: ["Git", "GitHub"],
      },
    ],
  },
  contact: {
    index: "04",
    titleTop: "Have a project in",
    titleAccent: "mind?",
    titleFull: "Have a project in mind?",
    description:
      "Let's discuss your ideas and turn them into meaningful digital experiences.",
    emailCta: "Email me",
    github: "GitHub",
    linkedin: "LinkedIn",
    opensNewTab: "opens in a new tab",
  },
  footer: {
    rights: "All rights reserved.",
    backToTop: "Back to top",
    github: "GitHub",
    opensNewTab: "opens in a new tab",
  },
  notFound: {
    title: "Page not found",
    description:
      "The page you are looking for does not exist or has been moved.",
    back: "Back to home",
  },
};

export type Dictionary = typeof en;
