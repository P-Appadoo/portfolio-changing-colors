"use client";

import { FaReact, FaNodeJs } from "react-icons/fa";
import {
  SiTypescript,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
} from "react-icons/si";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  animate,
} from "motion/react";
import { useEffect } from "react";

const COLORS_TOP = ["#8A2BE2", "#9370DB", "#9932CC", "#800080"];

const stackItems = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#000000",
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Framer",
    icon: SiFramer,
    color: "#0055FF",
  },
];

const Stack = () => {
  const color = useMotionValue(COLORS_TOP[0]);

  useEffect(() => {
    animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, []);

  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 100%, #000 50%, ${color})`;

  return (
    <motion.section
      style={{ backgroundImage }}
      className="py-32 px-4 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-[1200px] mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl text-center font-bold mb-16"
        >
          Tech <span className="text-purple-300">Stack</span>
        </motion.h2>

        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
          {stackItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="p-6 rounded-xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300 group"
            >
              <div className="flex items-center text-center flex-col">
                <div className="relative mb-4">
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/40 to-blue-500/40 rounded-xl blur-xl
                                  group-hover:border-purple-500/50 transition-colors duration-300"
                  />
                  <div className="relative p-4 rounded-xl bg-gray-900/50 border border-gray-800 group-hover:border-purple-500/50 transition-colors duration-300">
                    <item.icon
                      className="w-12 h-12"
                      style={{ color: item.color }}
                    />
                  </div>
                </div>

                <h3 className="text-xl font-semibold">{item.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Stack;
