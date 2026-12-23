// Central data file — update any text, dates, hobbies, or contact links here!

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  greeting: 'HELLO, INTERNET!',
  heading: "Hey, I'm Khushbu",
  emoji: '👋',
  supportingText:
    'An Odoo & Python Developer who loves building useful things, exploring AI and turning ideas into reality.',
  tagline: 'Part developer, part problem solver, always curious.',
  primaryCta: { label: 'Explore My Work', href: '#projects' },
  secondaryCta: { label: 'Say Hello', href: '#contact' },
  polaroidCaption: 'building with python & coffee ☕',
  profileImage: 'public/images/hero.jpeg', // Paste photo in public/images/ and set e.g. '/images/profile.jpg'
  stickers: [
    { text: 'Odoo 16–19', bg: 'bg-lavender', rotate: '-6deg' },
    { text: 'Python & AI', bg: 'bg-yellow', rotate: '5deg' },
    { text: '2+ yrs exp', bg: 'bg-mint', rotate: '-4deg' },
  ],
};

export const aboutData = {
  eyebrow: 'get to know me',
  heading: 'A little about me...',
  paragraphs: [
    "I'm a developer with around 2 years of hands-on experience turning messy real-world workflows into calm, reliable software. My happy place sits right at the intersection of Odoo, Python backend engineering, and modern AI applications.",
    "Whether it's crafting custom modules across Odoo 16, 17, 18, and 19 (both Enterprise & Community) or wiring up PostgreSQL queries and REST APIs, I enjoy understanding how a business actually works before writing a single line of code.",
    "Lately, I've been having a lot of fun bringing AI/LLM integrations, RAG pipelines, and conversational chatbots into everyday tools—making software feel a little smarter and a lot more helpful.",
  ],
  highlights: [
    { label: 'Odoo 16, 17, 18 & 19', note: 'Enterprise & Community', color: 'bg-lavender' },
    { label: 'Python & PostgreSQL', note: 'Custom modules & backend', color: 'bg-yellow' },
    { label: 'REST API Integrations', note: 'Bridging external systems', color: 'bg-mint' },
    { label: 'AI / LLM & RAG', note: 'Chatbots & smart agents', color: 'bg-pink' },
  ],
  polaroid: {
    image: '', // Paste photo in public/images/ and set e.g. '/images/about.jpg'
    caption: 'curious mind, clean code ✨',
    note: 'Always sketching workflows before coding',
  },
};

export const interestsData = {
  eyebrow: 'what excites me',
  heading: 'Things I Love Building',
  subtitle: 'The kind of problems that make me lose track of time (in a good way).',
  items: [
    {
      id: 'erp',
      title: 'ERP & Business Automation',
      description:
        'Turning repetitive manual spreadsheets and approvals into smooth, automated Odoo workflows.',
      icon: 'Workflow',
      bg: 'bg-lavender',
      sticker: 'Odoo magic',
    },
    {
      id: 'ai-apps',
      title: 'AI-Powered Applications',
      description:
        'Connecting LLMs, embeddings, and RAG pipelines to real business data so tools actually think with you.',
      icon: 'Sparkles',
      bg: 'bg-yellow',
      sticker: 'LLM + RAG',
    },
    {
      id: 'python-backend',
      title: 'Python Backend Development',
      description:
        'Writing clean, maintainable Python services, cron jobs, and data models backed by PostgreSQL.',
      icon: 'Terminal',
      bg: 'bg-mint',
      sticker: 'clean & fast',
    },
    {
      id: 'api-integrations',
      title: 'API Integrations',
      description:
        'Making different platforms talk nicely to each other with resilient REST APIs and sync pipelines.',
      icon: 'PlugZap',
      bg: 'bg-pink',
      sticker: 'connected',
    },
    {
      id: 'chatbots',
      title: 'Smart Chatbots & Agents',
      description:
        'Designing context-aware WhatsApp and web assistants that answer questions and trigger real actions.',
      icon: 'Bot',
      bg: 'bg-lavender',
      sticker: '24/7 helper',
    },
    {
      id: 'problem-solving',
      title: 'Creative Problem Solving',
      description:
        'Debugging tricky edge cases, simplifying complex requirements, and finding the most human-friendly fix.',
      icon: 'Lightbulb',
      bg: 'bg-yellow',
      sticker: 'aha moments',
    },
  ],
};

export const toolkitData = {
  eyebrow: 'my toolbox',
  heading: 'My Developer Toolkit',
  subtitle: 'Technologies, frameworks, and tools I reach for when bringing ideas to life.',
  categories: [
    {
      title: 'Backend',
      color: 'bg-lavender',
      icon: 'Server',
      skills: ['Python', 'Odoo', 'Django', 'FastAPI'],
    },
    {
      title: 'Frontend',
      color: 'bg-pink',
      icon: 'Palette',
      skills: ['JavaScript', 'XML', 'HTML', 'CSS', 'Bootstrap', 'Tailwind CSS'],
    },
    {
      title: 'Database',
      color: 'bg-mint',
      icon: 'Database',
      skills: ['PostgreSQL', 'SQL'],
    },
    {
      title: 'AI & LLM',
      color: 'bg-yellow',
      icon: 'BrainCircuit',
      skills: ['Gemini', 'OpenAI', 'Groq', 'Anthropic', 'Ollama', 'RAG', 'Embeddings'],
    },
    {
      title: 'Integrations',
      color: 'bg-lavender',
      icon: 'Share2',
      skills: ['REST APIs', 'WhatsApp API', 'Third-party Integrations'],
    },
    {
      title: 'Tools',
      color: 'bg-mint',
      icon: 'Wrench',
      skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman'],
    },
  ],
};

