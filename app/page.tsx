"use client"

import { useEffect, useState } from "react"
import BirdWelcome from "@/components/bird-welcome"
import InteractiveMap from "@/components/interactive-map"
import RevealMemoriesGame from "@/components/reveal-memories-game"
import LoveQuizPage from "@/components/love-quiz-page"
import MessagesPage from "@/components/messages-page"
import CakePage from "@/components/cake-page"
import MusicPlayer from "@/components/music-player"
import ParticleBackground from "@/components/particle-background"


export default function Home() {

  const [currentPage, setCurrentPage] = useState<"welcome" | "map" | "memories" | "quiz" | "messages" | "cake">(
    "welcome",
  )
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showMiniMap, setShowMiniMap] = useState(false)
  const [currentProgress, setCurrentProgress] = useState(0)

  const navigateToPage = (page: "welcome" | "map" | "memories" | "quiz" | "messages" | "cake") => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentPage(page)
      setIsTransitioning(false)
      // Show mini map after leaving the main map
      if (page !== "welcome" && page !== "map") {
        setShowMiniMap(true)
      } else {
        setShowMiniMap(false)
      }
    }, 500)
  }

  const handleMiniMapClick = () => {
    navigateToPage("map")
  }

  const handleMemoriesComplete = () => {
    setCurrentProgress(1) // Move to quiz next
    navigateToPage("map")
  }

  const handleQuizComplete = () => {
    setCurrentProgress(2) // Move to messages next
    navigateToPage("map")
  }

  const handleMessagesComplete = () => {
    setCurrentProgress(3) // Move to cake next
    navigateToPage("map")
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <ParticleBackground />
      <MusicPlayer />

      {/* Mini Map in top-right corner */}
      {showMiniMap && currentPage !== "map" && (
        <button
          onClick={handleMiniMapClick}
          className="fixed top-4 right-4 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        >
          <div className="text-white text-xs font-bold">Map</div>
          <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
        </button>
      )}

      <div className={`transition-opacity duration-500 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
        {currentPage === "welcome" && <BirdWelcome onComplete={() => navigateToPage("map")} />}
        {currentPage === "map" && <InteractiveMap onNavigate={navigateToPage} currentProgress={currentProgress} />}
        {currentPage === "memories" && <RevealMemoriesGame onComplete={handleMemoriesComplete} />}
        {currentPage === "quiz" && <LoveQuizPage onComplete={handleQuizComplete} />}
        {currentPage === "messages" && <MessagesPage onComplete={handleMessagesComplete} />}
        {currentPage === "cake" && <CakePage />}
      </div>
    </main>
  )
}
