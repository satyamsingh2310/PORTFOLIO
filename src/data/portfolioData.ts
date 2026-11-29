export interface Project {
  id: string;
  title: string;
  category: string;
  status: string;
  badge?: string;
  description: string;
  highlights: string[];
  githubUrl?: string;
  details: {
    overview: string;
    objectives: string[];
    technicalFocus: string[];
    roleAndScope: string;
  };
}

export interface SkillItem {
  name: string;
  status: 'Learning' | 'Exploring' | 'Foundational';
  category: 'languages' | 'fundamentals' | 'ai' | 'tools';
  description: string;
  iconName: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Satyam Singh",
    monogram: "SS",
    title: "Computer Science & AI Student",
    fullTitle: "Computer Science & AI Student | Aspiring Software Engineer",
    supportingLine: "Aspiring Software Engineer | Technology Enthusiast | Creative Problem Solver",
    tagline: "Curious Mind. Creative Thinking. Building the Future with Technology.",
    status: "Currently Learning & Building",
    college: "Newton School of Technology",
    degree: "B.Tech in Computer Science & Artificial Intelligence",
    githubUrl: "https://github.com/satyamsingh2310",
    email: "satyam23102007@gmail.com",
    // Editable LinkedIn placeholder
    linkedInUrl: "https://www.linkedin.com/in/satyam-singh-placeholder",
    heroIntro: "I'm a Computer Science and AI student passionate about programming, emerging technologies, and solving real-world problems. I'm currently strengthening my programming fundamentals, exploring artificial intelligence, and building projects while continuously learning.",
    interests: ["Artificial Intelligence", "Software Development", "Emerging Technologies", "Chess", "Problem Solving", "Fitness"],
  },

  about: {
    heading: "More Than Just Code.",
    introP1: "I'm Satyam Singh, a Computer Science and Artificial Intelligence student at Newton School of Technology. I'm at the beginning of my development journey, exploring programming, AI, and software engineering.",
    introP2: "I enjoy understanding how things work, solving problems, and turning ideas into practical projects. Chess has helped me develop strategic thinking and patience, while my interest in fitness has taught me consistency and discipline.",
    introP3: "My current focus is improving my programming fundamentals, exploring open-source development, and building meaningful technology projects.",
    motto: "Always learning. Always building. Always improving.",
    bentoCards: [
      {
        id: "01",
        title: "THE LEARNER",
        role: "Knowledge & Growth",
        summary: "Exploring Computer Science and AI.",
        points: [
          "Exploring Computer Science and AI foundations.",
          "Improving programming fundamentals daily.",
          "Learning new technologies and architectural patterns."
        ],
        accent: "#8B9CF5",
      },
      {
        id: "02",
        title: "THE PROBLEM SOLVER",
        role: "Logic & Strategy",
        summary: "Interested in logical thinking & chess.",
        points: [
          "Passionate chess player — honing patience and deep foresight.",
          "Interested in structured computational problem-solving.",
          "Enjoys untangling complex programming bugs step-by-step."
        ],
        accent: "#A78BFA",
      },
      {
        id: "03",
        title: "THE BUILDER",
        role: "Practical Execution",
        summary: "Working on personal and team projects.",
        points: [
          "Building practical personal and collaborative team projects.",
          "Exploring real-world applications of AI and software tools.",
          "Interested in creating useful, accessible solutions."
        ],
        accent: "#60A5FA",
      },
      {
        id: "04",
        title: "BEYOND TECHNOLOGY",
        role: "Discipline & Health",
        summary: "Fitness enthusiast & continuous self-betterment.",
        points: [
          "Committed to fitness and strength training routines.",
          "Values consistency, mental resilience, and self-discipline.",
          "Constantly curious about new fields and ideas."
        ],
        accent: "#34D399",
      },
    ]
  },

  skills: [
    // Programming Languages
    { name: "Python", status: "Learning", category: "languages", description: "Writing scripts, algorithmic problems, and exploring AI libraries.", iconName: "Code2" },
    { name: "C++", status: "Learning", category: "languages", description: "Core syntax, memory awareness, and building problem-solving rigor.", iconName: "Cpu" },

    // Computer Science Fundamentals
    { name: "Programming Fundamentals", status: "Foundational", category: "fundamentals", description: "Core computational concepts, algorithmic logic, and decomposition.", iconName: "Binary" },
    { name: "Data Types & Control Flow", status: "Foundational", category: "fundamentals", description: "Variables, conditionals, iteration loops, and boolean logic.", iconName: "GitFork" },
    { name: "Functions & Modularity", status: "Foundational", category: "fundamentals", description: "Functional decomposition, scopes, parameters, and modular structure.", iconName: "Boxes" },
    { name: "Problem Solving", status: "Foundational", category: "fundamentals", description: "Translating real-world problems into logical computational steps.", iconName: "Lightbulb" },
    { name: "Computational Thinking", status: "Foundational", category: "fundamentals", description: "Pattern recognition, abstraction, and systematic algorithms.", iconName: "Sparkles" },
    { name: "Data Structures & Algorithms", status: "Learning", category: "fundamentals", description: "Actively studying arrays, strings, recursion, sorting, and complexity.", iconName: "Network" },

    // AI & Emerging Technologies
    { name: "Artificial Intelligence", status: "Exploring", category: "ai", description: "Foundational principles of intelligent agents, search, and heuristics.", iconName: "Brain" },
    { name: "Machine Learning", status: "Exploring", category: "ai", description: "Supervised & unsupervised learning paradigms, regression, and data sets.", iconName: "Activity" },
    { name: "Generative AI", status: "Exploring", category: "ai", description: "Understanding LLMs, prompt structuring, and generative application concepts.", iconName: "Zap" },

    // Developer Tools
    { name: "Git", status: "Foundational", category: "tools", description: "Version control fundamentals: branching, staging, commits, and diffs.", iconName: "GitBranch" },
    { name: "GitHub", status: "Foundational", category: "tools", description: "Remote repository hosting, issues, markdown documentation, workflows.", iconName: "Github" },
    { name: "VS Code", status: "Foundational", category: "tools", description: "Primary IDE: debugging extensions, workspace setups, shortcuts.", iconName: "Laptop" },
    { name: "Linux", status: "Learning", category: "tools", description: "Familiarizing with Linux distributions, bash commands, and environment setups.", iconName: "Terminal" },
    { name: "Command Line / Terminal", status: "Learning", category: "tools", description: "CLI workflows, directory navigation, file manipulation, and scripting.", iconName: "SquareTerminal" },
  ] as SkillItem[],

  systemAI: {
    heading: "Exploring Systems. Understanding AI.",
    subheading: "Bridging foundational computer systems, operating environments, and intelligent algorithms.",
    concepts: [
      { title: "Computer Systems", desc: "Understanding the bridge between hardware execution, CPU registers, memory hierarchies, and software abstractions." },
      { title: "Hardware & Software", desc: "How high-level software instructions translate into digital logic, buses, and machine operations." },
      { title: "Operating Systems", desc: "Process scheduling, thread management, memory virtualization, and system call interfaces." },
      { title: "Linux & Command Line", desc: "Navigating headless environments, pipes, streams, bash scripting, and environment variables." },
      { title: "Filesystems & Permissions", desc: "Directory trees, file modes, user permissions (chmod/chown), inodes, and system storage." },
      { title: "System Security Fundamentals", desc: "Understanding attack surfaces, access controls, encryption basics, and safe computing practices." },
      { title: "Artificial Intelligence Concepts", desc: "Intelligent agent architectures, search spaces, heuristic evaluations, and ML foundations." },
      { title: "Git & GitHub Workflows", desc: "Distributed version control, atomic commits, commit histories, and remote synchronization." },
      { title: "Open-Source Development", desc: "Codebase discovery, reading existing architectures, contributing etiquette, and documentation." },
    ],
    featuredRepo: {
      name: "Security-101",
      url: "https://github.com/satyamsingh2310/Security-101",
      category: "System & AI / Security Learning",
      platform: "GitHub",
      status: "Learning / In Progress",
      description: "Security-101 is part of my System & AI learning journey. This repository represents my exploration of cybersecurity fundamentals, system security concepts, and technical learning through GitHub.",
    },
    openSourceTimeline: [
      {
        step: "01",
        title: "Exploring Open-Source Repositories",
        description: "Reviewing active public repositories, studying code organization styles, and observing project conventions.",
      },
      {
        step: "02",
        title: "Understanding Git and GitHub Workflows",
        description: "Practicing branching strategies, pull request mechanics, merge conflict resolution, and clean commit messages.",
      },
      {
        step: "03",
        title: "Learning to Understand Existing Codebases",
        description: "Developing the skill to read unfamiliar code, trace execution paths, and comprehend architectural designs.",
      },
      {
        step: "04",
        title: "Identifying Beginner-Friendly Issues",
        description: "Looking for 'good first issue' labels, documentation improvements, and reproducible minor bugs in open repos.",
      },
      {
        step: "05",
        title: "Preparing for My First Open-Source Contribution",
        description: "Currently preparing local branches, testing environments, and adhering to contribution guidelines with care.",
      },
      {
        step: "06",
        title: "Growing Through Collaboration",
        description: "Targeting constructive feedback from maintainers, learning peer review culture, and continuously leveling up.",
      },
    ],
  },

  projects: [
    {
      id: "harvesthub",
      title: "HarvestHub",
      category: "AI / AgriTech",
      status: "In Development",
      badge: "SIH 2026 Team Project",
      description: "HarvestHub is an AI-powered agricultural market intelligence and price discovery platform designed to connect farmers, Farmer Producer Organizations (FPOs), markets, and verified buyers. Its goal is to improve price transparency and help farmers make informed selling decisions.",
      highlights: [
        "Agricultural market intelligence",
        "Price discovery mechanism",
        "Farmer, FPO, and verified buyer connectivity",
        "AI-driven market insights & forecasting",
        "Transparent real-time market information"
      ],
      details: {
        overview: "HarvestHub addresses systemic price opacity in agricultural supply chains. Farmers frequently struggle with asymmetrical market data, leading to distressed sales. HarvestHub is envisioned as an accessible platform that provides real-time fair price benchmarks and direct buyer discovery.",
        objectives: [
          "Empower farmers with data-driven price discovery before bringing produce to market.",
          "Provide FPOs with consolidated demand insights from verified institutional buyers.",
          "Utilize AI algorithms to analyze regional demand-supply patterns and historical price trends.",
          "Promote equitable trading relations across agricultural stakeholders."
        ],
        technicalFocus: [
          "Market data aggregation and clean visual dashboards.",
          "Predictive pricing heuristics and demand intelligence algorithms.",
          "Multi-role user interfaces tailored for farmers, FPOs, and buyers.",
          "Mobile-first responsive design for field accessibility."
        ],
        roleAndScope: "Collaborative team project actively in development for the Smart India Hackathon (SIH 2026)."
      }
    },
    {
      id: "workout-today",
      title: "Workout Today",
      category: "Fitness / Android App",
      status: "Concept / Development",
      badge: "Mobile App Concept",
      description: "Workout Today is a fitness app concept focused on helping users understand exercises through video demonstrations and visual workout guidance.",
      highlights: [
        "Exercise video and visual demonstrations",
        "Step-by-step workout guidance and rep timers",
        "Fitness-focused ergonomic interface",
        "Conceptualizing 3D exercise animation guides"
      ],
      details: {
        overview: "Many beginners struggle with proper exercise form and confidence when starting workout routines. Workout Today is designed to remove friction by providing clear, visual, distraction-free exercise cues, progressive routines, and posture guidelines.",
        objectives: [
          "Offer concise visual cues and movement demonstrations for compound exercises.",
          "Eliminate clutter with a minimal, focused workout execution screen.",
          "Explore 3D skeletal and animation visual aids for form correction.",
          "Build habit consistency tracking aligned with personal fitness principles."
        ],
        technicalFocus: [
          "Mobile UI/UX design and interaction prototyping.",
          "Visual animation rendering concepts for biomechanical exercise flows.",
          "Local storage for workout logs and active session timers."
        ],
        roleAndScope: "Independent concept and active personal project."
      }
    },
    {
      id: "security-101",
      title: "Security-101",
      category: "System & AI / Security Learning",
      status: "Learning / In Progress",
      badge: "Public Repository",
      description: "A GitHub repository documenting my exploration of system security concepts and my ongoing technical learning journey.",
      highlights: [
        "Cybersecurity & system security foundations",
        "Linux file permissions & access control models",
        "Network fundamentals and safe computing practices",
        "Documented notes and technical exercises"
      ],
      githubUrl: "https://github.com/satyamsingh2310/Security-101",
      details: {
        overview: "Security-101 serves as a structured public learning notebook where I document concepts learned in system security, Linux operating system controls, safe software execution, and basic defensive strategies.",
        objectives: [
          "Deconstruct fundamental computer security principles into structured notes.",
          "Practice terminal-based security audits and permission verifications.",
          "Maintain a disciplined open technical log of my learning progression.",
          "Foster open-source collaboration and feedback on learning resources."
        ],
        technicalFocus: [
          "Markdown documentation and technical synthesis.",
          "Linux command-line permissions, users, and process isolation.",
          "Git version-controlled educational repository structure."
        ],
        roleAndScope: "Personal open-source learning repository on GitHub."
      }
    }
  ] as Project[],

  education: [
    {
      institution: "Newton School of Technology",
      degree: "B.Tech in Computer Science & Artificial Intelligence",
      status: "Currently Pursuing",
      period: "Present",
      description: "Currently pursuing Computer Science and Artificial Intelligence, building a foundation in programming, computer systems, problem-solving, and emerging technologies.",
      highlights: [
        "Core focus on Programming Fundamentals, Data Structures, and Computational Logic.",
        "Exploring Computer Systems, Operating Systems, and Terminal Workflows.",
        "Participating in collaborative projects and hackathons (SIH 2026)."
      ]
    },
    {
      institution: "Senior Secondary (Class XII)",
      degree: "Science / Mathematics Stream",
      status: "Completed",
      percentage: "80%",
      period: "Completed",
      description: "Completed Class XII with 80%, establishing strong analytical capabilities in Mathematics, Physics, and logical problem-solving.",
      highlights: [
        "Academic score: 80%",
        "Strong foundation in analytical mathematics and scientific inquiry.",
        "Developed structured study habits and disciplined time management."
      ]
    }
  ],

  achievements: {
    heading: "Progress Over Perfection.",
    subheading: "Celebrating authentic academic milestones, competitive qualifications, and daily learning progression.",
    featured: {
      title: "Smart India Hackathon 2026",
      subtitle: "First Round Qualified",
      project: "HarvestHub",
      category: "AI / AgriTech",
      status: "First Round Qualified",
      description: "Successfully qualified for the first round of SIH 2026 with my team through HarvestHub, an AI-powered agricultural market intelligence and price discovery platform designed to connect farmers, markets, and verified buyers.",
    },
    milestones: [
      {
        id: "m1",
        date: "Milestone",
        title: "Started CS & AI Journey",
        description: "Began my formal Bachelor of Technology degree in Computer Science and Artificial Intelligence at Newton School of Technology.",
        tag: "Academic"
      },
      {
        id: "m2",
        date: "Milestone",
        title: "Programming & Problem Solving",
        description: "Began mastering programming fundamentals, algorithmic thinking, data types, and logical flow in Python and C++.",
        tag: "Technical"
      },
      {
        id: "m3",
        date: "Milestone",
        title: "Exploring System & AI Concepts",
        description: "Deepened studies into operating systems, Linux environments, computer architectures, and introductory AI concepts.",
        tag: "Systems"
      },
      {
        id: "m4",
        date: "Milestone",
        title: "Created Security-101 GitHub Repo",
        description: "Published my public GitHub repository documenting system security concepts, Linux permissions, and cybersecurity principles.",
        tag: "Open Source"
      },
      {
        id: "m5",
        date: "Milestone",
        title: "Working on HarvestHub for SIH 2026",
        description: "Co-developing HarvestHub with teammates, successfully qualifying for the first round of Smart India Hackathon 2026.",
        tag: "Hackathon"
      },
      {
        id: "m6",
        date: "Milestone",
        title: "Exploring Open-Source Development",
        description: "Actively studying open repositories, Git collaboration etiquette, issue triage, and preparing for initial public contributions.",
        tag: "Community"
      },
      {
        id: "m7",
        date: "Milestone",
        title: "Continuous Project Iteration",
        description: "Continuously improving technical skills by turning ideas into functional software experiments and personal applications.",
        tag: "Growth"
      }
    ]
  },

  github: {
    username: "satyamsingh2310",
    profileUrl: "https://github.com/satyamsingh2310",
    bio: "Computer Science & AI student exploring programming, systems, and practical projects.",
    featuredRepo: "Security-101",
    featuredRepoUrl: "https://github.com/satyamsingh2310/Security-101",
    note: "Public GitHub presence showcasing genuine learning codebases and project repositories without exaggerated metrics.",
  },

  contact: {
    heading: "Let's Build Something Together.",
    subheading: "Have an interesting idea, a project to discuss, or simply want to connect? Feel free to reach out.",
    email: "satyam23102007@gmail.com",
    githubUrl: "https://github.com/satyamsingh2310",
    linkedInUrl: "https://www.linkedin.com/in/satyam-singh-placeholder",
  }
};
