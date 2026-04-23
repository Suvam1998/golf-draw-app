"use client"

import { motion } from "framer-motion"
import confetti from "canvas-confetti"
import { useEffect } from "react"

export default function DrawReveal({ numbers }: any) {
  useEffect(() => {
    confetti()
  }, [])

  return (
    <div className="flex gap-4">
      {numbers.map((num: number, i: number) => (
        <motion.div
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.5 }}
          className="text-3xl bg-black text-white p-4 rounded-full"
        >
          {num}
        </motion.div>
      ))}
    </div>
  )
}