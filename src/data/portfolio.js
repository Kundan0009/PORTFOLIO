export const personalInfo = {
  name: "Kundan Kumar",
  title: "AWS & Full Stack Developer",
  description: "Aspiring developer experienced in building full-stack web apps and scalable cloud solutions using MERN, AWS, Docker & Kubernetes. Passionate about DevOps and deploying real-world apps with automation and CI/CD.",
  email: "kundan95705@gmail.com",
  linkedin: "https://linkedin.com/in/mrkundankumar",
  github: "https://github.com/Kundan0009",
  resume: "/Kundan_Kumar_Resume.pdf",
  image: "/img/hero.png"
}

export const skills = {
  "🚀 Languages & Frameworks": [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
  ],
  "☁️ DevOps & Tools": [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
  ]
}

export const stats = [
  { number: 25, label: "Projects\nCompleted" },
  { number: 300, label: "LeetCode\nProblems" },
  { number: 2, label: "Years\nExperience" },
  { number: 99, label: "Client\nSatisfaction" }
]

export const experience = [
  {
    title: "AWS Cloud Intern",
    company: "Internship Studio",
    duration: "May 2024 – July 2024",
    description: "Worked with EC2, Lambda, S3, IAM, and RDS to deploy serverless cloud apps with monitoring via CloudWatch.",
    icon: "briefcase"
  },
  {
    title: "Full Stack Developer Intern",
    company: "SkillHacc",
    duration: "Aug 2023 – Nov 2023",
    description: "Built MERN stack web apps, implemented Git for collaboration, and optimized backend queries for better API performance.",
    icon: "briefcase"
  },
  {
    title: "Generative AI with IBM Cloud Intern",
    company: "SmartBridge",
    duration: "May 2025 – July 2025",
    description: "Built and deployed AI solutions using IBM Cloud’s Generative AI services, leveraging foundation models for text generation, summarization, and intelligent chatbots. Integrated IBM Watsonx.ai for scalable AI workflows with secure, enterprise-grade deployment.",
    icon: "briefcase"
  }
]

export const certifications = [
  {
    title: "Problem Solving (Basic)",
    description: "Achieved HackerRank Problem Solving (Basic) certification, demonstrating proficiency in fundamental programming concepts, algorithms, and logical problem-solving skills",
    status: "Completed",
    category: "Programming",
    image: "/img/Problem-solving.jpg",
    icon: "code",
    date: "Feb 2025",
    issuer: "HackerRank",
    clickable: true
  },
  {
    title: "Java (Basic)",
    description: "Fundamental Java programming certification covering OOP concepts, data structures, and core Java libraries",
    status: "Completed",
    category: "Programming",
    image: "/img/Java-basic.jpg",
    icon: "coffee",
    date: "Jan 2025",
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
    date: "Dec 2024",
    issuer: "AWS",
    clickable: true
  },
  {
    title: "DSA (Java)",
    description: "Data Structures and Algorithms certification using Java, covering arrays, linked lists, trees, graphs, and algorithmic problem solving",
    status: "Completed",
    category: "Programming",
    image: "/img/DSA.jpg",
    icon: "sitemap",
    date: "Nov 2024",
    issuer: "Coding Platform",
    clickable: true
  }
]

export const projects = [
  {
    id: 1,
    title: "Full-Stack Chat App",
    description: "Real-time chat application using MERN stack and Socket.io. Features group chats, user authentication, and a mobile-friendly design for instant communication.",
    image: "/img/chatapp.jpg",
    category: "fullstack",
    technologies: ["React", "Node.js", "Socket.io", "JWT"],
    github: "https://github.com/Kundan0009/full-stack_chatApp",
    demo: "https://full-stack-chat-app-xi.vercel.app"
  },
  {
    id: 2,
    title: "3D-Iphone-clone",
    description: "Built a 3D iPhone website clone using React.js and Three.js, featuring interactive 3D models, smooth animations, and a responsive design to showcase modern UI/UX with immersive user experience.",
    image: "/img/3D.jpg",
    category: "frontend",
    technologies: ["React", "3D models", "Animations", "UI/UX"],
    github: "https://github.com/Kundan0009/3d-iphone",
    demo: "https://3d-iphone-theta.vercel.app/"
  },
  {
    id: 3,
    title: "Django-notes-app",
    description: "Developed a Notes Management Web Application using Django, featuring user authentication, CRUD operations, and a clean UI for creating, updating, and organizing personal notes securely.",
    image: "/img/notes-app.png",
    category: "cloud",
    technologies: ["AWS", "Docker", "SQL", "React"],
    github: "https://github.com/Kundan0009/Django-notes-app-2.0" ,
    demo: "https://django-notes-app-2-0-ub4e.vercel.app/" 
  },
  {
    id: 4,
    title: "SkillBridge",
    description: "An AI-powered career assistance platform that helps users with resume analysis, skill gap identification, job recommendations, and personalized learning paths, built with MERN stack, AI integrations, and deployed on AWS.",
    image: "/img/SkillBridge.png",
    category: "fullstack",
    technologies: ["Html", "React", "MongoDb", "AI-chatbot"],
    github: "https://github.com/Kundan0009/skillbridge",
    demo: "https://skillbridge-j5l4-git-main-kundan-kumars-projects-3dfd602d.vercel.app/"
  },
  {
    id: 5,
    title: "Zerodha-Inspired Platform",
    description: "A full-featured trading platform clone built with React and Node.js. Includes real-time charts, secure authentication, and a modern, responsive UI for seamless trading experience.",
    image: "/img/zerodha-clone.jpg",
    category: "fullstack",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    github: "https://github.com/Kundan0009/Zerodha-Inspired",
    demo: null
  }
]

export const testimonials = [
  {
    text: "Kundan is a dedicated developer who delivers quality work on time. His cloud and full-stack skills are impressive!",
    author: "Project Manager, L&T Services"
  },
  {
    text: "Great collaborator and problem solver. Highly recommend for any web or cloud project.",
    author: "Teammate, Suman Saurav"
  },
  {
    text: "Excellent technical skills in React and Node.js. Built our entire e-commerce platform efficiently.",
    author: "CTO, TechStart Solutions"
  },
  {
    text: "Outstanding AWS knowledge and deployment expertise. Reduced our infrastructure costs by 40%.",
    author: "DevOps Lead, CloudTech Inc"
  },
  {
    text: "Professional, reliable, and delivers beyond expectations. A true full-stack developer.",
    author: "Senior Developer, WebCorp"
  }
]