export const philosophyData = {
  eyebrow: 'how i work',
  heading: 'My little development philosophy',
  subtitle: 'Simple, intentional steps that keep every project grounded and human.',
  steps: [
    {
      number: '01',
      title: 'Understand',
      description:
        "I first understand the business problem and the user's actual requirements.",
      bg: 'bg-lavender',
      doodleNote: 'ask the right questions',
    },
    {
      number: '02',
      title: 'Build',
      description:
        'I create clean, reusable and scalable solutions using the right technologies.',
      bg: 'bg-yellow',
      doodleNote: 'craft with care',
    },
    {
      number: '03',
      title: 'Improve',
      description:
        'I test, debug and continuously improve the solution based on real-world usage.',
      bg: 'bg-mint',
      doodleNote: 'iterate & refine',
    },
  ],
};

export const projectsData = {
  eyebrow: 'selected work',
  heading: 'Featured Projects',
  subtitle:
    'A closer look at real systems, integrations, and AI-powered tools I have designed and built.',
  projects: [
    {
      id: 'hrms-portal',
      title: 'HRMS & Employee Self-Service Portal',
      category: 'Odoo ERP & Portal',
      accentColor: 'bg-lavender',
      illustrationType: 'hrms',
      description:
        'Developed a comprehensive Odoo HRMS portal covering attendance, leave, expenses, payroll, employee assets, tasks, timesheets, resignation and helpdesk.',
      features: [
        'Biometric attendance integration.',
        'GPS-based attendance and geofencing.',
        'Leave and expense approval workflows.',
        'Employee self-service portal.',
        'Payroll and statutory reports.',
        'Asset assignment and tracking.',
      ],
      technologies: ['Odoo 19', 'Python', 'XML', 'JavaScript', 'PostgreSQL'],
      roleNote: 'End-to-end custom module & portal architecture',
    },
    {
      id: 'whatsapp-ai-bot',
      title: 'WhatsApp AI Chatbot & Agent',
      category: 'AI Agents & Messaging',
      accentColor: 'bg-mint',
      illustrationType: 'whatsapp',
      description:
        'Built an AI-powered WhatsApp chatbot integrated with Odoo to process incoming messages, provide conversation context to AI agents and send intelligent responses.',
      features: [
        'WhatsApp inbound and outbound messaging.',
        'AI agent integration.',
        'Conversation context management.',
        'RAG-based knowledge retrieval.',
        'Odoo integration.',
      ],
      technologies: ['Python', 'Odoo', 'REST API', 'AI/LLM', 'RAG'],
      roleNote: 'Conversational AI pipeline & Odoo webhook orchestration',
    },
    {
      id: 'custom-ai-provider',
      title: 'Custom AI/LLM Provider',
      category: 'AI Infrastructure & Odoo',
      accentColor: 'bg-yellow',
      illustrationType: 'llm',
      description:
        'Developed a custom Odoo module to integrate multiple AI providers through a common interface.',
      features: [
        'Gemini, OpenAI, Groq and Anthropic.',
        'Ollama local model support.',
        'Provider and model configuration.',
        'API key management.',
        'Error handling and rate-limit handling.',
      ],
      technologies: ['Python', 'Odoo', 'REST APIs', 'LLMs'],
      roleNote: 'Unified multi-provider abstraction inside Odoo',
    },
    {
      id: 'biomatrix-attendance',
      title: 'Biomatrix Attendance Integration',
      category: 'Hardware & ERP Sync',
      accentColor: 'bg-pink',
      illustrationType: 'biomatrix',
      description:
        'Developed an integration between biometric devices and Odoo Attendance to synchronize employee punch records.',
      features: [
        'Automatic attendance synchronization.',
        'Employee-device mapping.',
        'Check-in/check-out processing.',
        'Duplicate attendance prevention.',
        'Cron-based synchronization and logs.',
      ],
      technologies: ['Python', 'Odoo 19', 'PostgreSQL', 'Biomatrix API'],
      roleNote: 'Reliable scheduled sync with idempotency & audit logs',
    },
    {
      id: 'third-party-api',
      title: 'Third-Party API Integration',
      category: 'Backend & Integrations',
      accentColor: 'bg-lavender',
      illustrationType: 'api',
      description:
        'Integrated external business applications with Odoo using REST APIs, authentication, data synchronization and error handling.',
      features: [
        'Secure token & API authentication flows.',
        'Bi-directional data synchronization.',
        'Structured payload validation & mapping.',
        'Retry queues and detailed error logging.',
        'Seamless alignment with Odoo business models.',
      ],
      technologies: ['Python', 'Odoo', 'REST APIs', 'PostgreSQL'],
      roleNote: 'Resilient middleware connecting external apps to Odoo',
    },
  ],
};

