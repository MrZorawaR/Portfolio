"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const Photo = () => {
  return (
    <div className="w-full h-full relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 1.5, duration: 0.8, ease: "easeOut" },
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { delay: 1.8, duration: 0.8, ease: "easeOut" },
          }}
          className="w-[298px] h-[298px] xl:w-[398px] xl:h-[398px] mix-blend-lighten absolute"
        >
          <Image
            src="/assets/nitish.png"
            priority
            quality={100}
            fill
            className="object-cover rounded-full overlay-blend-darken opacity-90"
            alt="Nitish Chaudhary"
          />
        </motion.div>

        <motion.svg
          className="w-[300px] xl:w-[406px] h-[300px] xl:h-[406px]"
          fill={"transparent"}
          viewBox={"0 0 506 506"}
          xmlns={"http://www.w3.org/2000/svg"}
        >
          <motion.circle
            cx={"253"}
            cy={"253"}
            r={"250"}
            stroke={"#D4AF37"}
            strokeWidth={"5"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            initial={{ strokeDasharray: "24 10 0 0", opacity: 0.7 }}
            animate={{
              strokeDasharray: ["15 150 25 25", "16 25 92 72", "4 250 22 22"],
              rotate: [0, 360],
            }}
            transition={{
              duration: 30,
              repeatType: "reverse",
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.svg>
      </motion.div>
    </div>
  );
};

export default Photo;

