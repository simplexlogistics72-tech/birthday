"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

interface DoorPageProps {
  onComplete: () => void
}

export default function DoorPage({ onComplete }: DoorPageProps) {
  const [knockCount, setKnockCount] = useState(0)
  const [isOpening, setIsOpening] = useState(false)

  const handleDoorKnock = () => {
    if (knockCount < 2) {
      setKnockCount(knockCount + 1)
    } else {
      setIsOpening(true)
      setTimeout(() => {
        onComplete()
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center gradient-magical relative overflow-hidden">
      <motion.div
        key="door"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.2, opacity: 0 }}
        className="relative"
      >
        <div className="text-center mb-8">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-lora)] text-foreground"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Welcome, My Love
          </motion.h1>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Tap the door to enter... ({3 - knockCount} times)
          </motion.p>
        </div>

        <motion.div
          className="relative w-64 h-96 md:w-80 md:h-[500px] cursor-pointer"
          onClick={handleDoorKnock}
          animate={knockCount > 0 ? { x: [0, -5, 5, -5, 5, 0] } : {}}
          transition={{ duration: 0.5 }}
          style={{ perspective: "1000px" }}
        >
          {knockCount > 0 && (
            <motion.div
              className="absolute inset-0 rounded-lg"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.5, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 0.5 }}
              style={{
                boxShadow: "0 0 40px 10px rgba(251, 191, 36, 0.6)",
              }}
            />
          )}

          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg shadow-2xl"
            style={{ transformStyle: "preserve-3d" }}
            animate={isOpening ? { rotateY: -90 } : { rotateY: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <div className="absolute inset-4 border-4 border-amber-600 rounded-md" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border-2 border-amber-600 rounded-md" />

            <motion.div
              className="absolute right-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg"
              animate={{
                boxShadow: knockCount > 0 ? "0 0 20px rgba(251, 191, 36, 0.8)" : "0 4px 6px rgba(0,0,0,0.1)",
              }}
            />
          </motion.div>

          {isOpening && (
            <>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-200/50 to-yellow-300/70 rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              />
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 2],
                      rotate: i * 45,
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.1,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    <Sparkles className="w-8 h-8 text-yellow-400" />
                  </motion.div>
                ))}
              </motion.div>
            </>
          )}
        </motion.div>
      </motion.div>

      {/* Floating hearts background */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          initial={{
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
            y: typeof window !== "undefined" ? window.innerHeight + 50 : 1000,
            opacity: 0,
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 1, 0],
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 5,
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  )
}
