export interface ProjectItem {
  id: string;
  category: "desktop" | "web" | "thesis" | "mobile";
  name: string;
  tagline: string;
  description: string;
  stackText: string;
  stackList: string[];
  role: string;
  status: string;
  whyBuilt: string;
  howItWorks: string;
  learnings: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "dabar",
    category: "desktop",
    name: "Dabaar",
    tagline: "Desktop application",
    description: "A desktop app built with Rust and React that turns long videos into short-form clips.",
    stackText: "Rust · React",
    stackList: ["Rust", "React", "Desktop"],
    role: "Builder",
    status: "Actively built",
    whyBuilt:
      "I wanted a dedicated desktop app to take long video recordings and turn them into short-form clips quickly, processing video locally on the machine.",
    howItWorks:
      "A native desktop application that takes long video inputs, processes key segments locally, and outputs formatted short clips ready to share.",
    learnings:
      "Building desktop software with Rust for native performance and pairing it with a clean React interface.",
    githubUrl: "https://github.com/preshdevops/dabar",
  },
  {
    id: "editorial-muse",
    category: "web",
    name: "editorial-muse",
    tagline: "Letter website",
    description: "A letter website.",
    stackText: "HTML · CSS",
    stackList: ["HTML", "CSS"],
    role: "Developer & Designer",
    status: "Shipped",
    whyBuilt:
      "Built as an editorial platform for reading and publishing letters with a calm, typography-first layout.",
    howItWorks:
      "Clean semantic HTML structure with careful typographic hierarchy and distraction-free presentation.",
    learnings:
      "Structuring responsive, accessible editorial layouts with pure web standards.",
    githubUrl: "https://github.com/preshdevops/editorial-muse",
    liveUrl: "https://editorial-muse.pxxl.click",
  },
  {
    id: "curious-bright",
    category: "web",
    name: "Curious Bright",
    tagline: "Collaborative project",
    description: "Frontend developer for Curious Bright, built in collaboration with a partner.",
    stackText: "Frontend",
    stackList: ["HTML", "CSS", "JavaScript"],
    role: "Frontend developer",
    status: "Completed",
    whyBuilt:
      "Built as a collaborative project, creating a responsive web frontend to present ideas and content clearly.",
    howItWorks:
      "Developed the responsive interface, page layouts, and component structure across devices.",
    learnings:
      "Working in close collaboration with another builder and translating shared concepts into clean frontend code.",
  },
  {
    id: "privora",
    category: "thesis",
    name: "Privora",
    tagline: "Final-year university project",
    description: "A privacy tool for keeping your personal files secure.",
    stackText: "React · Django · PostgreSQL",
    stackList: ["React", "Django", "PostgreSQL", "Web Crypto API", "AES-GCM"],
    role: "Developer",
    status: "Completed (Final-year thesis)",
    whyBuilt:
      "I built Privora for my final-year Computer Science project at Osun State University. I wanted to see if I could build a tool that gave everyday users real privacy without being confusing to use.",
    howItWorks:
      "Instead of sending your files to a server and hoping the provider keeps them safe, Privora encrypts files directly in your web browser before they are uploaded. Your master key stays on your device, meaning the server only stores encrypted data and never sees your actual files.",
    learnings:
      "Building this taught me how to work with the Web Crypto API, handle binary file streams in JavaScript, design clean REST APIs with Django, and create a security tool that feels friendly rather than intimidating.",
    githubUrl: "https://github.com/preshdevops/privora",
  },
  {
    id: "makarios",
    category: "mobile",
    name: "Makarios",
    tagline: "Mobile application",
    description: "A mobile app for daily affirmations and personal growth.",
    stackText: "Kotlin · Android",
    stackList: ["Kotlin", "Android", "Jetpack Compose", "Room DB", "Clean Architecture"],
    role: "Developer",
    status: "In active build",
    whyBuilt:
      "I wanted to build an Android app with a calm, peaceful experience where people could start their morning with positive affirmations, reflect, and build constructive daily habits.",
    howItWorks:
      "Makarios provides a simple daily feed of affirmations, bookmarking, and personal journaling. Everything is stored locally on the device for fast access and privacy.",
    learnings:
      "Working on Makarios has helped me dive deeper into modern Android development with Kotlin and Jetpack Compose, understanding mobile lifecycle states, and designing clean interfaces for handheld devices.",
    githubUrl: "https://github.com/preshdevops",
  },
];

