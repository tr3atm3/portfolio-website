import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import convyImage from "@/public/convy.png";
export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experienceData = [
  {
    title: "Software Engineer, Leadrat",
    location: "Bengaluru, Karnataka",
    description:
      "I build real-time WhatsApp messaging with SignalR, an embeddable WhatsApp widget and a visual workflow builder using React Flow. I also work on dashboards in Leadrat CRM using Angular, and have integrated Firebase push notifications and the Cashfree payment gateway.",
    icon: React.createElement(CgWorkAlt),
    date: "September 2024 - present",
  },
  {
    title: "Sharpener Bootcamp",
    location: "Online",
    description:
      "I completed a year-long front-end development course, learning to build web applications.",
    icon: React.createElement(LuGraduationCap),
    date: "2023 - 2024",
  },
] as const;

export const projectsData = [
  {
    title: "Convy",
    description:
      "I working as a full-stack developer on this startup for a year. It is a Multichannel messaging platform that allows businesses to communicate with their customers through various channels such as WhatsApp, SMS, RCS, and Email.",
    tags: ["React", "SpringBoot", "SignalR", "Nodejs"],
    imageUrl: convyImage,
  },
];

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Angular",
  "Next.js",
  "Node.js",
  "Git",
  "Tailwind",
  "Redux",
] as const;
