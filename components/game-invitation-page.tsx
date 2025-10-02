"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sparkles, Heart } from "lucide-react"

interface GameInvitationPageProps {
  onStart: () => void
}

export default function GameInvitationPage({ onStart }: GameInvitationPageProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center gradient-warm relative overflow-hidden p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl relative z-10"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="inline-block mb-6"
        >
          <Sparkles className="w-16 h-16 text-accent" />
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 font-[family-name:var(--font-lora)] text-foreground text-balance">
          Ready for Your Surprise?
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-muted-foreground text-pretty">
          But first... let's play a little game! 🎮✨
        </p>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={onStart}
            size="lg"
            className="text-lg px-8 py-6 rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-xl transition-all duration-300"
          >
            <Heart className="mr-2 h-5 w-5" />
            Start the Game
          </Button>
        </motion.div>

        {/* Floating sparkles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0,
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: 360,
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          >
            ✨
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
