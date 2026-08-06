"use client";
import { BsArrowDownRight } from "react-icons/bs";
import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    id: "01",
    title: "Web Development",
    description:
      "Building responsive, high-performance websites using modern technologies to deliver seamless experiences across all devices.",
    href: "/contact",
  },
  {
    id: "02",
    title: "UI/UX Design",
    description:
      "Designing intuitive interfaces that prioritize user engagement and elevate brand identity with precision.",
    href: "/contact",
  },
  {
    id: "03",
    title: "System Architecture",
    description:
      "Designing scalable, maintainable system architectures that handle complexity with elegance and efficiency.",
    href: "/contact",
  },
  {
    id: "04",
    title: "Custom Solutions",
    description:
      "Tailored web applications and business tools built around your unique workflows, integrations, and goals.",
    href: "/contact",
  },
];

const Services = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 1.5, duration: 0.6, ease: "easeOut" },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  delay: 1.6 + index * 0.1,
                  duration: 0.5,
                  ease: "easeOut",
                },
              }}
              className="flex flex-col justify-center gap-4 group"
            >
              <div className="w-full flex justify-between items-center">
                <div className="text-5xl font-primary font-semibold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                  {service.id}
                </div>
                <Link
                  href={service.href}
                  className="w-[60px] h-[60px] rounded-sm border border-silver/20 bg-transparent group-hover:bg-accent group-hover:border-accent flex items-center justify-center transition-all duration-500 hover:-rotate-45"
                >
                  <BsArrowDownRight className="text-white group-hover:text-primary text-2xl transition-colors duration-500" />
                </Link>
              </div>
              <h2 className="text-3xl xl:text-4xl font-primary font-semibold text-white group-hover:text-accent transition-all duration-500">
                {service.title}
              </h2>
              <p className="text-white/60 leading-relaxed">{service.description}</p>
              <div className="border-b border-silver/10 w-full mt-2"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

