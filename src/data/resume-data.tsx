import {
  BeliIcon,
  GitHubIcon,
  LinkedInIcon,
  StravaIcon,
  SpotifyIcon,
} from "@/components/icons";
export const RESUME_DATA = {
  name: "Charles Tang",
  initials: "CT",
  location: "New York, NY",
  locationLink: "https://www.google.com/maps/place/New+York,+NY",
  about: "CS & Applied Math at Brown University",
  summary:
    "I am a student at Brown University studying Applied Mathematics and Computer Science. I'm a software engineer working across infrastructure and large-scale systems. I also enjoy helping other developers build effectively. Outside of work, I enjoy trying new places to eat, running, and listening to EDM.",
  avatarUrl: "pfp.jpg",
  personalWebsiteUrl: "https://charlestang.dev",
  contact: {
    email: "charles_tang@brown.edu",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/charlestang06",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/charlestang06/",
        icon: LinkedInIcon,
      },
      {
        name: "Beli",
        url: "https://beliapp.co/app/charlestang06",
        icon: BeliIcon,
      },
      {
        name: "Strava",
        url: "https://strava.app.link/PVbD9uXRk8b",
        icon: StravaIcon,
      },
      {
        name: "Spotify",
        url: "https://open.spotify.com/user/pi5bhcquebyoyb1sxj0v9g0rv?si=01b1c56b7f264c7a",
        icon: SpotifyIcon,
      },
    ],
  },
  education: [
    {
      school: "Brown University",
      degree: "Bachelor's Degree in Computer Science & Applied Mathematics",
      coursework:
        "Stochastic Optimization, Real Analysis, Operations Research, Data Structures & Algorithms, Machine Learning, Reinforcement Learning, Computer Systems, Operating Systems, Database Management Systems",
      selectedCoursework: [
        "Algorithms",
        "Operating Systems",
        "Databases",
        "Machine Learning",
        "Reinforcement Learning",
        "Optimization",
      ],
      gpa: "4.0",
    },
  ],
  work: [
    {
      company: "Palantir Technologies",
      logo: "logos/palantir.jpeg",
      link: "https://www.palantir.com/",
      badges: ["New York, NY"],
      title: "Software Engineer Intern",
      start: "Jun. 2026",
      end: "Aug. 2026",
      description: "Data infrastructure & SQL warehousing",
    },
    {
      company: "Stripe",
      logo: "logos/stripe.png",
      link: "https://stripe.com/",
      badges: ["San Francisco, CA"],
      title: "Software Engineer Intern",
      start: "Jan. 2026",
      end: "May 2026",
      description: "Frontend infrastructure & developer productivity",
    },
    {
      company: "Cisco Meraki",
      logo: "logos/meraki.png",
      link: "https://meraki.cisco.com/",
      badges: ["San Francisco, CA"],
      title: "Software Engineer Intern",
      start: "May 2025",
      end: "Aug. 2025",
      description: "Switches QA & platform",
    },
    {
      company: "Full Stack @ Brown",
      logo: "logos/fullstack.png",
      link: "https://www.fullstackatbrown.com/",
      badges: ["Providence, RI"],
      title: "Project Manager",
      start: "Aug. 2024",
      end: "Dec. 2024",
    },
    {
      company: "BJ's Wholesale Club",
      logo: "logos/bjs.png",
      link: "https://bjs.com",
      badges: ["Marlborough, MA"],
      title: "Software Engineer Intern",
      start: "Jun. 2024",
      end: "Aug. 2024",
      description: "Robotics & automation",
    },
    {
      company: "IOMICS Corporation",
      logo: "logos/iomics.png",
      link: "https://iomics.us/",
      badges: ["Cambridge, MA"],
      title: "Software Engineer Intern",
      start: "Dec. 2023",
      end: "Aug. 2024",
      description: "AI engineering",
    },
    {
      company: "Iridium Tutoring",
      logo: "logos/iridium.png",
      link: "https://sites.google.com/view/iridiumtutoring",
      badges: ["Southborough, MA"],
      title: "Founder",
      start: "2020",
      end: "2024",
    },
  ],
  skillGroups: [
    {
      name: "Languages",
      skills: [
        "Python",
        "Java",
        "TypeScript",
        "JavaScript",
        "Go",
        "C++",
        "SQL",
        "HTML/CSS",
        "MATLAB",
        "LaTeX",
      ],
    },
    {
      name: "Frameworks & APIs",
      skills: [
        "React",
        "Django",
        "FastAPI",
        "Express.js",
        "LangChain",
        "LangGraph",
        "Tailwind CSS",
        "gRPC",
        "REST APIs",
      ],
    },
    {
      name: "Data & Cloud",
      skills: ["AWS", "Docker", "Trino", "Spark", "MySQL", "PostgreSQL"],
    },
    {
      name: "Developer Tools",
      skills: [
        "Git",
        "GitHub",
        "Bazel",
        "Playwright",
        "Jenkins",
        "Node.js",
        "Bash",
        "Linux",
        "Postman",
        "VSCode",
      ],
    },
  ],
  projects: [
    {
      title: "Colonist RL",
      techStack: ["Python", "Reinforcement Learning", "JSettlers"],
      description:
        "A Catan AI research toolkit for playing against bots, simulating games, and comparing strategies on matched boards.",
      link: {
        label: "Project site",
        href: "https://charlestang06.github.io/colonist-rl/",
      },
      production: true,
    },
    {
      title: "MAMS SISO",
      techStack: [
        "ReactJS",
        "NodeJS",
        "ExpressJS",
        "MySQL",
        "Raspberry Pi",
        "Python",
      ],
      description: "A digital student attendance system",
      link: {
        label: "mams-siso.wpi.edu",
        href: "https://mams-siso.wpi.edu",
      },
      production: true,
    },
    {
      title: "NECYSC Camp App",
      techStack: ["Django", "MySQL", "Bootstrap", "AWS"],
      description: "A summer camp management system",
      link: {
        label: "github.com/fullstackatbrown/project-necysc",
        href: "https://github.com/fullstackatbrown/project-necysc",
      },
      production: true,
    },
    {
      title: "Advent Calendar",
      techStack: ["Vite", "ReactJS", "ExpressJS", "Vercel", "Firebase"],
      description: "Christmas countdown app with daily puzzles",
      link: {
        label: "advent-calendar-ashen-nine.vercel.app",
        href: "https://advent-calendar-ashen-nine.vercel.app/",
      },
      production: false,
    },
    {
      title: "Finsight (FinnAI)",
      techStack: ["LangChain", "FastAPI", "ReactJS", "Ant-Design", "Firebase"],
      description: "Financial market AI RAG app with dashboard UI",
      link: {
        label: "github.com/charlestang06/finsight",
        href: "https://github.com/charlestang06/finsight",
      },
      production: false,
    },
    {
      title: "Iridium Tutoring Portal",
      techStack: ["Django", "MySQL", "Bootstrap", "CPanel"],
      description: "B2C tutoring portal for students and tutors",
      link: {
        label: "github.com/charlestang06/iridisite",
        href: "https://github.com/charlestang06/iridisite",
      },
      production: true,
    },
    {
      title: "Proj-X",
      techStack: ["Firebase", "ExpressJS", "ReactJS", "NodeJS", "Ant-Design"],
      description: "Career advancement with micro-projx",
      link: {
        label: "projx-hbp.web.app",
        href: "https://projx-hbp.web.app",
      },
      production: false,
    },
    {
      title: "WPI Roadmap",
      techStack: ["Firebase", "ExpressJS", "ReactJS", "NodeJS", "Ant-Design"],
      description: "Academic planner (2024 WPI GoatHacks Winner)",
      link: {
        label: "roadmap-wpi.web.app",
        href: "https://roadmap-wpi.web.app",
      },
      production: false,
    },
    {
      title: "Pantry Access",
      techStack: ["ReactJS", "HTML/CSS", "MUI", "Firebase"],
      description: "Food pantry management system",
      link: {
        label: "pantryaccess.web.app",
        href: "https://pantryaccess.web.app",
      },
      production: false,
    },
    {
      title: "Buzz Board",
      techStack: ["NextJS", "Supabase", "Vercel"],
      description: "Social leaderboard for students",
      link: {
        label: "buzz-leaderboard.vercel.app",
        href: "https://buzz-leaderboard.vercel.app/",
      },
      production: false,
    },
    {
      title: "Mortgage Markets",
      techStack: ["Python", "Pandas", "Streamlit"],
      description: "Identifying trends in mortgage discrimination",
      link: {
        label: "hmda-visualization.streamlit.app",
        href: "https://hmda-visualization.streamlit.app/",
      },
      production: true,
    },
    {
      title: "Cafe Providence",
      techStack: ["NextJS", "HeroUI", "Vercel"],
      description: "Recommending cafes in Providence",
      link: {
        label: "cafe-providence.vercel.app/",
        href: "https://cafe-providence.vercel.app/",
      },
      production: false,
    },
    {
      title: "Cyclist Detection",
      techStack: ["Python", "Rasbperry Pi", "Tensorflow Lite"],
      description: "SOTA vision-based cyclist detection model",
      link: {
        label: "arXiv",
        href: "https://arxiv.org/abs/2303.11223",
      },
      production: false,
    },
  ],
  papers: [
    {
      title: "Vehicle Trajectory on nuScenes",
      awards: ["CSCI 1430"],
      description:
        "Computer vision paper on vehicle trajectory prediction (CSCI 1430)",
      link: {
        label: "paper",
        href: "csci1430.pdf",
      },
    },
    {
      title: "Honeybee Populations",
      awarded: true,
      awards: ["USA Finalist (Top 6%)"],
      description: "Math modeling paper written for 2022 HiMCM challenge",
      link: {
        label: "paper",
        href: "HiMCM2022.pdf",
      },
    },
    {
      title: "March Madness",
      awarded: true,
      awards: ["Outstanding Winner (1st/22)"],
      description: "Math modeling paper written for 2024 Brown MCM contest",
      link: {
        label: "paper",
        href: "/Team_01_BMCM_Final_Paper.pdf",
      },
    },
    {
      title: "Dandelion Populations",
      awarded: true,
      awards: ["USA Outstanding Winner (1st/967)", "NCTM Award"],
      description: "Math modeling paper written for 2023 HiMCM challenge",
      link: {
        label: "paper",
        href: "HiMCM2023.pdf",
      },
    },
    {
      title: "Land Use Analysis",
      awarded: true,
      awards: ["Intl. Meritorious (Top 6)"],
      description: "Math modeling paper written for 2023 IMMC challenge",
      link: {
        label: "paper",
        href: "2023_IM2C_12519_Solution.pdf",
      },
    },
    {
      title: "Food Web & Agriculture",
      awarded: true,
      awards: ["Meritorious"],
      description: "Math modeling paper written for 2025 MCM/ICM contest",
      link: {
        label: "paper",
        href: "/2025_MCM.pdf",
      },
    },
    {
      title: "E-Bike Demand",
      awarded: true,
      awards: ["2nd Round Selection"],
      description: "Math modeling paper written for 2022 M3 Modeling challenge",
      link: {
        label: "paper",
        href: "2023_mathworks_scand_paper.pdf",
      },
    },
    {
      title: "MA Mortgage Markets",
      awards: ["ECON 3130"],
      description: "Logit regression analysis of discrimination (ECON 3130)",
      link: {
        label: "paper",
        href: "ECON3130_Paper.pdf",
      },
    },
    {
      title: "A Simulated Study of Close Contacts in Pedestrian Models",
      awards: [],

      description:
        "2026 preprint by Charles Tang, Archanaa S. Krishnan, and Patrick Schaumont. Simulates close contacts in rooms and in one-way and two-way pedestrian flow, examining how density, contact radius, and relative speed affect contact frequency and duration.",
      link: {
        label: "preprint",
        href: "/pedestrian-models-preprint.pdf",
      },
    },
  ],
  certificates: [
    {
      title: "AWS Certified Cloud Practitioner",
      awardee: ["Amazon Web Services"],
      description: "Cloud computing, AWS services",
      link: {
        label: "certificate",
        href: "https://www.credly.com/badges/34da7b8b-c623-43ba-8421-01d90216d653",
      },
    },
    {
      title: "MatLab Image Processing",
      awardee: ["MathWorks"],
      description: "Image/video segmentation algorithms specialization",
      link: {
        label: "certificate",
        href: "https://coursera.org/verify/specialization/R9NF498A6XFW",
      },
    },
    {
      title: "Tensorflow Advanced Techniques",
      awardee: ["DeepLearning.AI"],
      description:
        "Computer vision, generative models, custom fxs specialization",
      link: {
        label: "certificate",
        href: "https://coursera.org/verify/specialization/9QYJU4ZA6X6L",
      },
    },
    {
      title: "Tensorflow Developer Certificate",
      awardee: ["DeepLearning.AI"],
      description: "TF CNNs, RNNs, LSTMs, time-series analysis specialization",
      link: {
        label: "certificate",
        href: "https://coursera.org/verify/professional-cert/3ST535EFVLWR",
      },
    },
    {
      title: "Deep Learning",
      awardee: ["DeepLearning.AI"],
      description: "Principles of DL specialization",
      link: {
        label: "certificate",
        href: "https://coursera.org/verify/specialization/KYHNBX4NFNTU",
      },
    },
  ],
} as const;
