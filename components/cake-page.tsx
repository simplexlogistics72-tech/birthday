"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Confetti from "react-confetti"
import { useWindowSize } from "@/hooks/use-window-size"
import { Gift, Heart, Star, Sparkles, Cake, PartyPopper } from "lucide-react"

export default function CakePage() {
  const [isBlown, setIsBlown] = useState(false)
  const [showSurprise, setShowSurprise] = useState(false)
  const [balloonsPop, setBalloonsPop] = useState(false)
  const { width, height } = useWindowSize()

  const handleBlowCandles = () => {
    setIsBlown(true)
    // Trigger surprise after confetti
    setTimeout(() => setShowSurprise(true), 2000)
    // Pop balloons after surprise
    setTimeout(() => setBalloonsPop(true), 4000)
  }

  // Memoized floating elements for better performance
  const FloatingBalloons = useMemo(() => (
    <>
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          initial={{ 
            x: Math.random() * (width || 1200), 
            y: (height || 800) + 100,
            scale: 0.5 + Math.random() * 0.5
          }}
          animate={{ 
            y: balloonsPop ? (height || 800) + 200 : -100,
            x: (Math.random() - 0.5) * 200 + (Math.random() * (width || 1200)),
            rotate: balloonsPop ? [0, 720] : [0, 10, -10, 0],
            scale: balloonsPop ? 0 : 0.5 + Math.random() * 0.5
          }}
          transition={{ 
            duration: balloonsPop ? 1 : 8 + Math.random() * 4,
            repeat: balloonsPop ? 0 : Infinity,
            delay: i * 0.3,
            ease: balloonsPop ? "easeIn" : "easeInOut"
          }}
        >
          <div className={`w-8 h-10 sm:w-12 sm:h-14 rounded-full shadow-lg ${
            ['bg-red-400', 'bg-blue-400', 'bg-yellow-400', 'bg-green-400', 'bg-purple-400', 'bg-pink-400'][i % 6]
          }`}>
            {/* Balloon string */}
            <div className="w-0.5 h-16 bg-gray-600 mx-auto" />
          </div>
        </motion.div>
      ))}
    </>
  ), [width, height, balloonsPop])

  const PartyElements = useMemo(() => (
    <>
      {/* Disco ball effect */}
      <motion.div
        className="absolute top-8 right-8 w-16 h-16 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full opacity-30"
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ 
          rotate: { duration: 3, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity },
          opacity: { duration: 1.5, repeat: Infinity }
        }}
      />

      {/* Sparkle effects */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: 360,
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 2 + Math.random(),
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        >
          <Sparkles className="w-4 h-4 text-yellow-400" />
        </motion.div>
      ))}
    </>
  ), [])

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 via-pink-800 to-rose-700 relative overflow-hidden p-4">
      
      {/* Enhanced confetti */}
      {isBlown && (
        <Confetti 
          width={width} 
          height={height} 
          recycle={false} 
          numberOfPieces={800}
          colors={['#ff6b9d', '#c44569', '#f8b500', '#4834d4', '#be2edd', '#0abde3']}
          gravity={0.3}
        />
      )}

      {/* Floating balloons */}
      {FloatingBalloons}

      {/* Party elements */}
      {PartyElements}

      {/* Gradient orbs for atmosphere */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.2, 0.4],
          x: [0, -40, 0],
          y: [0, 20, 0]
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <AnimatePresence mode="wait">
        {!isBlown ? (
          <motion.div
            key="cake"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -50 }}
            className="text-center relative z-10"
          >
            {/* Enhanced title with party effects */}
            <motion.div className="relative mb-8">
              <motion.h2
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 font-serif relative z-10"
                animate={{ 
                  y: [0, -10, 0],
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ 
                  y: { duration: 2, repeat: Infinity },
                  backgroundPosition: { duration: 3, repeat: Infinity }
                }}
              >
                Make a Wish! 
              </motion.h2>
              
              {/* Floating cake emoji */}
              <motion.div
                className="inline-block ml-4"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Cake className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-300 inline" />
              </motion.div>
            </motion.div>

            {/* Enhanced 3D Cake with more details */}
            <div className="relative mb-8">
              <motion.div
                className="relative w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[28rem] mx-auto"
                style={{ perspective: "1200px" }}
                animate={{ rotateY: [0, 8, 0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                {/* Enhanced cake layers with frosting */}
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-20 bg-gradient-to-br from-pink-300 via-pink-400 to-pink-500 rounded-2xl shadow-2xl border-4 border-pink-200"
                  style={{ transform: "translateZ(0px)" }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {/* Frosting drips */}
                  <div className="absolute -top-2 left-4 w-6 h-4 bg-white rounded-full opacity-80" />
                  <div className="absolute -top-2 right-8 w-4 h-3 bg-white rounded-full opacity-80" />
                  <div className="absolute -top-1 left-1/2 w-5 h-3 bg-white rounded-full opacity-80" />
                </motion.div>
                
                <motion.div
                  className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-20 bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600 rounded-2xl shadow-2xl border-4 border-pink-300"
                  style={{ transform: "translateZ(25px)" }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  <div className="absolute -top-2 left-6 w-5 h-3 bg-white rounded-full opacity-80" />
                  <div className="absolute -top-2 right-6 w-4 h-3 bg-white rounded-full opacity-80" />
                </motion.div>
                
                <motion.div
                  className="absolute bottom-32 left-1/2 -translate-x-1/2 w-40 h-20 bg-gradient-to-br from-pink-500 via-pink-600 to-rose-600 rounded-2xl shadow-2xl border-4 border-pink-400"
                  style={{ transform: "translateZ(50px)" }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <div className="absolute -top-2 left-4 w-4 h-3 bg-white rounded-full opacity-80" />
                  <div className="absolute -top-2 right-4 w-3 h-2 bg-white rounded-full opacity-80" />
                </motion.div>

                {/* Enhanced candles with better flames */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute top-16 left-1/2 w-3 h-16 bg-gradient-to-b from-yellow-200 via-yellow-300 to-yellow-500 rounded-full shadow-lg border border-yellow-400"
                    style={{
                      left: `${50 + (i - 2) * 12}%`,
                      transform: "translateX(-50%)",
                    }}
                    animate={{ scaleY: [1, 1.05, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
                  >
                    {/* Enhanced flame with glow effect */}
                    <motion.div
                      className="absolute -top-8 left-1/2 -translate-x-1/2 w-5 h-8"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.9, 1, 0.9],
                      }}
                      transition={{ duration: 0.4, repeat: Infinity }}
                    >
                      <div className="w-full h-full bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full" />
                      <div className="absolute inset-0 bg-gradient-to-t from-red-500 via-orange-400 to-yellow-300 rounded-full blur-sm opacity-60" />
                    </motion.div>

                    {/* Candle wax drip */}
                    <motion.div
                      className="absolute top-2 left-1/2 w-1 h-6 bg-yellow-300 rounded-full -translate-x-1/2 opacity-70"
                      animate={{ height: [24, 28, 24] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    />
                  </motion.div>
                ))}

                {/* Enhanced decorations with more variety */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-52 flex justify-around">
                  {[
                    { icon: Heart, color: "text-red-400" },
                    { icon: Star, color: "text-yellow-400" },
                    { icon: Sparkles, color: "text-purple-400" },
                    { icon: Gift, color: "text-green-400" },
                    { icon: PartyPopper, color: "text-blue-400" }
                  ].map(({ icon: Icon, color }, i) => (
                    <motion.div
                      key={i}
                      className={`${color}`}
                      animate={{ 
                        rotate: [0, 15, -15, 0],
                        scale: [1, 1.2, 1],
                        y: [0, -5, 0]
                      }}
                      transition={{ 
                        duration: 2.5, 
                        repeat: Infinity, 
                        delay: i * 0.3 
                      }}
                    >
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                    </motion.div>
                  ))}
                </div>

                {/* Cake base platform */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-64 h-6 bg-gradient-to-r from-amber-700 to-amber-800 rounded-full shadow-xl opacity-80" />
              </motion.div>
            </div>

            {/* Enhanced blow button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={handleBlowCandles}
                size="lg"
                className="text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 hover:from-yellow-500 hover:via-pink-600 hover:to-purple-700 text-white font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 border-2 border-white/20"
              >
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mr-2"
                >
                  🌬️
                </motion.span>
                Blow Out the Candles
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="ml-2"
                >
                  ✨
                </motion.span>
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="message"
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", duration: 1.5, damping: 12 }}
            className="text-center relative z-10"
          >
            {/* Enhanced birthday message */}
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 font-serif"
              animate={{ 
                scale: [1, 1.05, 1],
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ 
                scale: { duration: 2, repeat: Infinity },
                backgroundPosition: { duration: 4, repeat: Infinity }
              }}
            >
              Happy Birthday! 
              <motion.span
                animate={{ rotate: [0, 20, -20, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block ml-4"
              >
                🎉
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-2xl md:text-3xl text-pink-100 mb-8 font-serif"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              You make every day magical 
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="inline-block ml-2"
              >
                ✨
              </motion.span>
            </motion.p>

            <motion.div
              className="max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <p className="text-lg sm:text-xl md:text-2xl text-pink-200 leading-relaxed font-medium">
                Thank you for being the most amazing person in my life. Here's to many more adventures, laughs, and
                memories together! 
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="inline-block ml-2"
                >
                  ❤️
                </motion.span>
              </p>
            </motion.div>

            {/* Surprise message */}
            <AnimatePresence>
              {showSurprise && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="bg-gradient-to-r from-yellow-400/20 to-pink-400/20 backdrop-blur-sm rounded-3xl p-6 border border-white/20 mb-8"
                >
                  <motion.h3
                    className="text-2xl sm:text-3xl font-bold text-yellow-300 mb-4"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🎁 Special Birthday Surprise! 🎁
                  </motion.h3>
                  <p className="text-lg text-pink-100">
                    Your wish is about to come true... always be happy yashu and jldi se thik hoja bss
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      🌟
                    </motion.span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Enhanced floating celebration elements */}
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute pointer-events-none"
                initial={{
                  x: (width || 1200) / 2,
                  y: (height || 800) / 2,
                  scale: 0,
                }}
                animate={{
                  x: Math.random() * (width || 1200),
                  y: Math.random() * (height || 800),
                  scale: [0, 1, 0],
                  rotate: 360,
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
              >
                <span className="text-2xl sm:text-4xl">
                  {["❤️", "💕", "💖", "✨", "🌟", "🎊", "🎈", "🎁", "🦋", "🌈"][Math.floor(Math.random() * 10)]}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}