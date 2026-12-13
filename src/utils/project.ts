export interface Project {
  href?: string;
  imageSrc: string;
  title: string;
  description: string;
  featured?: boolean;
  status?: "Archived" | "Unmaintained";
}

export const projects: Project[] = [
  {
    href: "https://www.hiokipi.com/?utm_source=portfolio",
    imageSrc: "/okipi.webp",
    title: "Okipi",
    description:
      "A little desktop pet inspired by reversible octopus plushies. It follows your cursor, reacts when you type, and gets grumpy if you poke it too much.",
    featured: true,
  },
  {
    href: "https://www.capyfind.com/?utm_source=portfolio",
    imageSrc: "/capyfind.webp",
    title: "Capyfind",
    description:
      "A circle-to-search tool for desktop. Draw around anything on your screen to ask AI about it, copy text, or translate it where you’re working.",
    featured: true,
  },
  {
    href: "https://monochromate.lirena.in?utm_source=portfolio",
    imageSrc: "/monochromate.webp",
    title: "Monochromate",
    description:
      "A web browser extension that converts websites to grayscale, reducing visual clutter and distractions. It's perfect for users who prefer a minimalist browsing experience.",
    featured: true,
  },
  {
    href: "https://blobz.lirena.in/?utm_source=portfolio",
    imageSrc: "/blobz.webp",
    title: "Blobz",
    description:
      "An open-source SVG avatar generator for React and shadcn apps. It makes a consistent avatar from each user ID, with colors you can match to your app.",
    featured: true,
  },
  {
    href: "https://leetjump.lirena.in?utm_source=portfolio",
    imageSrc: "/leetjump.png",
    title: "LeetJump",
    description:
      "A powerful browser extension for instant LeetCode problem navigation. Search 3000+ problems with Alt+L keyboard shortcut, featuring slash commands, problem history, dark mode, and offline-ready caching for seamless coding practice.",
  },
  {
    href: "https://compadcn.lirena.in?utm_source=portfolio",
    imageSrc: "/compadcn.png",
    title: "Compadcn",
    description:
      "A cli wrapper for shadcn-cli that let you speedrun throught shadcn/ui setup. Introducing commands such as lint, remove and presets to enhance the workflows of shadcn/ui users.",
  },
  {
    href: "https://odash.lirena.in?utm_source=portfolio",
    imageSrc: "/odash_banner.jpg",
    title: "Odash",
    status: "Unmaintained",
    description:
      "A highly customizable new tab page designed to maximize personalization. Arrange widgets, links, and tools freely to create the perfect browser dashboard for your workflow and preferences.",
  },
  {
    href: "https://animood.lirena.in?utm_source=portfolio",
    imageSrc: "/animood_banner.jpg",
    title: "Animood",
    status: "Archived",
    description:
      "Animood is an AI-powered anime recommendation platform that suggests anime based on your mood. Featuring genre-specific recommendations, history tracking, and personalized anime lists, it's perfect for anime enthusiasts.",
  },

  {
    href: "https://top.gg/bot/855532494035484743?utm_source=portfolio",
    imageSrc: "/clover.jpg",
    title: "Clover Bot",
    status: "Archived",
    description:
      "Clover is a feature-packed Discord bot built using Python, Discord.py, and databases. It includes a leveling system, currency features, and multiple API integrations for enhanced server functionality.",
  },
  {
    href: "https://story.lirena.in?utm_source=portfolio",
    imageSrc: "/story.jpg",
    title: "Story",
    description:
      "A storytelling website created with Contentlayer and Tailwind CSS. It showcases a collection of original stories written as a hobby, while exploring the capabilities of modern web development tools.",
  },
  {
    href: "https://aishiteru.lirena.in?utm_source=portfolio",
    imageSrc: "/aishiteru.jpg",
    title: "Aishiteru",
    status: "Archived",
    description:
      "Aishiteru is a Next.js project built with the T3 stack, offering an endless scroll of waifu images. It's a refined version of an earlier project and combines TypeScript with innovative features inspired by TikTok for anime lovers.",
  },
  {
    imageSrc: "/tepi.jpg",
    title: "Tepi",
    status: "Archived",
    description:
      "A private FastAPI service that powered image generation for projects including Aniray and Story.",
  },
  {
    imageSrc: "/siesta.jpg",
    title: "Siesta",
    status: "Archived",
    description:
      "Siesta is a private music-focused Discord bot built using the same framework as Clover. It specializes in high-quality music playback and features tailored for specific servers.",
  },

  {
    href: "https://github.com/lirena00/Newsense",
    imageSrc: "/newsense.jpg",
    title: "Newsense",
    status: "Archived",
    description:
      "A Next.js news aggregator that used AI to summarize articles into a handful of bullet points.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
