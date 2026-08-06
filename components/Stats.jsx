"use client";
import CountUp from "react-countup";

const stats = [
  {
    num: 2,
    text: "Years of Experience",
  },
  {
    num: 10,
    text: "Projects Completed",
  },
  {
    num: 20,
    text: "Technologies Mastered",
  },
  {
    num: 500,
    text: "Code Commits",
  },
  {
    num: 150,
    text: "LeetCode Solutions",
  },
];

const Stats = () => {
  return (
    <div className="pt-8 pb-12 xl:pt-4 xl:pb-0">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-8 max-w-[90vw] mx-auto xl:max-w-none justify-center xl:justify-start">
          {stats.map((stat, index) => (
            <div
              className="flex-1 min-w-[140px] flex flex-col gap-2 items-center xl:items-start"
              key={index}
            >
              <div className="flex items-baseline gap-1">
                <CountUp
                  end={stat.num}
                  duration={4}
                  delay={1.5}
                  className="text-4xl xl:text-5xl font-primary font-semibold text-accent"
                />
                <span className="text-2xl font-primary text-accent">+</span>
              </div>
              <p className="text-white/60 text-sm uppercase tracking-wider">
                {stat.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;

