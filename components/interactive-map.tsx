"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart, Gamepad2, MessageCircle, Cake } from "lucide-react"

interface InteractiveMapProps {
  onNavigate: (page: "memories" | "quiz" | "messages" | "cake") => void
  currentProgress: number
}

type Location = "memories" | "quiz" | "messages" | "cake"

const locations = [
  {
    id: "memories" as Location,
    name: "Reveal Memories",
    icon: Heart,
    position: { x: 20, y: 30 },
    color: "from-pink-400 to-rose-500",
  },
  {
    id: "quiz" as Location,
    name: "Love Quiz",
    icon: Gamepad2,
    position: { x: 45, y: 50 },
    color: "from-purple-400 to-pink-500",
  },
  {
    id: "messages" as Location,
    name: "My Messages",
    icon: MessageCircle,
    position: { x: 70, y: 35 },
    color: "from-blue-400 to-purple-500",
  },
  {
    id: "cake" as Location,
    name: "Cake Surprise",
    icon: Cake,
    position: { x: 80, y: 65 },
    color: "from-orange-400 to-pink-500",
  },
]

export default function InteractiveMap({ onNavigate, currentProgress }: InteractiveMapProps) {
  const [birdPosition, setBirdPosition] = useState(
    currentProgress > 0 && currentProgress <= locations.length
      ? locations[currentProgress - 1].position
      : { x: 50, y: 10 },
  )
  const [isFlying, setIsFlying] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      flyToLocation(currentProgress)
    }, 1000)

    return () => clearTimeout(timer)
  }, [currentProgress])

  const flyToLocation = (index: number) => {
    if (index < locations.length) {
      setIsFlying(true)
      const target = locations[index]
      setBirdPosition({ x: target.position.x, y: target.position.y })

      setTimeout(() => {
        setIsFlying(false)
        onNavigate(target.id)
      }, 2500)
    }
  }

  const handleLocationClick = (index: number) => {
    if (index === currentProgress) {
      flyToLocation(index)
    }
  }

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-amber-100 to-transparent" />

      <svg
        className="absolute bottom-0 left-0 w-full h-64 opacity-20"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
      >
        <path d="M0,300 L0,200 L200,100 L400,180 L600,80 L800,160 L1000,120 L1200,200 L1200,300 Z" fill="#8B4513" />
        <path d="M0,300 L0,240 L150,180 L350,220 L550,140 L750,200 L950,170 L1200,240 L1200,300 Z" fill="#A0522D" />
      </svg>

      <div className="absolute bottom-32 left-[15%] opacity-40">
        <svg width="40" height="60" viewBox="0 0 40 60">
          <rect x="17" y="35" width="6" height="25" fill="#8B4513" />
          <circle cx="20" cy="25" r="15" fill="#228B22" />
        </svg>
      </div>
      <div className="absolute bottom-40 right-[20%] opacity-40">
        <svg width="35" height="55" viewBox="0 0 35 55">
          <rect x="15" y="30" width="5" height="25" fill="#8B4513" />
          <circle cx="17.5" cy="22" r="13" fill="#228B22" />
        </svg>
      </div>
      <div className="absolute top-[45%] left-[45%] opacity-40">
        <svg width="30" height="50" viewBox="0 0 30 50">
          <rect x="13" y="28" width="4" height="22" fill="#8B4513" />
          <circle cx="15" cy="20" r="12" fill="#228B22" />
        </svg>
      </div>

      <motion.div
        className="absolute top-10 left-10 opacity-60"
        animate={{ x: [0, 100, 0] }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        <svg width="120" height="60" viewBox="0 0 120 60">
          <ellipse cx="30" cy="35" rx="25" ry="20" fill="white" />
          <ellipse cx="55" cy="30" rx="30" ry="25" fill="white" />
          <ellipse cx="85" cy="35" rx="25" ry="20" fill="white" />
        </svg>
      </motion.div>
      <motion.div
        className="absolute top-32 right-20 opacity-50"
        animate={{ x: [0, -80, 0] }}
        transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        <svg width="140" height="70" viewBox="0 0 140 70">
          <ellipse cx="35" cy="40" rx="30" ry="25" fill="white" />
          <ellipse cx="70" cy="35" rx="35" ry="30" fill="white" />
          <ellipse cx="105" cy="40" rx="30" ry="25" fill="white" />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-8 left-1/2 -translate-x-1/2 z-10"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 text-center font-serif drop-shadow-lg">
          Your Birthday Journey
        </h1>
        <p className="text-center text-gray-600 mt-2 font-medium">Follow the bird to explore...</p>
      </motion.div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <defs>
          <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d946ef" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <filter id="roadGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background glow for road */}
        <path
          d={`
            M ${(locations[0].position.x * window.innerWidth) / 100} ${(locations[0].position.y * window.innerHeight) / 100}
            Q ${(((locations[0].position.x + locations[1].position.x) / 2) * window.innerWidth) / 100} ${((locations[0].position.y - 5) * window.innerHeight) / 100}
            ${(locations[1].position.x * window.innerWidth) / 100} ${(locations[1].position.y * window.innerHeight) / 100}
            Q ${(((locations[1].position.x + locations[2].position.x) / 2) * window.innerWidth) / 100} ${((locations[1].position.y - 10) * window.innerHeight) / 100}
            ${(locations[2].position.x * window.innerWidth) / 100} ${(locations[2].position.y * window.innerHeight) / 100}
            Q ${(((locations[2].position.x + locations[3].position.x) / 2) * window.innerWidth) / 100} ${(((locations[2].position.y + locations[3].position.y) / 2) * window.innerHeight) / 100}
            ${(locations[3].position.x * window.innerWidth) / 100} ${(locations[3].position.y * window.innerHeight) / 100}
          `}
          stroke="url(#roadGradient)"
          strokeWidth="12"
          fill="none"
          opacity="0.3"
          filter="url(#roadGlow)"
        />

        {/* Main road path */}
        <motion.path
          d={`
            M ${(locations[0].position.x * window.innerWidth) / 100} ${(locations[0].position.y * window.innerHeight) / 100}
            Q ${(((locations[0].position.x + locations[1].position.x) / 2) * window.innerWidth) / 100} ${((locations[0].position.y - 5) * window.innerHeight) / 100}
            ${(locations[1].position.x * window.innerWidth) / 100} ${(locations[1].position.y * window.innerHeight) / 100}
            Q ${(((locations[1].position.x + locations[2].position.x) / 2) * window.innerWidth) / 100} ${((locations[1].position.y - 10) * window.innerHeight) / 100}
            ${(locations[2].position.x * window.innerWidth) / 100} ${(locations[2].position.y * window.innerHeight) / 100}
            Q ${(((locations[2].position.x + locations[3].position.x) / 2) * window.innerWidth) / 100} ${(((locations[2].position.y + locations[3].position.y) / 2) * window.innerHeight) / 100}
            ${(locations[3].position.x * window.innerWidth) / 100} ${(locations[3].position.y * window.innerHeight) / 100}
          `}
          stroke="url(#roadGradient)"
          strokeWidth="8"
          fill="none"
          strokeDasharray="20,10"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Progress indicator on road */}
        <motion.path
          d={`
            M ${(locations[0].position.x * window.innerWidth) / 100} ${(locations[0].position.y * window.innerHeight) / 100}
            Q ${(((locations[0].position.x + locations[1].position.x) / 2) * window.innerWidth) / 100} ${((locations[0].position.y - 5) * window.innerHeight) / 100}
            ${(locations[1].position.x * window.innerWidth) / 100} ${(locations[1].position.y * window.innerHeight) / 100}
            Q ${(((locations[1].position.x + locations[2].position.x) / 2) * window.innerWidth) / 100} ${((locations[1].position.y - 10) * window.innerHeight) / 100}
            ${(locations[2].position.x * window.innerWidth) / 100} ${(locations[2].position.y * window.innerHeight) / 100}
            Q ${(((locations[2].position.x + locations[3].position.x) / 2) * window.innerWidth) / 100} ${(((locations[2].position.y + locations[3].position.y) / 2) * window.innerHeight) / 100}
            ${(locations[3].position.x * window.innerWidth) / 100} ${(locations[3].position.y * window.innerHeight) / 100}
          `}
          stroke="#10b981"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: currentProgress / locations.length }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </svg>

      {locations.map((location, index) => {
        const Icon = location.icon
        const isVisited = index < currentProgress
        const isCurrent = index === currentProgress
        const isLocked = index > currentProgress

        return (
          <motion.div
            key={location.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.2 }}
            className="absolute"
            style={{
              left: `${location.position.x}%`,
              top: `${location.position.y}%`,
              transform: "translate(-50%, -50%)",
              zIndex: 10,
            }}
          >
            <div className="relative">
              <motion.button
                onClick={() => handleLocationClick(index)}
                disabled={isLocked}
                className={`w-20 h-20 rounded-full bg-gradient-to-br ${location.color} shadow-xl flex items-center justify-center ${
                  isCurrent ? "ring-4 ring-white ring-offset-4 cursor-pointer" : ""
                } ${isLocked ? "opacity-50 cursor-not-allowed" : ""} ${isVisited ? "opacity-70" : ""}`}
                animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                whileHover={isCurrent ? { scale: 1.15 } : {}}
              >
                <Icon className="w-10 h-10 text-white" />
                {isVisited && (
                  <div className="absolute inset-0 flex items-center justify-center bg-green-500/80 rounded-full">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                {isLocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-500/80 rounded-full">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                )}
              </motion.button>

              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <p className="text-sm font-semibold text-gray-700 bg-white/80 px-3 py-1 rounded-full shadow">
                  {location.name}
                </p>
              </div>

              {isCurrent && (
                <>
                  <motion.div
                    className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full"
                    animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                  />
                  <motion.div
                    className="absolute -bottom-2 -left-2 w-3 h-3 bg-pink-400 rounded-full"
                    animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, delay: 0.3 }}
                  />
                </>
              )}
            </div>
          </motion.div>
        )
      })}

      <motion.div
        className="absolute z-20"
        animate={{
          left: `${birdPosition.x}%`,
          top: `${birdPosition.y}%`,
        }}
        transition={{ duration: 2.5, ease: [0.43, 0.13, 0.23, 0.96] }}
        style={{ transform: "translate(-50%, -50%)" }}
      >
        {/* Shadow */}
        <motion.div
          className="absolute top-20 left-1/2 -translate-x-1/2 w-16 h-8 bg-black/20 rounded-full blur-md"
          animate={isFlying ? { scale: [0.8, 1.2, 0.8], opacity: [0.2, 0.3, 0.2] } : { scale: 0.8, opacity: 0.2 }}
          transition={{ duration: 0.6, repeat: isFlying ? Number.POSITIVE_INFINITY : 0 }}
        />

        <motion.div
          animate={
            isFlying
              ? {
                  y: [-3, 3, -3],
                  rotate: [-3, 3, -3],
                }
              : {}
          }
          transition={{
            duration: 0.5,
            repeat: isFlying ? Number.POSITIVE_INFINITY : 0,
            ease: "easeInOut",
          }}
        >
          <svg width="90" height="90" viewBox="0 0 120 120" className="drop-shadow-2xl">
            <defs>
              <linearGradient id="mapBirdGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF6B9D" />
                <stop offset="50%" stopColor="#FF1493" />
                <stop offset="100%" stopColor="#C71585" />
              </linearGradient>
              <radialGradient id="mapWingGradient">
                <stop offset="0%" stopColor="#FF1493" />
                <stop offset="50%" stopColor="#C71585" />
                <stop offset="100%" stopColor="#8B1874" />
              </radialGradient>
              <filter id="mapSoftGlow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Body with shading */}
            <ellipse cx="60" cy="65" rx="18" ry="24" fill="url(#mapBirdGradient)" filter="url(#mapSoftGlow)" />
            <ellipse cx="62" cy="65" rx="4" ry="20" fill="#FF1493" opacity="0.3" />
            <ellipse cx="56" cy="65" rx="3" ry="18" fill="white" opacity="0.2" />

            {/* Head with shading */}
            <circle cx="60" cy="42" r="15" fill="url(#mapBirdGradient)" filter="url(#mapSoftGlow)" />
            <circle cx="62" cy="42" r="4" fill="#FF1493" opacity="0.3" />
            <circle cx="56" cy="42" r="3" fill="white" opacity="0.2" />

            {/* Eyes */}
            <circle cx="65" cy="40" r="4.5" fill="white" />
            <circle cx="66" cy="39" r="3" fill="black" />
            <circle cx="67.5" cy="37.5" r="1.2" fill="white" />

            {/* Beak */}
            <path d="M 75 42 L 85 42 L 75 47 Z" fill="#FFA500" />
            <path d="M 75 42 L 80 42 L 75 44.5 Z" fill="#FF8C00" />

            {/* Left Wing */}
            <motion.g
              animate={
                isFlying
                  ? {
                      rotate: [0, -30, 0],
                    }
                  : { rotate: [0, -15, 0] }
              }
              transition={{
                duration: isFlying ? 0.25 : 0.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "45px 60px" }}
            >
              <path
                d="M 45 60 Q 25 50 20 40 Q 18 45 22 50 Q 28 55 45 62 Z"
                fill="url(#mapWingGradient)"
                filter="url(#mapSoftGlow)"
              />
              <path d="M 45 60 Q 30 52 25 45" stroke="#8B1874" strokeWidth="2" fill="none" />
              <path d="M 43 58 Q 28 50 23 43" stroke="#8B1874" strokeWidth="1.5" fill="none" opacity="0.7" />
            </motion.g>

            {/* Right Wing */}
            <motion.g
              animate={
                isFlying
                  ? {
                      rotate: [0, 30, 0],
                    }
                  : { rotate: [0, 15, 0] }
              }
              transition={{
                duration: isFlying ? 0.25 : 0.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "75px 60px" }}
            >
              <path
                d="M 75 60 Q 95 50 100 40 Q 102 45 98 50 Q 92 55 75 62 Z"
                fill="url(#mapWingGradient)"
                filter="url(#mapSoftGlow)"
              />
              <path d="M 75 60 Q 90 52 95 45" stroke="#8B1874" strokeWidth="2" fill="none" />
              <path d="M 77 58 Q 92 50 97 43" stroke="#8B1874" strokeWidth="1.5" fill="none" opacity="0.7" />
            </motion.g>

            {/* Tail */}
            <path d="M 60 85 L 52 102 L 60 90 Z" fill="#FF1493" filter="url(#mapSoftGlow)" />
            <path d="M 60 85 L 60 102 L 60 90 Z" fill="#C71585" filter="url(#mapSoftGlow)" />
            <path d="M 60 85 L 68 102 L 60 90 Z" fill="#FF1493" filter="url(#mapSoftGlow)" />

            {/* Feet */}
            <path d="M 55 85 L 55 92 M 52 92 L 58 92" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" />
            <path d="M 65 85 L 65 92 M 62 92 L 68 92" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.div>

        {isFlying && (
          <>
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full"
                style={{
                  background: i % 3 === 0 ? "#fef08a" : i % 3 === 1 ? "#fbcfe8" : "#ddd6fe",
                }}
                initial={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                animate={{
                  scale: 0,
                  opacity: 0,
                  x: (Math.random() - 0.5) * 40,
                  y: (Math.random() - 0.5) * 40,
                }}
                transition={{
                  duration: 0.8,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.15,
                }}
              />
            ))}
          </>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="text-gray-700 bg-white/90 px-6 py-3 rounded-full shadow-lg font-medium border-2 border-pink-200">
          Watch the bird fly or click the glowing location ✨
        </p>
      </motion.div>
    </div>
  )
}
