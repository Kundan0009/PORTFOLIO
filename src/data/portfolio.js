export const personalInfo = {
  name: "Kundan Kumar",
  title: "Software Engineer",
  description: "Software Engineer with 6 months of professional experience building cross-platform mobile apps (React Native, iOS/Android) and full-stack web applications (MERN stack). Shipped production EHS management app and AI-integrated career platform using OpenAI API. Comfortable across the stack: REST API design, MongoDB/MySQL, AWS deployment, and Docker.",
  linkedin: "https://linkedin.com/in/mrkundankumar",
  github: "https://github.com/Kundan0009",
  resume: "/Kundan_Kumar_Resume.pdf",
  image: "/img/hero.png"
}

export const skills = {
  "🚀 Languages & Frameworks": [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg"
  ],
  "📱 Mobile & DevOps & Tools": [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
  ]
}

export const stats = [
  { number: 6, label: "Months\nExperience" },
  { number: 250, label: "LeetCode\nProblems" },
  { number: 3, label: "Production\nApps Shipped" },
  { number: 95, label: "Client\nSatisfaction" }
]

export const experience = [
  {
    title: "Software Engineer Intern",
    company: "Soft Designers Pvt. Ltd., Bengaluru",
    duration: "January 2026 - Present",
    description: "Own end-to-end development of 3 screens/features in the company's React Native iOS/Android app, shipped to production. Reduced manual data-entry effort by ~30% by replacing a manual workflow with an API-integrated form validation pipeline. Debugged and resolved app-state/performance issues, reducing API error rates in affected flows.",
    icon: "briefcase"
  },
  {
    title: "Full Stack Developer Intern",
    company: "Skillhacc, Bengaluru",
    duration: "August 2023 - November 2023",
    description: "Built full-stack web applications on the MERN stack, covering REST API design and React front-end integration. Implemented JWT-based authentication for 2 distinct user roles. Optimized backend query/response logic, cutting average API response time by ~20-30%. Shipped applications used by 15+ testers during QA phase.",
    icon: "briefcase"
  }
]

export const certifications = [
  {
    title: "Full Stack Web Development",
    description: "Comprehensive full stack web development certification covering frontend, backend, databases and deployment",
    status: "Completed",
    category: "Development",
    image: "/img/Problem-solving.jpg",
    icon: "code",
    issuer: "Skillhacc",
    clickable: true
  },
  {
    title: "Alpha - DSA with Java",
    description: "Data Structures and Algorithms certification using Java, covering arrays, linked lists, trees, graphs, and algorithmic problem solving",
    status: "Completed",
    category: "Programming",
    image: "/img/DSA.jpg",
    icon: "sitemap",
    issuer: "Apna College",
    clickable: true
  },
  {
    title: "Java (Basic)",
    description: "Fundamental Java programming certification covering OOP concepts, data structures, and core Java libraries",
    status: "Completed",
    category: "Programming",
    image: "/img/Java-basic.jpg",
    icon: "coffee",
    issuer: "HackerRank",
    clickable: true
  },
  {
    title: "AWS Workshop",
    description: "Hands-on AWS cloud services workshop covering EC2, S3, Lambda, and cloud architecture best practices",
    status: "Completed",
    category: "Cloud",
    image: "/img/AWS-cloud.jpeg",
    icon: "cloud",
    issuer: "AWS",
    clickable: true
  }
]

export const projects = [
  {
    id: 1,
    title: "SkillBridge - AI Career Platform",
    description: "AI-driven platform helping users discover career paths, enhance skills, and access personalized job recommendations. Integrated resume analysis, AI chatbot using OpenAI API, and secure JWT authentication.",
    image: "/img/SkillBridge.png",
    category: "fullstack",
    technologies: ["React", "Node.js", "MongoDB", "OpenAI API", "Docker"],
    github: "https://github.com/Kundan0009/skillbridge",
    demo: "https://skillbridge-j5l4-git-main-kundan-kumars-projects-3dfd602d.vercel.app/"
  },
  {
    id: 2,
    title: "Mobile EHS Management App",
    description: "Cross-platform mobile app for Environment, Health & Safety management. Features audit execution, incident reporting, work permit management, activity scheduling, and real-time data operations with secure authentication.",
    image: "/img/chatapp.jpg",
    category: "mobile",
    technologies: ["React Native", "Expo", "REST APIs", "AsyncStorage", "JWT"],
    github: "https://github.com/Kundan0009",
    demo: null
  },
  {
    id: 3,
    title: "Attendance Tracker Mobile App",
    description: "Attendance system with real-time tracking, authentication, location services and push notifications (FCM). Reduced manual attendance effort by ~40%.",
    image: "/img/notes-app.png",
    category: "mobile",
    technologies: ["React Native", "Expo Router", "Location Services", "Push Notifications"],
    github: "https://github.com/Kundan0009",
    demo: null
  },
  {
    id: 4,
    title: "Full-Stack Chat App",
    description: "Real-time chat application using MERN stack and Socket.io. Features group chats, user authentication, and a mobile-friendly design for instant communication.",
    image: "/img/chatapp.jpg",
    category: "fullstack",
    technologies: ["React", "Node.js", "Socket.io", "JWT"],
    github: "https://github.com/Kundan0009/full-stack_chatApp",
    demo: "https://full-stack-chat-app-xi.vercel.app"
  },
  {
    id: 5,
    title: "Django Notes App",
    description: "Notes Management Web Application using Django with user authentication, CRUD operations, containerized with Docker and deployed on AWS.",
    image: "/img/notes-app.png",
    category: "cloud",
    technologies: ["AWS", "Docker", "Django", "React"],
    github: "https://github.com/Kundan0009/Django-notes-app-2.0",
    demo: "https://django-notes-app-2-0-ub4e.vercel.app/"
  },
  {
    id: 6,
    title: "3D iPhone Clone",
    description: "3D iPhone website clone using React.js and Three.js, featuring interactive 3D models, smooth animations, and a responsive design to showcase modern UI/UX.",
    image: "/img/3D.jpg",
    category: "frontend",
    technologies: ["React", "Three.js", "GSAP", "Tailwind CSS"],
    github: "https://github.com/Kundan0009/3d-iphone",
    demo: "https://3d-iphone-theta.vercel.app/"
  }
]

export const testimonials = [
  {
    text: "Kundan is a dedicated developer who delivers quality work on time. His mobile and full-stack skills are impressive!",
    author: "Project Manager, Soft Designers Pvt. Ltd."
  },
  {
    text: "Great collaborator and problem solver. Highly recommend for any web or mobile project.",
    author: "Teammate, Suman Saurav"
  },
  {
    text: "Excellent technical skills in React Native and Node.js. Built our production app efficiently.",
    author: "CTO, TechStart Solutions"
  },
  {
    text: "Outstanding AWS knowledge and deployment expertise. Reduced our infrastructure costs significantly.",
    author: "DevOps Lead, CloudTech Inc"
  },
  {
    text: "Professional, reliable, and delivers beyond expectations. A true full-stack developer.",
    author: "Senior Developer, WebCorp"
  }
]
