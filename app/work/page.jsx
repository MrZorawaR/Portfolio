"use client";
import { motion } from "framer-motion";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import WorkSliderBtns from "@/components/WorkSliderBtns";
import Image from "next/image";

const projects = [
  {
    num: "01",
    category: "fullstack",
    title: "Connecto – Real-Time Video Calling App",
    description:
      "Developed a platform for real-time video communication that makes group calls easier. Integrated Clerk authentication for secure session handling and protected routes, and implemented real-time video calling using the Stream Video SDK. Enhanced user experience with smooth UI animations and page transitions using Framer Motion",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Clerk Authentication" },
      { name: "Stream SDK (GetStream.io)" },
      { name: "Framer Motion" },
      { name: "Tailwind CSS" }
    ],
    image: "/assets/work/connecto.png",
    live: "https://connecto-mu.vercel.app/",
    github: "",
  },
    {
    num: "02",
    category: "Full Stack",
    title: "CLATPrep – CLAT Mock Test Platform",
    description:
      "Designed and developed a full-stack CLAT mock test platform that simulates real exam patterns with timed, passage-based MCQs. Implemented secure role-based access control using NextAuth middleware, built a randomized quiz generation system with negative marking (+1/−0.25), and developed a comprehensive admin dashboard for managing subjects, passages, questions, users, and test analytics. The platform currently supports over 200 registered users with detailed performance tracking, analytics, and CSV export functionality.",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "MySQL" },
      { name: "Drizzle ORM" },
      { name: "NextAuth.js" },
      { name: "Zustand" },
    ],
    image: "/assets/work/clat.png",
    live: "https://clatprep.vercel.app/",
    github: "https://github.com/MrZorawaR/CLATPrep",
  },
  {
    num: "03",
    category: "fullstack",
    title: "Psychometric App",
    description:
      "Built a full-stack psychometric testing platform developed for Geeta University, enabling students to take psychometric tests. The admin panel provides complete control, allowing administrators to add or remove tests, manage users, and monitor performance. Built with modern full-stack technologies, the app ensures secure authentication.",
    stack: [
      { name: "Vite" },
      { name: "Recoil.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "JWT" },
      { name: "Bcrypt.js" },
      { name: "Tailwind CSS" },
      { name: "JavaScript" },
    ],
    image: "/assets/work/psyco.png",
    live: "https://test.gupanipat.edu.in/",
    github: "",
  },

  {
    num: "04",
    category: "Full Stack",
    title: "AI Fashion Stylist",
    description:
      "AI Fashion Stylist uses TensorFlow pose detection, MediaPipe, and generative AI to analyze your body shape and instantly suggest personalized outfit recommendations for every occasion. It makes fashion choices easy and helps you shop confidently with styles that truly fit you.",
    stack: [
      { name: "Tensorflow Models" },
      { name: "React.Js" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "Generative AI" },
      { name: "Mediapipe" },
    ],
    image: "/assets/work/ai-fashion.png",
    live: "https://ai-fashion-stylist-ten.vercel.app/",
    github: "https://github.com/MrZorawaR/AI-Fashion-Stylist",
  },
  {
    num: "05",
    category: "Full Stack",
    title: "Prodec",
    description:
      "Prodec is an innovative addon for Netflix and YouTube that lets users pause any video and instantly capture the frame. Using Flask, Next.js, and generative AI, it analyzes the paused scene and recommends related products, making it easy to discover and shop for items seen in videos.",
    stack: [
      { name: "Next.Js" },
      { name: "Flask" },
      { name: "Tailwind CSS" },
      { name: "Python" },
      { name: "TypeScript" },
    ],
    image: "/assets/work/prodec.png",
    live: "",
    github: "",
  },
  {
    num: "06",
    category: "frontend",
    title: "Prime Tv",
    description:
      "Prime Tv is a movie streaming web app built with React.js and Rest API, offering curated content, personalized recommendations, and seamless, secure streaming. This project enhanced my skills in creating high-performance, user-friendly platforms optimized for all devices.",
    stack: [
      { name: "React.Js" },
      { name: "Rest API" },
      { name: "Tailwind CSS" },
      { name: "Redux Toolkit" },
      { name: "JavaScript" },
    ],
    image: "/assets/work/prime-tv.png",
    live: "https://prime-tv-two.vercel.app/",
    github: "https://github.com/sahilmor/Prime.tv",
  },
  {
    num: "07",
    category: "Full Stack",
    title: "Carrer Flow AI",
    description:
      "Career Flow AI is a smart platform that uses generative AI to create a personalized career roadmap based on your skills and goals. It suggests the best courses, guides you step by step, and tracks your progress. Built with Next.js, Node.js, Express, MongoDB, Jotai, Tailwind CSS, and TypeScript.",
    stack: [
      { name: "Express.Js" },
      { name: "Next.Js" },
      { name: "Tailwind CSS" },
      { name: "Generative AI" },
      { name: "Node.Js" },
      { name: "MongoDB" },
      { name: "Jotai" },
    ],
    image: "/assets/work/carrerflow-ai.png",
    live: "https://carrer-flow-ai.vercel.app/",
    github: "https://github.com/sahilmor/CarrerFlowAI",
  },
  {
    num: "08",
    category: "Frontend",
    title: "Quiz Master",
    description:
      "Quiz Master is a fun and interactive web app for taking quizzes. It provides an engaging user experience with smooth navigation and progress tracking. Built with Next.js, Recoil for state management, TypeScript for type safety, and styled using Tailwind CSS, Quiz Master makes learning enjoyable and easy to use for everyone.",
    stack: [
      { name: "Next.js" },
      { name: "Recoil" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
    ],
    image: "/assets/work/quizmaster.png",
    live: "https://quiz-app-psi-navy.vercel.app/",
    github: "https://github.com/MrZorawaR/quiz-app",
  },
  {
    num: "09",
    category: "Frontend",
    title: "Fasal Guru",
    description:
      "FasalGuru is a multilingual AI chatbot fine-tuned for farmers. Ask questions in any language and get answers spoken back in your language using Gemini AI, Web Speech API, ResponsiveVoice, React, Tailwind, and Framer. It makes farming advice simple and accessible to everyone.",
    stack: [
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
      { name: "Web Speech API" },
      { name: "ResponsiveVoice" },
      { name: "Gemini API" },
    ],
    image: "/assets/work/fasalguru.png",
    live: "https://fasal-guru.vercel.app/",
    github: "https://github.com/MrZorawaR/fasalguru",
  },
];
const Work = () => {
  const [project, setProject] = useState(projects[0]);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const handleSlideChange = (swiper) => {
    const currIdx = swiper.activeIndex;
    setProject(projects[currIdx]);
  };
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 1.5, duration: 0.6, ease: "easeOut" },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0 xl:py-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row xl:gap-12">
          <div className="w-full h-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-6 h-[50%]">
              <div className="flex justify-between items-center gap-6">
                <div className="text-7xl xl:text-8xl leading-none font-primary font-semibold text-transparent text-outline">
                  {project.num}
                </div>
                <div className="flex gap-3 items-center">
                  {project.live && (
                    <Link href={project.live} target="_blank">
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="w-[56px] h-[56px] rounded-sm border border-silver/20 bg-transparent group flex items-center justify-center hover:bg-accent hover:border-accent hover:rotate-[45deg] transition-all duration-500">
                            <BsArrowUpRight className="text-white text-2xl group-hover:text-primary" />
                          </TooltipTrigger>
                          <TooltipContent>Live Demo</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Link>
                  )}
                  {project.github && (
                    <Link href={project.github} target="_blank">
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="w-[56px] h-[56px] rounded-sm border border-silver/20 bg-transparent group flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-500">
                            <BsGithub className="text-white text-2xl group-hover:text-primary" />
                          </TooltipTrigger>
                          <TooltipContent>Source Code</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Link>
                  )}
                </div>
              </div>
              <h2 className="text-3xl xl:text-4xl font-primary font-semibold leading-tight text-white">
                {project.title}
              </h2>
              <p className="text-white/60 leading-relaxed">
                {project.description}
              </p>
              <ul className="flex gap-2 flex-wrap w-full">
                {project.stack.map((stack, index) => (
                  <li
                    className="text-sm text-accent border border-accent/30 px-3 py-1 rounded-sm"
                    key={index}
                  >
                    {stack.name}
                  </li>
                ))}
              </ul>
              <div className="border-b border-silver/10 w-full"></div>
            </div>
          </div>
          <div className="w-full xl:w-[50%]">
            <Swiper
              onSwiper={setSwiperInstance}
              modules={[Navigation]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              className="xl:h-[520px] mb-12 relative"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => (
                <SwiperSlide key={index} className="w-full">
                  <div className="xl:h-[460px] h-[200px] relative group flex justify-center items-center bg-secondary/50 rounded-sm overflow-hidden">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-500"></div>

                    <div className="relative w-full h-full">
                      <Image
                        src={project.image}
                        fill
                        className="object-stretch"
                        alt={project.title}
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              <WorkSliderBtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)]  z-20 w-full justify-between"
                btnStyles="bg-transparent xl:hover:bg-accent-hover xl:hover:text-white text-accent rounded-full text-[34px] w-[44px] h-[44px] flex justify-center items-center transition-all"
                iconStyles="w-5 h-5"
                swiper={swiperInstance}
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
