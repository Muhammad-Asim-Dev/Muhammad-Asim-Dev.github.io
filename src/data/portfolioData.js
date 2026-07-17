export const profile = {
  name: "Muhammad Asim",

  initials: "MA",

  role: "Unity Game Developer",

  eyebrow:
    "Gameplay Programmer • Mobile Games • C#",

  tagline:
    "Building scalable gameplay systems and polished mobile experiences with Unity.",

  description:
    "I create reusable gameplay systems, mobile game features, backend integrations, and multiplayer prototypes with a focus on clean architecture and performance.",

  about:
    "I am a Unity Game Developer focused on building reliable gameplay systems and production-ready mobile features. My work includes gameplay programming, user interface systems, Firebase integration, Addressables, multiplayer networking, notifications, and mobile optimization. I enjoy solving technical problems and creating reusable systems that can be used across multiple projects.",

  github:
    "https://github.com/Muhammad-Asim-Dev",

  linkedin: "www.linkedin.com/in/muhammad-asim-017037195",

  email: "masimpersonal21@gmail.com",

  location: "Pakistan • Available Remotely",

  resumeUrl: "/resume.pdf",

  availableForWork: true,
};

export const navigation = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Projects",
    href: "#projects",
  },
  {
    label: "Experience",
    href: "#experience",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export const focusAreas = [
  {
    title: "Gameplay Systems",

    description:
      "Reusable systems for player movement, interaction, inventory, progression, rewards, quests, combat, and game flow.",

    icon: "gamepad",
  },

  {
    title: "Mobile Game Development",

    description:
      "Android-focused Unity development with responsive user interfaces, notifications, optimization, analytics, and mobile services.",

    icon: "mobile",
  },

  {
    title: "Backend Integration",

    description:
      "Firebase, cloud data, authentication, REST APIs, remote configuration, JSON data, and persistent player progress.",

    icon: "cloud",
  },

  {
    title: "Multiplayer Networking",

    description:
      "Multiplayer prototypes using Mirror networking, player synchronization, lobby systems, and networked gameplay states.",

    icon: "server",
  },
];

export const skillGroups = [
  {
    category: "Core Development",

    description:
      "Main tools used for gameplay programming and production.",

    skills: [
      {
        name: "Unity",
        icon: "unity",
      },
      {
        name: "C#",
        icon: "code",
      },
      {
        name: "Git",
        icon: "git",
      },
      {
        name: "GitHub",
        icon: "github",
      },
    ],
  },

  {
    category: "Unity Systems",

    description:
      "Unity technologies used for scalable game development.",

    skills: [
      {
        name: "Addressables",
        icon: "package",
      },
      {
        name: "URP",
        icon: "layers",
      },
      {
        name: "DOTween",
        icon: "animation",
      },
      {
        name: "Animator",
        icon: "activity",
      },
    ],
  },

  {
    category: "Backend and Services",

    description:
      "Services used for persistent data and mobile game features.",

    skills: [
      {
        name: "Firebase",
        icon: "firebase",
      },
      {
        name: "REST APIs",
        icon: "cloud",
      },
      {
        name: "JSON",
        icon: "database",
      },
      {
        name: "Notifications",
        icon: "bell",
      },
    ],
  },

  {
    category: "Platforms and Optimization",

    description:
      "Production tools used for mobile games and performance.",

    skills: [
      {
        name: "Android",
        icon: "android",
      },
      {
        name: "Mobile Optimization",
        icon: "cpu",
      },
      {
        name: "Mirror Networking",
        icon: "server",
      },
      {
        name: "Analytics",
        icon: "analytics",
      },
    ],
  },
];

export const projects = [
  {
    title: "Perfect Hotel",

    category: "Simulation",

    icon: "hotel",

    visualStyle:
      "from-cyan-500/35 via-blue-600/25 to-violet-600/35",

    summary:
      "A mobile hotel management game featuring player movement, customer service, upgrades, unlockable areas, and progression systems.",

    description:
      "Perfect Hotel is a Unity simulation project focused on hotel management and player progression. The player manages hotel services, serves customers, unlocks new areas, and improves the hotel through upgrades. Replace this description with your exact responsibilities and project results.",

    technologies: [
      "Unity",
      "C#",
      "Mobile",
      "Animation",
      "UI Systems",
    ],

    features: [
      "Player movement and interaction system",
      "Customer and service gameplay flow",
      "Hotel upgrade and progression systems",
      "Mobile user interface implementation",
      "Android performance optimization",
    ],

    github: "",

    live: "",

    video: "",
  },

  {
    title: "Plane Runner",

    category: "Arcade",

    icon: "plane",

    visualStyle:
      "from-sky-500/35 via-indigo-600/25 to-purple-600/35",

    summary:
      "An arcade aircraft runner where the player avoids obstacles, progresses through levels, and unlocks different aircraft.",

    description:
      "Plane Runner is a fast arcade game built around aircraft movement, obstacle avoidance, progression, and unlockable planes. The project includes responsive controls, level design, obstacles, game-over flow, and aircraft selection.",

    technologies: [
      "Unity",
      "C#",
      "WebGL",
      "Mobile",
      "Level Design",
    ],

    features: [
      "Responsive aircraft movement",
      "Dynamic obstacle system",
      "Level progression and difficulty scaling",
      "Aircraft selection and unlocking",
      "Game-over and restart flow",
    ],

    github: "",

    live: "",

    video: "",
  },

  {
    title: "Boomerang Smash",

    category: "WebGL",

    icon: "target",

    visualStyle:
      "from-violet-500/35 via-fuchsia-600/25 to-pink-600/35",

    summary:
      "A lightweight WebGL arcade game based on throwing a boomerang, hitting targets, and completing short gameplay challenges.",

    description:
      "Boomerang Smash is a browser-focused Unity game designed for quick arcade sessions. It includes throwing mechanics, target interactions, character states, level progression, and lightweight WebGL performance considerations.",

    technologies: [
      "Unity",
      "C#",
      "WebGL",
      "Physics",
      "UI",
    ],

    features: [
      "Boomerang throwing mechanics",
      "Target collision and hit feedback",
      "Level and challenge progression",
      "Character state management",
      "WebGL-focused optimization",
    ],

    github: "",

    live: "",

    video: "",
  },

  {
    title: "Multiplayer Prototype",

    category: "Multiplayer",

    icon: "multiplayer",

    visualStyle:
      "from-emerald-500/30 via-cyan-600/25 to-blue-600/35",

    summary:
      "A Unity multiplayer prototype demonstrating player synchronization, network state, lobby flow, and gameplay communication.",

    description:
      "This prototype explores multiplayer gameplay architecture using Unity and Mirror networking. It demonstrates synchronized player movement, room management, player spawning, network state, and connection handling.",

    technologies: [
      "Unity",
      "C#",
      "Mirror",
      "Networking",
      "Multiplayer",
    ],

    features: [
      "Networked player spawning",
      "Player movement synchronization",
      "Lobby and room flow",
      "Connection and disconnection handling",
      "Shared gameplay state",
    ],

    github: "",

    live: "",

    video: "",
  },

  {
    title: "Firebase Game Services",

    category: "Backend",

    icon: "cloud",

    visualStyle:
      "from-orange-500/30 via-red-600/20 to-violet-600/30",

    summary:
      "A reusable Unity integration for authentication, cloud data, remote configuration, notifications, and analytics.",

    description:
      "A reusable service architecture designed to connect Unity projects with backend systems. It handles player authentication, cloud data, notifications, remote values, JSON responses, and error handling.",

    technologies: [
      "Unity",
      "Firebase",
      "REST API",
      "JSON",
      "Notifications",
    ],

    features: [
      "Player authentication",
      "Cloud save integration",
      "Remote data configuration",
      "Push notification support",
      "Analytics event integration",
    ],

    github: "",

    live: "",

    video: "",
  },

  {
    title: "Reusable Gameplay Systems",

    category: "Gameplay",

    icon: "package",

    visualStyle:
      "from-slate-500/30 via-blue-700/25 to-cyan-600/30",

    summary:
      "A collection of reusable Unity systems for inventory, rewards, save data, notifications, interactions, and progression.",

    description:
      "A modular collection of gameplay systems created for reuse across multiple Unity projects. The architecture separates data, gameplay logic, and presentation to make features easier to maintain and extend.",

    technologies: [
      "Unity",
      "C#",
      "ScriptableObjects",
      "JSON",
      "DOTween",
    ],

    features: [
      "Reusable component architecture",
      "Data-driven configuration",
      "Save and load framework",
      "Reward and progression systems",
      "Reusable interface components",
    ],

    github: "",

    live: "",

    video: "",
  },
];

export const experience = [
  {
    period: "2023 — Present",

    role: "Unity Game Developer",

    company: "Game Development Projects",

    description:
      "Developing Unity games and reusable gameplay systems for mobile, WebGL, and desktop platforms. Working on gameplay programming, user interface implementation, backend integration, optimization, and project delivery.",

    highlights: [
      "Developed reusable gameplay and user interface systems",

      "Integrated Firebase and REST-based services",

      "Worked with Addressables and mobile optimization",

      "Created multiplayer prototypes using Mirror networking",
    ],
  },

  {
    period: "Add Your Dates",

    role: "Add Your Previous Position",

    company: "Company Name",

    description:
      "Replace this entry with your actual company, freelance, internship, or project experience. Mention what you worked on and the result you delivered.",

    highlights: [
      "Add one important achievement",

      "Add one Unity system you developed",

      "Add one performance or optimization result",

      "Add one teamwork or project delivery result",
    ],
  },
];