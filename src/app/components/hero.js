"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  const heading = "Jaigarh  Fort".split("");


  // Parent animation container
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  // Each letter animation
  const letterAnim = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/hero2.jpg"
          alt="Jaigarh Fort Background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-gray-200 text-lg md:text-2xl tracking-wide mb-4"
        >
          The Invincible Guardian of Jaipur
        </motion.p>

        {/* animated text */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-[#daa520] text-6xl md:text-[100px] lg:text-[160px] font-semibold tracking-wider flex justify-center"
        >
          {heading.map((char, index) => (
            <motion.span key={index} variants={letterAnim} className="inline-block">
              {char}
            </motion.span>
          ))}
        </motion.h1>
      </div>

      {/* Optional bottom gradient */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/60 to-transparent"></div>
    </section>
  );
}