// Easily editable timeline: update dates, titles, or descriptions anytime!
export const journeyData = {
  eyebrow: 'the story so far',
  heading: 'A little journey so far...',
  subtitle: 'Every step taught me something new about code, systems, and people.',
  milestones: [
    {
      period: 'Chapter 01 · The Spark',
      title: 'Started exploring Python and programming.',
      description:
        'Fell in love with how readable Python felt and how quickly small scripts could solve everyday problems.',
      color: 'bg-yellow',
    },
    {
      period: 'Chapter 02 · Deep Dive',
      title: 'Learned Odoo development and ERP architecture.',
      description:
        'Discovered the world of ORM models, XML views, business logic, and PostgreSQL under the hood of Odoo.',
      color: 'bg-lavender',
    },
    {
      period: 'Chapter 03 · Building Real Systems',
      title: 'Worked on custom Odoo modules and business workflows.',
      description:
        'Built end-to-end features across HRMS, attendance, approvals, and custom portals for real teams.',
      color: 'bg-mint',
    },
    {
      period: 'Chapter 04 · Connecting Worlds',
      title: 'Explored REST API integrations.',
      description:
        'Wired Odoo to biometric hardware, messaging platforms, and external third-party applications.',
      color: 'bg-pink',
    },
    {
      period: 'Chapter 05 · Enter AI',
      title: 'Started building AI/LLM-powered applications.',
      description:
        'Combined Python and Odoo with Gemini, OpenAI, Groq, Anthropic, Ollama, and RAG-based chatbots.',
      color: 'bg-yellow',
    },
    {
      period: 'Chapter 06 · Next Up',
      title: 'Currently exploring more advanced AI and automation solutions.',
      description:
        'Experimenting with smarter autonomous agents, cleaner developer tools, and thoughtful user experiences.',
      color: 'bg-lavender',
    },
  ],
};

// Easily editable hobbies & personal photos section!
export const beyondCodingData = {
  eyebrow: 'life offline',
  heading: "When I'm not coding...",
  subtitle:
    'A little corner for the things that keep me inspired, grounded, and smiling away from the keyboard.',
  cards: [
    {
      id: 'coffee',
      title: 'Chai, Coffee & Cozy Cafes',
      description: 'Finding quiet corners with a warm cup to sketch out new ideas or just unwind.',
      sticker: 'fuel ☕',
      bg: 'bg-yellow',
      rotate: '-2deg',
      image: 'public/images/coffee2.jpeg', // e.g. '/images/hobby-coffee.jpg'
      placeholderLabel: 'Add your favorite cafe photo here',
    },
    {
      id: 'nature',
      title: 'Nature & Quiet Greens',
      description: 'Soaking in fresh air, morning skies, greenery, and peaceful moments outdoors.',
      sticker: 'nature lover 🌿',
      bg: 'bg-lavender',
      rotate: '2deg',
      image: 'public/images/2.jpeg', // e.g. '/images/hobby-nature.jpg'
      placeholderLabel: 'Add a favorite nature photo here',
    },
    {
      id: 'doodling',
      title: 'Design, Aesthetics & Little Details',
      description: 'Collecting cute stationery, color palettes, and playful UI inspiration from around the web.',
      sticker: 'creative 🎨',
      bg: 'bg-pink',
      rotate: '-1.5deg',
      image: 'public/images/1.jpeg', // e.g. '/images/hobby-design.jpg'
      placeholderLabel: 'Add a creative hobby photo here',
    },
    {
      id: 'exploring',
      title: 'Walks, Music & Good Playlists',
      description: 'Stepping away from the screen for an evening walk whenever a stubborn bug needs fresh air.',
      sticker: 'recharge 🎧',
      bg: 'bg-mint',
      rotate: '2.5deg',
      image: 'public/images/3.jpeg', // e.g. '/images/hobby-walks.jpg'
      placeholderLabel: 'Add a weekend / travel photo here',
    },
  ],
};

// Configure your actual email, LinkedIn, GitHub, and resume URL here!
export const contactData = {
  eyebrow: 'say hello',
  heading: "Have an idea? Let's build something cool!",
  supportingText:
    'Always open to interesting projects, creative collaborations and opportunities to learn something new.',
  links: [
    {
      id: 'email',
      label: 'Email Me',
      value: 'khushbuvag@gmail.com',
      href: 'mailto:khushbuvag@gmail.com', // Replace with your real email
      color: 'bg-yellow',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: 'https://www.linkedin.com/in/khushbu-vaghela410/', // Paste your LinkedIn URL (e.g. 'https://www.linkedin.com/in/your-handle')
      color: 'bg-lavender',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'Explore Code & Repos',
      href: 'https://github.com/khushbu410', // Paste your GitHub URL (e.g. 'https://github.com/your-handle')
      color: 'bg-mint',
    },
  ],
};

export const footerData = {
  text: 'Made with curiosity, creativity & a little bit of Python 💜',
};
