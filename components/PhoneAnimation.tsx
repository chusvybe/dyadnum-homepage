"use client";

import { motion, Variants, useInView } from "framer-motion";
import { useRef } from "react";

const cardVariants: Variants = {
  hidden: {
    x: 200, // Reduced from 300 for mobile so it doesn't cause horizontal scroll
    opacity: 0,
    scale: 0.95,
  },
  visible: (custom: any) => ({
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      delay: custom?.delay ?? 0,
    },
  }),
};

const phoneContainer: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", duration: 0.8 },
  },
};

export default function PhoneAnimation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

  // We use an array of objects but define 'top' as a percentage
  // so it scales perfectly regardless of the phone height.
  const cards = [
    { src: "/ani6.png", top: "83%", z: 10, delay: 0.05 },
    { src: "/ani5.png", top: "77%", z: 20, delay: 0.1 },
    { src: "/ani4.png", top: "71%", z: 30, delay: 0.15 },
    { src: "/ani3.png", top: "65%", z: 40, delay: 0.2 },
    { src: "/ani2.png", top: "59%", z: 50, delay: 0.25 },
    { src: "/up-card.png", top: "23%", z: 60, delay: 0.3 },
  ];

  return (
    <div ref={ref} className="flex items-center justify-center min-h-screen bg-[#050505] overflow-hidden skew-x-12">
      {/* Responsive Container: 
         Mobile: w-[300px] h-[450px]
         Desktop: w-[402px] h-[874px] 
      */}
      {isInView && (
        <motion.div
          variants={phoneContainer}
          initial="hidden"
          whileInView="visible"
          className="relative w-[300px] h-[450px] md:w-[402px] md:h-[874px] skew-x-12 transition-all duration-500"
          style={{
            willChange: "transform",
            transformStyle: "preserve-3d",
            transform: "translateZ(0)"
          }}
        >
          {/* Main Phone Image */}
          <img
            src="/phone.png"
            className="absolute inset-0 w-full h-full object-contain z-10"
            alt="Phone"
          />

          {/* The Card Images Container */}
          <div className="absolute inset-0 z-20">
            {cards.map((c) => (
              <motion.img
                key={c.src}
                variants={cardVariants}
                custom={{ delay: c.delay }}
                src={c.src}
                alt={c.src}
                className="absolute left-[200px] md:left-[250px] -translate-x-1/2 w-[85%] object-contain shadow-2xl"
                style={{
                  top: c.top,
                  zIndex: c.z,
                  willChange: "transform",
                  transformStyle: "preserve-3d",
                  transform: "translateZ(0)"
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
