"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Heart, Book } from "lucide-react"

interface MessagesPageProps {
  onComplete: () => void
}

interface DiaryPage {
  id: number
  title: string
  content: string
  date: string
}

const diaryPages: DiaryPage[] = [
  {
    id: 1,
    title: "The Day We Went to First Date ",
    content:
      "I still remember the first time I saw you in Sec-6 when we decided to meet first time in small talk every wishes moment which i told uhh every thing which i wanted us to do ,it was not me who made it possible it was you when we shook hands you holded  my hands i was shy to even eye contact but you still were making eye contact holded my hands and we walked till cafe you sitting in my laps at first day and i was like not even preapred for it and still you were there and did that i  was like i fall for right girl. In small - talk when we were in seprate room alone me hugging you and all that silly momemnts of our were always best and i cant forget it never you making my wishes true ",
    date: "March,2021",
  },
  {
    id: 2,
    title: "Our first Video Call",
    content:
      "The most silly thing i have ever done and cant even forget like seriously we were not in realtionship .11th exam me on edge to be failed and asking you to teach physics and you teaching me and me like a silly idiot just not studying and glaring you and falling for you slowly slowly i remember you taught seriously for 2 hours approx and me an idiot not even studied for 20 mins just kept seeing your hands and you .It was funn and silly memeory to remember the moment when i decided lets talk a step further and try on her.",
    date: "Feb 2021",
  },
  {
    id: 3,
    title: "A Year Together",
    content:
      "I still remeber our 1st year togther shy you and unexperinced me we both were living happily but many things like you not like to be physical and me asking again and again yashvi  and your first cry when we kissed for first time, so many moments of us togther were good and bad both maybe in starting you were not serious me also a lil bit maybe you want that avinash right now who alwasy lisetned to you always saying sorry always ready to make up with you for every fight suprises i am not giving that maybe right now much bcz of studies but still i am the same one always there for uhhh but that avi was so much bad for mee seh rha tha teri bsss gundagardi kuch ni botla tha ab toh rukjaa beta nhi shu tera injustice.  ",
    date: "February 14, 2023",
  },
  {
    id: 4,
    title: "Happy Birthday, My Love",
    content:
      "Today is your special day, and I want you to know how much you mean to me. You bring joy, love, and magic into my life every single day. I'm so grateful to celebrate another year of your beautiful existence. I love you more than words can express! 💕",
    date: "Today",
  },
]

