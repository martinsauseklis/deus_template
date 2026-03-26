"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const featureStatements = [
  "DPD-ready UI blocks built for fast iteration.",
  "Motion-first microinteractions for confident handoffs.",
  "Accessible layouts with crisp typography scales.",
  "Shipment tracking surfaces with real-time clarity.",
  "Modular components tuned for scalability.",
  "Performance-focused experiences for every device.",
  "Brand-consistent visuals with bold red accents.",
  "Design system tokens aligned to build velocity.",
];

export default function Home() {
  const [activeStatement, setActiveStatement] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStatement((current) => (current + 1) % featureStatements.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="placeholder">
      <div className="placeholder__backdrop" aria-hidden="true">
        <div className="glow glow--one" />
        <div className="glow glow--two" />
        <div className="ring ring--one" />
        <div className="ring ring--two" />
      </div>
      <motion.div
        className="placeholder__card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        whileHover={{ y: -4, boxShadow: "0 28px 60px rgba(17, 17, 17, 0.18)" }}
      >
        <motion.div
          className="spinner"
          aria-hidden="true"
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, repeatType: "loop", duration: 1.2, ease: "linear" }}
          style={{ willChange: "transform" }}
        />
        <motion.h1 variants={itemVariants}>Frontends by DEUS AI</motion.h1>
        <motion.p variants={itemVariants}>UI development in progress</motion.p>
        <motion.div className="placeholder__feature" variants={itemVariants} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={featureStatements[activeStatement]}
              className="placeholder__feature-text"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {featureStatements[activeStatement]}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </main>
  );
}
