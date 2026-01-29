"use client";
import { useEffect } from "react";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import {
  useMotionTemplate,
  useMotionValue,
  motion,
  animate,
} from "motion/react";
import Image from "next/image";
import profilepic from "@/public/images/profile1.png";
import object1 from "@/public/images/obj1.png";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

const COLORS_TOP = ["#8A2BE2", "#9370DB", "#9932CC", "#800080"];

const Hero = () => {
  const color = useMotionValue(COLORS_TOP[0]);

  useEffect(() => {
    animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, []);

  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #000 50%, ${color})`;
  const border = useMotionTemplate`1px solid ${color}`;
  const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;

  return (
    <motion.section
      style={{ backgroundImage }}
      className="py-24 md:py-0 relative min-h-screen flex items-center justify-center text-white/80"
    >
      <div className="absolute z-0 inset-0">
        <Canvas>
          <Stars radius={50} count={500} factor={2} fade speed={2} />
        </Canvas>
      </div>

      <div className="z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center md:items-start"
        >
          <p className="bg-purple-400/40 mb-2 rounded-xl px-4 py-2 text-sm font-semibold border border-purple-700/40">
            Available for new projects
          </p>
          <p className="text-4xl md:text-5xl font-bold">Hi, I am</p>
          <p className="bg-gradient-to-r from-white to-purple-400 bg-clip-text text-4xl md:text-6xl text-transparent font-bold ">
            John Doe
          </p>
          <p className="mt-4 max-w-[200px] md:max-w-[400px] text-base text-center md:text-start">
            Frontend Developer based in Australia, with over 3 years of
            experience.
          </p>
          <div className="mt-6 flex flex-col md:flex-row gap-6">
            <motion.button
              style={{ border, boxShadow }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-3 py-2 rounded-full text-sm"
            >
              <FiDownload className="text-lg" />
              Download CV
            </motion.button>
            <motion.button
              onClick={() =>
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-3 py-2 rounded-full text-sm border border-white/30"
            >
              View Projects
              <FiArrowRight />
            </motion.button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className=""
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl opacity-40"
            style={{
              background: `radial-gradient(circle, ${COLORS_TOP[0]}, transparent 70%)`,
            }}
          />
          <div className="z-10 relative bg-gradient-to-b from-gray-900 to black rounded-full shadow-xl border border-gray-200/30">
            <Image
              src={profilepic}
              alt="Profile Picture"
              width={300}
              className="rounded-full"
            />
            <motion.div
              animate={{ y: [0, -5, -0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-full"
            >
              Developer
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
