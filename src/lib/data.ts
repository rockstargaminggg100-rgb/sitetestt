export const WORKFLOWS = [
  {
    id: "reddit-viral",
    slug: "reddit-viral",
    title: "Reddit to Viral Shorts",
    tagline: "Turn popular Reddit stories into highly engaging vertical videos.",
    gradient: "from-orange-500 to-red-500",
    icon: "MessageSquare",
    steps: [
      "Find viral Reddit story",
      "Generate script using AI",
      "Convert to voice",
      "Add captions and clips"
    ],
    tools: ["ChatGPT", "ElevenLabs", "CapCut"]
  },
  {
    id: "ai-news",
    slug: "ai-news",
    title: "AI News Shorts",
    tagline: "Create quick, automated news updates on trending topics.",
    gradient: "from-cyan-400 to-blue-600",
    icon: "Globe",
    steps: [
      "Pick trending news topic",
      "Generate short script",
      "Add AI voiceover",
      "Add stock footage"
    ],
    tools: ["ChatGPT", "ElevenLabs", "Pictory"]
  },
  {
    id: "motivation-gen",
    slug: "motivation-gen",
    title: "Motivation Shorts Generator",
    tagline: "Produce inspiring, shareable quotes with cinematic backgrounds.",
    gradient: "from-primary to-accent",
    icon: "Zap",
    steps: [
      "Use quotes or prompts",
      "Generate script",
      "Add voice + subtitles",
      "Export vertical video"
    ],
    tools: ["ChatGPT", "ElevenLabs", "CapCut", "Canva"]
  }
];

export const TOOLS = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "Generate highly engaging scripts and hooks from basic prompts.",
    url: "https://chat.openai.com",
    icon: "MessageSquareText"
  },
  {
    id: "capcut",
    name: "CapCut",
    description: "The ultimate editor for dynamic captions and vertical layouts.",
    url: "https://www.capcut.com",
    icon: "Scissors"
  },
  {
    id: "canva",
    name: "Canva",
    description: "Create eye-catching thumbnails and branding assets quickly.",
    url: "https://www.canva.com",
    icon: "Palette"
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    description: "Ultra-realistic AI voice generation with incredible emotion.",
    url: "https://elevenlabs.io",
    icon: "Mic"
  },
  {
    id: "pictory",
    name: "Pictory",
    description: "Turn scripts into videos automatically using stock footage.",
    url: "https://pictory.ai",
    icon: "Video"
  }
];
