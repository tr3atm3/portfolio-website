"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { BsLinkedin } from "react-icons/bs";
import { FaGithubSquare } from "react-icons/fa";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useInView } from "react-intersection-observer";
import { useSectionInView } from "@/lib/hooks";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  return (
    <section
      ref={ref}
      className="mb-28 max-w-[50rem] text-center sm:mb-0 scroll-mt-[100rem]"
      id="home"
    >
      <div className="flex items-center justify-center h-full">
        <div className="relative">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            <Image
              src="/profile-avatar.jpg"
              alt="Tushar portrait"
              width={192}
              height={192}
              quality={95}
              preload={true}
              className="h-24 w-24 rounded-full object-cover border-[0.35rem] border-white shadow-xl"
            />
          </motion.div>
          <motion.span
            className="absolute text-4xl bottom-0 right-0 "
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 125,
              delay: 0.1,
              duration: 0.7,
            }}
          >
            👋
          </motion.span>
        </div>
      </div>

      <motion.h1
        className="mb-10 mt-4 px-4 text-2xl font-medium !leading-[1.5]"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <span className="font-bold">Hi, I'm Tushar.</span> A passionate{" "}
        <span className="font-bold">software engineer and web developer</span>{" "}
        with <span className="font-bold">2 years</span> of experience. I
        specialize in building{" "}
        <span className="italic">websites & applications</span>. My expertise
        lies in{" "}
        <span className="underline">
          React, Next.js, Node.js, and TypeScript
        </span>
        .
      </motion.h1>
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-center gap-2 text-lg font-medium"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Link
          href="#contact"
          className=" group bg-gray-900 text-white px-7 py-3 
                flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110 hover:bg-gray-950 
                active:scale-105 transition-all cursor-pointer
                "
          onClick={() => {
            setActiveSection("Contact");
            setTimeOfLastClick(Date.now());
          }}
        >
          Contact me here{" "}
          <BsArrowRight className="opacity-70 group-hover:translate-x-1" />
        </Link>

        <a
          href="/Tushar-sharma-resume.pdf"
          download
          className="group bg-white text-black px-7 py-3 
                flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110
                active:scale-105 transition-all cursor-pointer borderBlack"
        >
          Download CV{" "}
          <HiDownload className="opacity-60 group-hover:translate-y-1 transition" />
        </a>

        <a
          href="https://www.linkedin.com/in/tushar-sharma-554b6a26a/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-gray-700 p-4
                flex items-center gap-2 rounded-full outline-nonefocus:scale-110 hover:scale-110 hover:text-gray-950
                active:scale-105 transition-all cursor-pointer borderBlack "
        >
          <BsLinkedin />
        </a>

        <a
          href="https://github.com/tr3atm3"
          target="_blank"
          className="bg-white text-gray-700 p-4
                flex items-center gap-2 rounded-full text-[1.35rem] focus:scale-110 hover:scale-110 hover:text-gray-950
                active:scale-105 transition-all cursor-pointer borderBlack "
        >
          <FaGithubSquare />
        </a>
      </motion.div>
    </section>
  );
}
