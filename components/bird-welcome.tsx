"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface BirdWelcomeProps {
  onComplete: () => void
}

type ConversationStep =
  | "message-first"
  | "bird-enters"
  | "greeting"
  | "ask-name"
  | "thank-god"
  | "courier-question"
  | "bird-angry"
  | "bird-laughs"
  | "follow-me"
  | "complete"

export default function BirdWelcome({ onComplete }: BirdWelcomeProps) {
  const [step, setStep] = useState<ConversationStep>("message-first")
  const [displayedText, setDisplayedText] = useState("")
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [showButton, setShowButton] = useState(false)
  const [noClicked, setNoClicked] = useState(false)

  // Memoize conversations to prevent recreation on every render
  const conversations = useMemo(() => ({
    "message-first": "Psst... hey there! 👀",
    greeting: "Oh wonderful! Finally found you! 🎉",
    "ask-name": "Wait, let me check... You're Yashasvi, right?",
    "thank-god": "Perfect! Thank goodness I'm at the right place... Your address was quite tricky to find!",
    "courier-question": "I have a special delivery from Avinash waiting for you! Want to see what it is? 📦✨",
    "bird-angry": "Come on now, don't keep me waiting! Let's go see your surprise! 😤",
    "bird-laughs": "Haha, your loss if you don't want to see! 😂 But I'll give you another chance...",
    "follow-me": "Excellent choice! Now spread your wings and follow me into this magical adventure! ✨🌟",
  }), [])

  // Slower typing effect with useCallback
  const getTypingDelay = useCallback((char: string) => {
    if (char === '.' || char === '!' || char === '?') return 400  // Increased from 200
    if (char === ',' || char === ';') return 250                 // Increased from 100
    if (char === ' ') return 80                                  // Increased from 30
    return 60                                                    // Increased from 20
  }, [])


  useEffect(() => {
  console.log("BirdWelcome mounted")
 }, [])

  // Typing effect
  useEffect(() => {
    const textToDisplay = conversations[step as keyof typeof conversations] || ""
    
    if (textToDisplay && currentTextIndex < textToDisplay.length) {
      const char = textToDisplay[currentTextIndex]
      const delay = getTypingDelay(char)
      
      const timer = setTimeout(() => {
        setDisplayedText(textToDisplay.slice(0, currentTextIndex + 1))
        setCurrentTextIndex(currentTextIndex + 1)
      }, delay)
      return () => clearTimeout(timer)
    } else if (textToDisplay && currentTextIndex >= textToDisplay.length) {
      const timer = setTimeout(() => setShowButton(true), 1200)  // Increased from 800
      return () => clearTimeout(timer)
    }
  }, [currentTextIndex, step, conversations, getTypingDelay])

  // Reset text when step changes
  useEffect(() => {
    setDisplayedText("")
    setCurrentTextIndex(0)
    setShowButton(false)
  }, [step])

  // Auto-progress effects - combined and optimized
  useEffect(() => {
    let timer: NodeJS.Timeout

    if (step === "message-first") {
      timer = setTimeout(() => setStep("bird-enters"), 3500)     // Increased from 2500
    } else if (step === "bird-enters") {
      timer = setTimeout(() => setStep("greeting"), 2000)        // Increased from 1500
    } else if (step === "courier-question" && showButton && !noClicked) {
      timer = setTimeout(() => setStep("bird-laughs"), 8000)     // Increased from 6000
    }

    return () => clearTimeout(timer)
  }, [step, showButton, noClicked])

  // Event handlers with useCallback for performance
  const handleYesClick = useCallback(() => {
    if (step === "ask-name") {
      setStep("thank-god")
      setTimeout(() => setStep("courier-question"), 4000)       // Increased from 3000
    } else if (step === "bird-angry" || step === "bird-laughs") {
      setStep("follow-me")
      setTimeout(() => {
        setStep("complete")
        onComplete()
      }, 4000)                                                  // Increased from 3000
    }
  }, [step, onComplete])

  const handleNoClick = useCallback(() => {
    setNoClicked(true)
    setStep("bird-angry")
  }, [])

  const handleGreetingNext = useCallback(() => {
    setStep("ask-name")
  }, [])

  // Memoized static elements to prevent re-renders
  const StaticBackground = useMemo(() => (
    <>
      {/* Optimized starfield - reduced from 30 to 20 */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white opacity-40"
          style={{
            width: Math.random() * 1.5 + 0.5,
            height: Math.random() * 1.5 + 0.5,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Simplified moon */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 md:top-16 md:right-16 z-10">
        <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-yellow-100 to-yellow-200 shadow-[0_0_30px_10px_rgba(255,255,200,0.3)]" />
      </div>

      {/* Simplified clouds - fewer elements */}
      <div className="absolute top-10 left-4 opacity-15 sm:top-20 sm:left-10">
        <div className="w-8 h-4 sm:w-12 sm:h-6 bg-white rounded-full" />
      </div>
      <div className="absolute top-16 right-16 opacity-10 sm:top-32 sm:right-32">
        <div className="w-10 h-5 sm:w-16 sm:h-8 bg-white rounded-full" />
      </div>
    </>
  ), [])

  // Simplified window frame for mobile
  const WindowFrame = useMemo(() => (
    <div className="absolute inset-0 pointer-events-none z-20">
      <div className="absolute inset-2 sm:inset-4 md:inset-6 border-2 sm:border-4 md:border-6 border-amber-800/50 rounded-lg bg-transparent" />
      
      {/* Simplified cross bars for mobile */}
      <div className="absolute top-1/2 left-2 right-2 sm:left-4 sm:right-4 md:left-6 md:right-6 h-1 sm:h-2 md:h-4 bg-amber-700 -translate-y-1/2 rounded" />
      <div className="absolute left-1/2 top-2 bottom-2 sm:top-4 sm:bottom-4 md:top-6 md:bottom-6 w-1 sm:w-2 md:w-4 bg-amber-700 -translate-x-1/2 rounded" />
    </div>
  ), [])

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-slate-900 overflow-hidden flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 md:gap-12 px-2 sm:px-4 md:px-8">
      
      {StaticBackground}
      {WindowFrame}

      <AnimatePresence mode="wait">
        {step === "message-first" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute z-30 mx-4"
          >
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border-2 sm:border-4 border-blue-300">
              <p className="text-xl sm:text-2xl md:text-4xl font-bold text-gray-800 text-center leading-relaxed">
                {displayedText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="ml-1"
                >
                  |
                </motion.span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simplified bird character for mobile performance */}
      {step !== "message-first" && (
        <motion.div
          initial={{ x: -300, opacity: 0, rotate: -20 }}
          animate={
            step === "bird-enters"
              ? { x: 0, opacity: 1, rotate: 0 }
              : step === "bird-laughs"
                ? { rotate: [0, -8, 8, 0], y: [-10, 0, -10, 0], scale: [1, 1.05, 1] }
                : step === "bird-angry"
                  ? { rotate: [0, -5, 5, 0], scale: [1, 1.08, 1], x: [0, -2, 2, 0] }
                  : { x: 0, opacity: 1, rotate: 0 }
          }
          transition={{
            duration: step === "bird-enters" ? 2.0 : 1.0,           // Increased duration
            ease: "easeOut"
          }}
          className="relative z-10 flex-shrink-0 w-32 h-32 sm:w-48 sm:h-48 md:w-80 md:h-80"
        >
          {/* Simplified SVG bird for better mobile performance */}
          <svg width="100%" height="100%" viewBox="0 0 120 120" className="drop-shadow-xl">
            {/* Body */}
            <ellipse cx="60" cy="65" rx="18" ry="24" fill="#FF1493" />
            
            {/* Head */}
            <circle cx="60" cy="42" r="15" fill="#FF1493" />
            
            {/* Eye */}
            <circle cx="66" cy="38" r="4" fill="white" />
            <circle cx="67" cy="37" r="3" fill="black" />
            <circle cx="68" cy="36" r="1" fill="white" />
            
            {/* Beak */}
            <path d="M 75 40 L 85 42 L 75 46 Z" fill="#FFA500" />
            
            {/* Wings with simple animation */}
            <motion.path
              d="M 45 58 Q 25 48 20 35 Q 16 42 22 50 Q 35 58 45 62 Z"
              fill="#DC143C"
              animate={{ rotate: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}  // Slower wing animation
              style={{ transformOrigin: "42px 58px" }}
            />
            <motion.path
              d="M 75 58 Q 95 48 100 35 Q 104 42 98 50 Q 85 58 75 62 Z"
              fill="#DC143C"
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}  // Slower wing animation
              style={{ transformOrigin: "78px 58px" }}
            />
            
            {/* Tail */}
            <path d="M 60 85 L 50 105 L 60 90 Z" fill="#DC143C" />
            <path d="M 60 85 L 60 105 L 60 90 Z" fill="#B22222" />
            <path d="M 60 85 L 70 105 L 60 90 Z" fill="#DC143C" />
            
            {/* Feet */}
            <path d="M 52 85 L 52 95 M 48 95 L 56 95" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round" />
            <path d="M 68 85 L 68 95 M 64 95 L 72 95" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.div>
      )}

      {/* Mobile-optimized speech bubble */}
      <AnimatePresence mode="wait">
        {(step === "greeting" ||
          step === "ask-name" ||
          step === "thank-god" ||
          step === "courier-question" ||
          step === "bird-angry" ||
          step === "bird-laughs" ||
          step === "follow-me") && (
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.3, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.3, y: -20 }}
            transition={{ duration: 0.6, ease: "backOut" }}         // Slightly slower transition
            className="relative max-w-xs sm:max-w-md md:max-w-2xl flex-1 z-20 mx-2"
          >
            <div className="relative bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border-2 sm:border-4 border-blue-300">
              {/* Speech bubble tail - hidden on mobile for cleaner look */}
              <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-0 h-0 border-t-[20px] border-t-transparent border-b-[20px] border-b-transparent border-r-[20px] border-r-white" />

              <p className="text-base sm:text-xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-purple-800 bg-clip-text text-transparent text-center min-h-[60px] sm:min-h-[80px] md:min-h-[120px] flex items-center justify-center leading-relaxed">
                {displayedText}
                {currentTextIndex < (conversations[step as keyof typeof conversations]?.length || 0) && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1.0, repeat: Infinity }}  // Slower blinking cursor
                    className="ml-1 text-blue-500"
                  >
                    |
                  </motion.span>
                )}
              </p>

              {/* Mobile-optimized buttons */}
              <AnimatePresence>
                {showButton && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}                   // Slightly slower button appearance
                    className="mt-4 sm:mt-6 md:mt-8 flex gap-2 sm:gap-4 justify-center"
                  >
                    {step === "greeting" && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleGreetingNext}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 sm:px-6 md:px-10 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-xl rounded-full shadow-lg font-semibold touch-manipulation"
                      >
                        👋 Hello there!
                      </motion.button>
                    )}

                    {step === "ask-name" && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleYesClick}
                        className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-4 sm:px-6 md:px-10 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-xl rounded-full shadow-lg font-semibold touch-manipulation"
                      >
                        ✓ Yes, that&apos;s me!
                      </motion.button>
                    )}

                    {step === "courier-question" && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleNoClick}
                        className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 sm:px-6 md:px-10 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-xl rounded-full shadow-lg font-semibold touch-manipulation"
                      >
                        ✗ Maybe later...
                      </motion.button>
                    )}

                    {(step === "bird-angry" || step === "bird-laughs") && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleYesClick}
                        className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 sm:px-6 md:px-10 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-xl rounded-full shadow-lg font-semibold touch-manipulation"
                      >
                        ✨ Yes, let&apos;s go!
                      </motion.button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}