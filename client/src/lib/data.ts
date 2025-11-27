import { 
  Code2, 
  Layout, 
  Smartphone, 
  Database, 
  Server, 
  Wrench, 
  Globe, 
  Cpu,
  Layers,
  Terminal
} from "lucide-react";

import project1 from "@assets/generated_images/e-commerce_dashboard_interface_mockup.png";
import project2 from "@assets/generated_images/mobile_banking_app_interface_mockup.png";
import project3 from "@assets/generated_images/cms_admin_panel_interface_mockup.png";
import project4 from "@assets/generated_images/real_estate_website_homepage_mockup.png";
import project5 from "@assets/generated_images/health_tracking_mobile_app_mockup.png";
import project6 from "@assets/generated_images/api_developer_portal_mockup.png";

export const personalInfo = {
  name: "Anas Younus",
  title: "Full Stack Developer | Mobile App Developer | CMS Specialist",
  bio: "I am a passionate Full Stack Developer with extensive experience in building robust web and mobile applications. With a deep understanding of both backend and frontend technologies, I craft seamless digital experiences that solve real-world problems. My philosophy revolves around writing clean, maintainable code and designing intuitive user interfaces.",
  experience: "Over the years, I have delivered diverse projects ranging from enterprise-level ASP.NET Core applications to cross-platform Flutter mobile apps. I specialize in architecting scalable solutions and integrating complex systems.",
  email: "anas_younus@hotmail.com",
  phone: "+92 3473669203",
  location: "Karachi, Pakistan"
};

export const skills = [
  {
    category: "Backend",
    icon: Server,
    items: [
      { name: "ASP.NET Core / .NET", level: 95 },
      { name: "C#", level: 95 },
      { name: "Java", level: 85 },
      { name: "Entity Framework", level: 90 },
      { name: "Web API", level: 92 }
    ]
  },
  {
    category: "Frontend",
    icon: Layout,
    items: [
      { name: "React.js", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "Bootstrap", level: 95 },
      { name: "jQuery", level: 85 }
    ]
  },
  {
    category: "Mobile",
    icon: Smartphone,
    items: [
      { name: "Flutter (Android/iOS)", level: 92 },
      { name: "Dart", level: 90 },
      { name: "Mobile UI/UX", level: 85 }
    ]
  },
  {
    category: "Database",
    icon: Database,
    items: [
      { name: "SQL Server", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "Database Design", level: 88 }
    ]
  },
  {
    category: "CMS",
    icon: Globe,
    items: [
      { name: "WordPress Theme Dev", level: 95 },
      { name: "Plugin Development", level: 90 },
      { name: "WooCommerce", level: 85 }
    ]
  },
  {
    category: "Cloud & Tools",
    icon: Wrench,
    items: [
      { name: "Microsoft Azure", level: 80 },
      { name: "GitHub / Git", level: 90 },
      { name: "Postman", level: 95 },
      { name: "VS Code / Visual Studio", level: 95 }
    ]
  }
];

export const services = [
  {
    title: ".NET Full Stack Development",
    description: "End-to-end web application development using ASP.NET Core, C#, and modern frontend frameworks. Scalable, secure, and high-performance solutions.",
    icon: Code2
  },
  {
    title: "Flutter App Development",
    description: "Building beautiful, natively compiled applications for mobile, web, and desktop from a single codebase using Flutter and Dart.",
    icon: Smartphone
  },
  {
    title: "WordPress CMS Solutions",
    description: "Custom theme and plugin development, site optimization, and full website builds tailored to your specific business needs.",
    icon: Layers
  },
  {
    title: "API Integration",
    description: "Designing and implementing RESTful APIs, connecting third-party services, and ensuring seamless data flow between systems.",
    icon: Terminal
  },
  {
    title: "Modern Frontend",
    description: "Creating responsive, interactive, and accessible user interfaces using React, TailwindCSS, and modern web standards.",
    icon: Layout
  },
  {
    title: "Legacy System Modernization",
    description: "Upgrading and migrating legacy .NET or Java applications to modern cloud-native architectures.",
    icon: Cpu
  }
];

export const projects = [
  {
    title: "E-Commerce Analytics Dashboard",
    description: "A comprehensive dashboard for online retailers to track sales, inventory, and customer metrics in real-time.",
    tech: ["ASP.NET Core", "React", "SQL Server", "Recharts"],
    image: project1,
    demo: "#",
    github: "#"
  },
  {
    title: "FinTech Mobile App",
    description: "A secure and user-friendly mobile banking application featuring transaction history, transfers, and budget tracking.",
    tech: ["Flutter", "Dart", "Firebase", "Node.js"],
    image: project2,
    demo: "#",
    github: "#"
  },
  {
    title: "Enterprise CMS Panel",
    description: "A custom content management system for a large media company, allowing editors to manage articles, media, and users.",
    tech: ["WordPress", "PHP", "Vue.js", "MySQL"],
    image: project3,
    demo: "#",
    github: "#"
  },
  {
    title: "Modern Real Estate Platform",
    description: "A property listing website with advanced search filtering, map integration, and virtual tour capabilities.",
    tech: ["React", "Next.js", "TailwindCSS", "Google Maps API"],
    image: project4,
    demo: "#",
    github: "#"
  },
  {
    title: "Health & Fitness Tracker",
    description: "A mobile application that connects with wearable devices to track health metrics and suggest personalized workouts.",
    tech: ["Flutter", "HealthKit", "ASP.NET Web API"],
    image: project5,
    demo: "#",
    github: "#"
  },
  {
    title: "Developer API Portal",
    description: "A dedicated portal for developers to access documentation, manage API keys, and test endpoints.",
    tech: ["React", "MDX", "Swagger", "Node.js"],
    image: project6,
    demo: "#",
    github: "#"
  }
];
