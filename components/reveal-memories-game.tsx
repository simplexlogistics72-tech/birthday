"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Memory {
  id: number
  image: string
  message: string
}

const memories: Memory[] = [
  {
    id: 1,
    image: "/converse.jpg",
    message: "Remember when we were meeting in converse our first kiss out moments and that starting aur tera vo ors spill toh bhuliyo mtt",
  },
  {
    id: 2,
    image: "/3year.jpg",
    message: "Remeber this celebration we did watch terko psnd nhi ayi alg baat but yeh shirt jo choti ho chuki firvi mere pass hai ",
  },
  {
    id: 3,
    image: "/firsttime.jpg",
    message: "Yeh small talk kitne bache lag rhe aur mai toh kya btau but yaad yeh bnd hogya tha hmm kitna sochte the kash khula ho yeh and our moments in 1 day yha kitni speical thi",
  },
  {
    id: 4,
    image: "/pacific.jpg",
    message: "Our mall spot kitna sab dekha hai hmne yha ldai vi kri hai ghumna yhi pe ake terko pick krne ana teri moustache achi lag rhi ismai",
  },
  {
    id: 5,
    image: "/scooty.jpg",
    message: "one fo the best photo hmri lagti meri yeh vali and yaad yha kitna sab kiya hai mene sath ghumna scooty ride krna and all .",
  },
]

interface FlyingImage {
  id: number
  memory: Memory
  x: number
  y: number
}

export default function RevealMemoriesGame({ onComplete }: { onComplete: () => void }) {
  const [flyingImages, setFlyingImages] = useState<FlyingImage[]>([])
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null)
  const [caughtCount, setCaughtCount] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)

  useEffect(() => {
  console.log("MessagesPage mounted")
}, [])

  // Auto-start game after a brief delay
  useEffect(() => {
    const timer = setTimeout(() => setGameStarted(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!gameStarted) return

    // Spawn flying images at slower intervals for easier catching
    const interval = setInterval(() => {
      spawnImage()
    }, 2500) // Slower spawning - easier to manage

    return () => clearInterval(interval)
  }, [gameStarted])

  const spawnImage = useCallback(() => {
    const randomMemory = memories[Math.floor(Math.random() * memories.length)]

    const newImage: FlyingImage = {
      id: Date.now(),
      memory: randomMemory,
      x: Math.random() * 60 + 20, // Keep more centered
      y: -10,
    }

    setFlyingImages((prev) => [...prev, newImage])

    // Remove image after longer time - gives more chance to catch
    setTimeout(() => {
      setFlyingImages((prev) => prev.filter((img) => img.id !== newImage.id))
    }, 10000) // Much longer duration
  }, [])

  const handleImageClick = useCallback((image: FlyingImage) => {
    setSelectedMemory(image.memory)
    setCaughtCount((prev) => prev + 1)
    setFlyingImages((prev) => prev.filter((img) => img.id !== image.id))
  }, [])

  const closeMemory = useCallback(() => {
    setSelectedMemory(null)
  }, [])

  // Minimal background particles for performance
  const BackgroundParticles = useMemo(() => (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-20"
          style={{
            width: 6,
            height: 6,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `hsl(${Math.random() * 60 + 300}, 70%, 80%)`,
          }}
        />
      ))}
    </>
  ), [])

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100 overflow-hidden">
      
      {/* Minimal background particles */}
      {BackgroundParticles}

      {/* Simple header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 z-10 text-center px-4"
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-600 mb-2">
          Catch Our Memories! ✨
        </h1>
        
        <p className="text-sm sm:text-base text-gray-700 mb-2">
          Tap the floating photos! 📸
        </p>
        
        <div className="inline-flex items-center gap-2 bg-white/90 rounded-full px-4 py-2 shadow-lg">
          <Heart className="w-4 h-4 text-pink-500" />
          <span className="text-sm font-semibold text-gray-700">
            Caught: {caughtCount}
          </span>
        </div>
      </motion.div>

      {/* Much larger, slower flying images */}
      <AnimatePresence>
        {flyingImages.map((image) => (
          <motion.div
            key={image.id}
            initial={{ 
              x: `${image.x}vw`, 
              y: "-20vh", 
              opacity: 0, 
              scale: 0 
            }}
            animate={{
              x: `${image.x + (Math.random() - 0.5) * 10}vw`, // Less horizontal movement
              y: "120vh",
              opacity: 1,
              scale: 1,
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ 
              duration: 8, // Much slower fall - easier to catch
              ease: "linear" // Consistent speed
            }}
            className="absolute cursor-pointer z-20"
            onClick={() => handleImageClick(image)}
            whileTap={{ scale: 0.9 }}
          >
            {/* Much larger touch target */}
            <motion.div 
              className="relative p-4 sm:p-6" // Larger touch area
              whileHover={{ scale: 1.05 }}
              animate={{ 
                boxShadow: [
                  "0 0 30px rgba(255, 192, 203, 0.5)",
                  "0 0 50px rgba(147, 51, 234, 0.6)",
                  "0 0 30px rgba(255, 192, 203, 0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {/* Large image container */}
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80">
                <img 
                  src={image.memory.image} 
                  alt="Memory" 
                  className="w-full h-full object-cover"
                />
                
                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-3xl ring-4 ring-pink-400/50 animate-pulse" />
              </div>

              {/* Tap indicator */}
              <motion.div
                className="absolute -top-2 -right-2 bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold shadow-lg"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 1, 
                  repeat: Infinity 
                }}
              >
                TAP
              </motion.div>

              {/* Simple sparkle effects */}
              <motion.div
                className="absolute -top-3 -left-3 w-4 h-4 bg-yellow-400 rounded-full"
                animate={{ 
                  scale: [0, 1.5, 0], 
                  opacity: [0, 1, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  delay: 0.5
                }}
              />
              
              <motion.div
                className="absolute -bottom-3 -right-3 w-3 h-3 bg-pink-400 rounded-full"
                animate={{ 
                  scale: [0, 1.3, 0], 
                  opacity: [0, 1, 0] 
                }}
                transition={{ 
                  duration: 1.8, 
                  repeat: Infinity,
                  delay: 1
                }}
              />
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Simple memory popup */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={closeMemory}
          >
            <motion.div
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 50 }}
              transition={{ type: "spring", damping: 20 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-pink-600">
                  Memory Unlocked! 💕
                </h3>
                <button
                  onClick={closeMemory}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Large image */}
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg">
                <img
                  src={selectedMemory.image}
                  alt="Memory"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Message */}
              <p className="text-gray-700 text-center mb-6 font-medium leading-relaxed">
                {selectedMemory.message}
              </p>

              {/* Close button */}
              <Button
                onClick={closeMemory}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-semibold py-3 rounded-2xl"
              >
                Keep Playing! ✨
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simple continue button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2"
      >
        <Button
          onClick={onComplete}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-full shadow-lg"
        >
          <Heart className="w-4 h-4 mr-2" />
          Continue to Love Quiz 💝
        </Button>
      </motion.div>

      {/* Simple progress indicator */}
      <div className="absolute top-20 sm:top-24 right-4 bg-white/90 rounded-full p-3 shadow-lg">
        <div className="text-sm font-semibold text-purple-600 text-center">
          <div>Goal: 5</div>
          <div className={`font-bold ${caughtCount >= 5 ? 'text-green-500' : 'text-pink-500'}`}>
            {caughtCount}/5
          </div>
        </div>
      </div>
    </div>
  )
}