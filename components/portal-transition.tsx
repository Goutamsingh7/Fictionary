"use client"

import { motion } from "framer-motion"

export function PortalTransition() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Portal rings */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border-2 border-cyan-500/50"
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{
            width: [0, 500 + i * 100],
            height: [0, 500 + i * 100],
            opacity: [0, 0.5, 0],
            borderColor: ["rgba(0,255,255,0.5)", "rgba(180,0,255,0.5)"],
          }}
          transition={{
            duration: 1,
            delay: i * 0.1,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Center glow */}
      <motion.div
        className="w-4 h-4 bg-cyan-400 rounded-full"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 2, 0] }}
        transition={{ duration: 1 }}
        style={{
          boxShadow: "0 0 60px 30px rgba(0,255,255,0.5), 0 0 100px 60px rgba(180,0,255,0.3)",
        }}
      />

      {/* Loading text */}
      <motion.p
        className="absolute bottom-1/3 text-cyan-400 text-xl tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1 }}
      >
        ENTERING MULTIVERSE...
      </motion.p>
    </motion.div>
  )
}
