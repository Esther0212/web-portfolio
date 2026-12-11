export type ProjectDetail = {
  title: string;
  description: string;
};

export type Project = {
  id: string;
  category: "software" | "publication" | "production";
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  technologies?: string[];
  video?: string;
  poster?: string;
  previewVideo?: string;
  previewPoster?: string;
  problem?: string;
  features?: (string | ProjectDetail)[];
  contributions?: string | string[];
  learnings?: (string | ProjectDetail)[];
  author?: string;
  date?: string;
  links?: {
    demo?: string;
    demoLabel?: string;
    source?: {
      label: string;
      href: string;
    }[];
    downloads?: {
      label: string;
      href: string;
    }[];
    download?: string;
    post?: string;
  };
};

export const projects: Project[] = [
  {
    id: "scrapback",
    category: "software",
    title: "ScrapBack",
    description:
      "An incentive-based recycling application developed for Pagatpat Cagayan de Oro Farmer's Agriculture Cooperative (PACAFACO), connecting waste contributions with points, rewards, and collection services.",
    technologies: [
      "React Native",
      "Expo",
      "JavaScript",
      "Firebase",
      "Cloud Firestore",
      "Firebase Authentication",
      "Firebase Storage",
      "QR Code Integration",
      "Google Maps Integration",
    ],
    video: "/projects/videos/scrapback-cover.mp4",
    poster: "/projects/posters/scrapback-poster.png",
    previewVideo: "/projects/videos/scrapback-prev.mp4",
    previewPoster: "/projects/posters/scrapback-prev.png",
    problem:
      "Manual records and phone-based coordination made contributions, collections, and rewards difficult to track. ScrapBack brings these workflows into one connected system.",
    features: [
      {
        title: "QR-based transactions",
        description:
          "Generate QR codes for staff-assisted contribution recording and reward redemption.",
      },
      {
        title: "Points and rewards",
        description:
          "Track earned points, view conversion rates, reserve rewards, and submit redemption requests.",
      },
      {
        title: "Pickup requests",
        description:
          "Request waste collection, select a pickup location, and monitor request progress.",
      },
      {
        title: "Collection maps",
        description:
          "Locate collection points and view their collection schedules.",
      },
      {
        title: "Activity and guidance",
        description:
          "Review contribution and redemption histories, receive updates, and explore recycling guides.",
      },
      {
        title: "Administrative oversight",
        description:
          "Manage users, rewards, and requests through a dashboard with transaction monitoring and Excel exports.",
      },
    ],

    contributions:
      "As Lead Frontend Developer, UI/UX Designer & Assistant Project Lead, I handled most application coding and development setup. I created Figma designs, user flows, and visual assets, then built the mobile interfaces using React Native and Expo. I also tested features, resolved bugs, and supported our Project Manager with task coordination and progress tracking.",

    learnings: [
      {
        title: "Design to implementation",
        description:
          "Translated Figma layouts into consistent mobile screens and reusable interface elements.",
      },
      {
        title: "Firebase integration",
        description:
          "Connected authentication, application data, and file storage to mobile workflows.",
      },
      {
        title: "QR workflows",
        description:
          "Learned how QR payloads connect user actions with contribution and redemption processes.",
      },
      {
        title: "Location-based features",
        description:
          "Integrated maps and location selection into collection and pickup workflows.",
      },
      {
        title: "Testing and debugging",
        description:
          "Investigated application issues and tested how connected features behaved together.",
      },
      {
        title: "Shared project leadership",
        description:
          "Balanced development and design with team coordination, planning, and progress monitoring.",
      },
    ],
    links: {
      demo: "https://scrapback-admin.vercel.app/",
      demoLabel: "Admin website",
      source: [
        {
          label: "User source",
          href: "https://github.com/Esther0212/ScrapBack",
        },
        {
          label: "Staff source",
          href: "https://github.com/Chalusterio/ScrapBack_Staff",
        },
        {
          label: "Admin source",
          href: "https://github.com/missel012/scrapback-admin",
        },
      ],
      downloads: [
        {
          label: "User APK",
          href: "https://github.com/Esther0212/ScrapBack/releases/tag/v1.0",
        },
        {
          label: "Staff APK",
          href: "https://github.com/Chalusterio/ScrapBack_Staff/releases/tag/v1.0",
        },
      ],
    },
  },
  {
    id: "cocpo",
    category: "software",
    title: "COCPO",

    description:
      "A centralized reporting and performance monitoring system developed for the Cagayan de Oro City Police Office (COCPO). It brings monthly records, supporting documents, and performance summaries from police stations and headquarters units into connected dashboards for reporting and review.",

    problem:
      "Collecting monthly reports from different offices makes it difficult to keep records organized, track supporting documents, and consolidate performance information. The system brings these reporting workflows together so headquarters can review office submissions and monitor results through a shared interface.",

    features: [
      {
        title: "Role-aware dashboards",
        description:
          "Provide administrative, station, unit, and monitoring views with interface actions tailored to the user's assigned role.",
      },
      {
        title: "Monthly reporting tables",
        description:
          "Organize performance indicators and monthly figures in spreadsheet-style tables with year-based reporting.",
      },
      {
        title: "Google Drive documents",
        description:
          "Upload and organize supporting files in Drive folders linked to reporting periods, offices, and indicators.",
      },
      {
        title: "Consolidated summaries",
        description:
          "Bring station and headquarters-unit figures into operational summaries and performance breakdowns.",
      },
      {
        title: "Report exports",
        description:
          "Export reporting tables and summaries to Excel and download selected supporting documents as ZIP archives.",
      },
      {
        title: "Reporting configuration",
        description:
          "Allow administrators to manage reporting tabs and indicator templates while providing view-only monitoring access.",
      },
    ],

    contributions:
      "As Frontend Developer, UI/UX Designer & QA Contributor, I worked on programming the reporting interface and designing layouts for dashboards, tables, and supporting workflows. I implemented frontend interactions, connected interface components to Firebase and Google Drive integrations, and refined how reporting information was presented. I also tested user flows, investigated bugs, and improved usability across data entry, document handling, and report review.",

    learnings: [
      {
        title: "Data-heavy interface design",
        description:
          "Learned to organize complex reporting information into readable dashboards, tables, and focused workflows.",
      },
      {
        title: "Role-aware interactions",
        description:
          "Practiced adapting navigation, editing controls, and monitoring views to different user responsibilities.",
      },
      {
        title: "Connected reporting data",
        description:
          "Strengthened my understanding of organizing reporting periods, office records, and live Firestore updates.",
      },
      {
        title: "Google Drive integration",
        description:
          "Developed experience connecting document uploads, folder organization, and downloads to reporting interfaces.",
      },
      {
        title: "Aggregation and exports",
        description:
          "Learned how detailed reporting records can be consolidated into summaries and prepared for spreadsheet exports.",
      },
      {
        title: "Workflow testing",
        description:
          "Improved my approach to testing data entry, role-specific behavior, document handling, and reporting edge cases.",
      },
    ],

    technologies: [
      "React.js",
      "JavaScript",
      "Vite",
      "React Router",
      "Firebase Authentication",
      "Cloud Firestore",
      "Google Drive API",
      "TanStack Table",
      "SheetJS",
      "JSZip",
      "Vercel",
    ],

    video: "/projects/videos/cocpo-cover.mp4",
    poster: "/projects/posters/cocpo-poster.png",
    previewVideo: "/projects/videos/cocpo-prev.mp4",
    previewPoster: "/projects/posters/cocpo-prev.png",

    links: {
      source: [
        {
          label: "Web application",
          href: "https://github.com/Esther0212/cocpo",
        },
      ],
    },
  },
  {
    id: "adoptable",
    category: "software",
    title: "Adoptable",

    description:
      "A mobile pet adoption management application that connects potential adopters with people listing pets for adoption. Adoptable brings pet discovery, adoption requests, applicant screening, and adoption progress into one platform, supported by community posts and in-app notifications.",

    problem:
      "Finding suitable pets and managing adoption inquiries can involve scattered listings and disconnected conversations. Adoptable organizes pet information, applicant details, and adoption statuses in one place, helping adopters explore their options while giving pet listers a clearer way to manage requests.",

    features: [
      {
        title: "Pet discovery and favorites",
        description:
          "Browse pet profiles, filter listings by pet attributes, and save favorite pets for later.",
      },
      {
        title: "Pet listing management",
        description:
          "Create and update adoption listings with photos, pet details, and adoption fees.",
      },
      {
        title: "Applications and screening",
        description:
          "Submit adoption requests and review applicant information before accepting or rejecting an application.",
      },
      {
        title: "Adoption progress",
        description:
          "View finalized adoption records and follow recorded handover or delivery statuses.",
      },
      {
        title: "Community posts",
        description:
          "Create, view, and manage community posts alongside the pet adoption experience.",
      },
      {
        title: "Accounts and notifications",
        description:
          "Access personal profiles through account authentication and receive in-app updates about adoption requests.",
      },
    ],

    contributions:
      "As Frontend Developer, UI/UX Designer & QA Contributor, I contributed to application programming and translated interface designs into functional screens using React Native and Expo. I worked on layouts, user flows, and visual assets to create a consistent mobile experience. I also connected frontend interactions with Firebase-backed workflows, tested application behavior, identified bugs, and refined interfaces based on issues encountered during development.",

    learnings: [
      {
        title: "Mobile interface development",
        description:
          "Strengthened my ability to turn interface designs into functional mobile screens with consistent navigation and layouts.",
      },
      {
        title: "Shared application state",
        description:
          "Developed a better understanding of keeping pet listings, favorites, and account information consistent across screens.",
      },
      {
        title: "Firebase workflows",
        description:
          "Practiced connecting authentication, database records, and uploaded images to user-facing application features.",
      },
      {
        title: "Adoption process design",
        description:
          "Learned to represent requests, screening decisions, and adoption progress through clear interface states.",
      },
      {
        title: "Form and image handling",
        description:
          "Improved my approach to collecting user input, validating forms, and handling image selection and uploads.",
      },
      {
        title: "Testing and refinement",
        description:
          "Built experience tracing issues across screens, testing different user actions, and improving interface feedback.",
      },
    ],

    technologies: [
      "React Native",
      "Expo",
      "JavaScript",
      "Expo Router",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Storage",
      "Expo Image Picker",
      "Expo Location",
      "React Native Maps",
    ],

    video: "/projects/videos/adoptable-cover.mp4",
    poster: "/projects/posters/adoptable-poster.png",
    previewVideo: "/projects/videos/adoptable-prev.mp4",
    previewPoster: "/projects/posters/adoptable-prev.png",

    links: {
      downloads: [
        {
          label: "Android app release",
          href: "https://github.com/Esther0212/AdoptableApp/releases/tag/v1.0",
        },
      ],
      source: [
        {
          label: "Mobile application",
          href: "https://github.com/Esther0212/AdoptableApp",
        },
      ],
    },
  },
  {
    id: "pub1",
    category: "publication",
    title: "Publication 01",
    description: "",
    date: "2026-12-04",
    poster: "/projects/posters/pub1-poster.png",
  },
  {
    id: "pub2",
    category: "publication",
    title: "Publication 02",
    description: "",
    date: "2026-10-02",
    poster: "/projects/posters/pub2-poster.png",
  },
  {
    id: "pub3",
    category: "publication",
    title: "Publication 03",
    description: "",
    date: "2026-08-13",
    poster: "/projects/posters/pub3-poster.png",
  },
  {
    id: "pub4",
    category: "publication",
    title: "Publication 04",
    description: "",
    date: "2026-05-07",
    poster: "/projects/posters/pub4-poster.png",
  },
  {
    id: "pub5",
    category: "publication",
    title: "Publication 05",
    description: "",
    date: "2026-03-11",
    poster: "/projects/posters/pub5-poster.png",
  },
  {
    id: "pub6",
    category: "publication",
    title: "Publication 06",
    description: "",
    date: "2026-01-16",
    poster: "/projects/posters/pub6-poster.png",
  },
  {
    id: "pub7",
    category: "publication",
    title: "Publication 07",
    description: "",
    date: "2025-11-12",
    poster: "/projects/posters/pub7-poster.png",
  },
  {
    id: "pub8",
    category: "publication",
    title: "Publication 08",
    description: "",
    date: "2025-10-31",
    poster: "/projects/posters/pub8-poster.png",
  },
  {
    id: "prod1",
    category: "production",
    title: "Production 01",
    description: "",
    date: "2026-03-02",
    poster: "/projects/posters/prod1-poster.png",
  },
  {
    id: "prod2",
    category: "production",
    title: "Production 02",
    description: "",
    date: "2026-03-11",
    poster: "/projects/posters/prod2-poster.png",
  },
  {
    id: "prod3",
    category: "production",
    title: "Production 03",
    description: "",
    date: "2026-03-11",
    poster: "/projects/posters/prod3-poster.png",
  },
  {
    id: "prod4",
    category: "production",
    title: "Production 04",
    description: "",
    date: "2026-03-11",
    poster: "/projects/posters/prod4-poster.png",
  },
  {
    id: "prod5",
    category: "production",
    title: "Production 05",
    description: "",
    date: "2026-03-12",
    poster: "/projects/posters/prod5-poster.png",
  },
  {
    id: "prod6",
    category: "production",
    title: "Production 06",
    description: "",
    date: "2026-03-19",
    poster: "/projects/posters/prod6-poster.png",
  },
];

export const projectCategories = [
  {
    id: "software",
    title: "Software projects",
    description:
      "A selection of software projects developed through coursework, capstone research, and internship experience, showcasing my work in application development, UI/UX design, and testing.",
  },
  {
    id: "publication",
    title: "Publication materials",
    description:
      "A selection of visual layouts I created as a volunteer for our church’s social media, featuring captions provided by the content team.",
  },
  {
    id: "production",
    title: "Production materials",
    description:
      "A selection of plaque designs and production layouts created during my internship at COCPO Headquarters, with citation text provided by my supervisor.",
  },
] satisfies {
  id: Project["category"];
  title: string;
  description: string;
}[];