export default function MessagesPage({ onComplete }: MessagesPageProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState(0)

  const handleNextPage = () => {
    if (currentPage < diaryPages.length - 1) {
      setDirection(1)
      setCurrentPage(currentPage + 1)
    } else {
      onComplete()
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setDirection(-1)
      setCurrentPage(currentPage - 1)
    }
  }
  useEffect(() => {
  console.log("MessagesPage mounted")
}, [])

  // Memoized floating hearts for performance
  const FloatingHearts = useMemo(() => (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300/30 pointer-events-none"
          initial={{ y: "100vh", x: `${Math.random() * 100}vw`, rotate: 0 }}
          animate={{ y: "-10vh", rotate: 360 }}
          transition={{
            duration: Math.random() * 8 + 12,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
        >
          <Heart className="w-4 h-4 sm:w-6 sm:h-6 fill-current" />
        </motion.div>
      ))}
    </>
  ), [])

  // Simplified background blobs
  const BackgroundBlobs = useMemo(() => (
    <>
      <motion.div
        className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-pink-300/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-purple-300/20 rounded-full blur-3xl"
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.4, 0.2, 0.4],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />
    </>
  ), [])

  const variants = {
    enter: (direction: number) => ({
      rotateY: direction > 0 ? 45 : -45,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      rotateY: direction > 0 ? -45 : 45,
      opacity: 0,
      scale: 0.9,
    }),
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 relative overflow-hidden">
      
      {/* Optimized floating hearts */}
      {FloatingHearts}
      
      {/* Simplified background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {BackgroundBlobs}
      </div>

      {/* Enhanced mobile-friendly title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-4 sm:top-6 md:top-8 left-1/2 -translate-x-1/2 z-20 px-4"
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-2"
          >
            <Book className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 mx-auto" />
          </motion.div>
          
          <motion.h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-pink-600 font-serif leading-tight"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            My Messages for You
          </motion.h1>
          
          <motion.p 
            className="text-xs sm:text-sm text-amber-600/80 mt-1 font-medium"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Swipe or tap to read ✨
          </motion.p>
        </div>
      </motion.div>

      {/* Mobile-optimized diary book */}
      <div className="relative w-full max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-4xl mx-4 sm:mx-6 md:mx-8" style={{ perspective: "1000px" }}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              rotateY: { duration: 0.6, ease: "easeInOut" },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 },
            }}
            className="relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="bg-gradient-to-br from-amber-50 via-white to-orange-50 rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 lg:p-12 border-2 sm:border-4 border-amber-200/50 relative min-h-[400px] sm:min-h-[450px] md:min-h-[500px] flex flex-col backdrop-blur-sm"
              style={{
                boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.15), inset 0 1px 4px 0 rgba(255, 255, 255, 0.8)",
                transform: "translateZ(30px)",
              }}
              whileHover={{ 
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2), inset 0 1px 4px 0 rgba(255, 255, 255, 0.9)" 
              }}
            >
              {/* Subtle paper texture */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-amber-50/30 to-orange-50/30 rounded-xl sm:rounded-2xl pointer-events-none opacity-50" />

              {/* Mobile-friendly binding holes */}
              <div className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 flex flex-col gap-8 sm:gap-10 md:gap-12">
                {[1, 2, 3].map((i) => (
                  <motion.div 
                    key={i} 
                    className="w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-amber-300 to-amber-400 shadow-inner"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>

              {/* Enhanced content layout */}
              <div className="relative z-10 flex-1 flex flex-col ml-4 sm:ml-6 md:ml-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="flex-1"
                >
                  {/* Date with better mobile styling */}
                  <motion.div
                    className="flex items-center gap-2 mb-3 sm:mb-4"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <p className="text-xs sm:text-sm text-amber-600/80 font-medium tracking-wide">
                      {diaryPages[currentPage].date}
                    </p>
                  </motion.div>
                  
                  {/* Enhanced title */}
                  <motion.h2 
                    className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-amber-900 mb-4 sm:mb-5 md:mb-6 font-serif leading-tight"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4, type: "spring", damping: 20 }}
                  >
                    {diaryPages[currentPage].title}
                  </motion.h2>
                  
                  {/* Enhanced content with better mobile readability */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed sm:leading-loose font-medium">
                      {diaryPages[currentPage].content}
                    </p>
                  </motion.div>
                </motion.div>

                {/* Enhanced decorative hearts with stagger animation */}
                <motion.div 
                  className="mt-6 sm:mt-8 flex justify-center gap-1 sm:gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        delay: 0.8 + i * 0.1, 
                        type: "spring", 
                        damping: 15,
                        stiffness: 200
                      }}
                      whileHover={{ 
                        scale: 1.2, 
                        rotate: 15,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400 fill-pink-400" />
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Enhanced page number */}
              <motion.div 
                className="absolute bottom-3 sm:bottom-4 right-4 sm:right-6 md:right-8 text-xs sm:text-sm text-amber-600/70 font-medium bg-white/50 px-2 py-1 rounded-full backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                {currentPage + 1} / {diaryPages.length}
              </motion.div>

              {/* Enhanced corner fold effect */}
              <div
                className="absolute bottom-0 right-0 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-tl from-amber-200/60 to-transparent rounded-bl-2xl sm:rounded-bl-3xl opacity-60 pointer-events-none"
                style={{
                  clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
                }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Enhanced mobile-friendly navigation */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:px-4 pointer-events-none">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            className={`pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center transition-all border border-white/50 ${
              currentPage === 0 
                ? "opacity-30 cursor-not-allowed" 
                : "hover:bg-amber-50/90 hover:shadow-xl hover:border-amber-200"
            }`}
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNextPage}
            className="pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-amber-50/90 transition-all border border-white/50 hover:shadow-xl hover:border-amber-200"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
          </motion.button>
        </div>
      </div>

      {/* Enhanced progress indicator */}
      <motion.div 
        className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 bg-white/80 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg border border-white/50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        {diaryPages.map((_, index) => (
          <motion.div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentPage 
                ? "bg-amber-600 w-6 sm:w-8" 
                : "bg-amber-300 w-2"
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.1 + index * 0.05 }}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </motion.div>

      {/* Mobile swipe indicator */}
      <motion.div
        className="absolute bottom-16 sm:bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-2 text-amber-600/60 text-xs sm:text-sm bg-white/60 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ delay: 2, duration: 3, repeat: Infinity, repeatDelay: 5 }}
      >
        <motion.div
          animate={{ x: [-2, 2, -2] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ←
        </motion.div>
        <span className="font-medium">Swipe to navigate</span>
        <motion.div
          animate={{ x: [-2, 2, -2] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.div>
      </motion.div>
    </div>
  )
}