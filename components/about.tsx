"use client";

import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
export default function About() {
  const { ref } = useSectionInView("About");
  return (
    <motion.section
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.175 }}
      id="about"
      ref={ref}
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        After graduating with a degree in{" "}
        <span className="font-medium">Science</span>, I decided to pursue my
        passion for programming. I enrolled in a coding bootcamp and learned{" "}
        <span className="font-medium">front-end development</span>. Since 2024,
        I have been working as a{" "}
        <span className="font-medium">software engineer at Leadrat</span>, where
        I build real-time messaging, workflow builders and CRM dashboards. My
        core stack is{" "}
        <span className="font-medium">
          React, Next.js, Angular and TypeScript
        </span>
        . I am also studying for a master&apos;s in computer applications,
        focused on <span className="font-medium">generative AI</span>.
      </p>
      <p>
        When I am not coding, I enjoy{" "}
        <span className="font-medium">playing cricket</span> and{" "}
        <span className="font-medium">chess</span>. I also like playing{" "}
        <span className="font-medium">video games</span> on my computer and
        phone.
      </p>
    </motion.section>
  );
}
