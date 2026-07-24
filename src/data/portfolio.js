import {
  FaCss3Alt,
  FaFacebookF,
  FaFigma,
  FaGithub,
  FaGitAlt,
  FaHtml5,
  FaLinkedinIn,
  FaNodeJs,
  FaReact,
  FaTwitter,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiHeroui, SiMongodb, SiPostman, SiTypescript, SiVercel } from "react-icons/si";
import { TbApi, TbBrandFramerMotion, TbBrandVscode } from "react-icons/tb";
import { LuBrainCircuit, LuCode, LuCodepen, LuLayers3, LuRocket } from "react-icons/lu";

export const profile = {
  name: "Karim Ullah",
  brand: "Karim.dev",
  photo:
    "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=700&h=700&fit=crop&auto=format",
  designation:
    "Full-Stack Developer (MERN) | React, Next.js, TypeScript | Node.js, Express, MongoDB | Turning ideas into fast, scalable products.",
  intro:
    "I build clean, responsive web products with thoughtful interfaces, reliable APIs, and scalable data models. My focus is turning practical ideas into maintainable applications that feel fast and easy to use.",
  email: "karimullahdu@gmail.com",
  phone: "+8801876720643",
  whatsapp: "+8801876720643",
  resume: "/resume.pdf",
};

export const navLinks = [
  { href: "/", label: "Home", id: "home" },
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export const socials = [
  { label: "GitHub", icon: FaGithub, href: null, placeholder: "[GITHUB_URL]" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: null, placeholder: "[LINKEDIN_URL]" },
  { label: "Twitter/X", icon: FaTwitter, href: null, placeholder: "[TWITTER_URL]" },
  { label: "Facebook", icon: FaFacebookF, href: null, placeholder: "[FACEBOOK_URL]" },
];

export const stats = [
  { label: "Projects Completed", value: "20+", icon: LuRocket },
  { label: "Years Learning & Building", value: "2+", icon: LuBrainCircuit },
  { label: "Core Technologies", value: "18+", icon: LuLayers3 },
  { label: "Product Mindset", value: "100%", icon: LuCodepen },
];

export const aboutHighlights = [
  {
    title: "Clean Code",
    description: "Readable components, predictable structure, and maintainable patterns.",
    icon: LuCode,
  },
  {
    title: "Problem Solving",
    description: "Breaking complex work into simple, testable pieces.",
    icon: LuBrainCircuit,
  },
  {
    title: "Scalable Products",
    description: "Interfaces and APIs shaped for growth, performance, and reliability.",
    icon: LuRocket,
  },
  {
    title: "Continuous Learning",
    description: "Improving with each project while staying grounded in fundamentals.",
    icon: LuLayers3,
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    description: "Responsive interfaces, polished UI systems, and modern React architecture.",
    skills: [
      { name: "Next.js", icon: RiNextjsFill },
      { name: "React", icon: FaReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: RiTailwindCssFill },
      { name: "HeroUI", icon: SiHeroui },
      { name: "Framer Motion", icon: TbBrandFramerMotion },
    ],
  },
  {
    title: "Backend",
    description: "APIs, authentication, server logic, and data-driven application features.",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: TbApi },
      { name: "Authentication", icon: LuBrainCircuit },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    title: "Tools and Workflow",
    description: "Everyday tools for collaboration, testing, deployment, and delivery.",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: TbBrandVscode },
      { name: "Postman", icon: SiPostman },
      { name: "Vercel", icon: SiVercel },
      { name: "Figma", icon: FaFigma },
    ],
  },
];

export const services = [
  {
    title: "Full-Stack Development",
    description:
      "End-to-end MERN applications, from database design and API architecture to refined interfaces.",
    features: ["Product architecture", "API design", "Frontend implementation"],
    icon: LuLayers3,
  },
  {
    title: "Next.js Applications",
    description:
      "Fast, SEO-friendly App Router experiences with careful image handling, routing, and rendering choices.",
    features: ["App Router", "Server components", "Responsive UI"],
    icon: RiNextjsFill,
  },
  {
    title: "API Development",
    description:
      "Clean REST APIs with authentication-ready structure, validation, and maintainable server logic.",
    features: ["Express.js", "MongoDB", "Auth flows"],
    icon: TbApi,
  },
];

export const projects = [
  {
    slug: "saasify-analytics-dashboard",
    title: "SaaSify Analytics Dashboard",
    category: "Full Stack",
    description:
      "A multi-tenant analytics dashboard concept with team workspaces, subscription-ready structure, and clear data views for product teams.",
    longDescription:
      "SaaSify is designed as a production-minded dashboard experience with account-level separation, clear KPI hierarchy, and reusable UI patterns. The project highlights how a full-stack product can organize customer data, billing states, and team workflows without losing interface clarity.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "HeroUI"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=620&fit=crop&auto=format",
    github: null,
    demo: null,
    highlights: ["Dashboard information hierarchy", "Reusable product UI", "Scalable app structure"],
  },
  {
    slug: "shopflow-ecommerce-platform",
    title: "ShopFlow E-Commerce Platform",
    category: "E-Commerce",
    description:
      "A responsive commerce platform concept with product browsing, cart flow, order states, and admin-friendly management screens.",
    longDescription:
      "ShopFlow focuses on the core e-commerce journey: browsing products, managing cart state, validating checkout information, and giving store owners a clear path for order management. It is structured to support future payment and inventory integrations.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    image:
      "https://images.unsplash.com/photo-1561069934-eee225952461?w=900&h=620&fit=crop&auto=format",
    github: null,
    demo: null,
    highlights: ["Product and cart flows", "REST API structure", "Admin dashboard planning"],
  },
  {
    slug: "connecthub-realtime-chat",
    title: "ConnectHub Real-Time Chat",
    category: "Real-Time",
    description:
      "A messaging app concept with room-based conversations, user presence patterns, and mobile-friendly chat interactions.",
    longDescription:
      "ConnectHub explores a real-time communication product with focused chat screens, message states, and scalable backend boundaries. The UI is built around repeated use, readable message history, and quick room switching.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Authentication"],
    image:
      "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=900&h=620&fit=crop&auto=format",
    github: null,
    demo: null,
    highlights: ["Chat-focused UI", "Presence-ready structure", "Mobile-first screens"],
  },
];

export const whatsappUrl = `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`;
