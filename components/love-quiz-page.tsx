"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface LoveQuizPageProps {
  onComplete: () => void;
}

interface Question {
  id: number;
  question: string;
  type: "text" | "image";
  options: { value: string; label: string; image?: string }[];
  correctAnswer: string;
}


export default function LoveQuizPage({ onComplete }: LoveQuizPageProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showNoCakePopup, setShowNoCakePopup] = useState(false);
  const [showSecondChancePopup, setShowSecondChancePopup] = useState(false);
  const [lovePercentage, setLovePercentage] = useState(50);
  useEffect(() => {
  console.log("MessagesPage mounted")
}, [])

  const questions: Question[] = [
    {
      id: 1,
      question: "Name the place where we went on date first time?",
      type: "text",
      options: [
        { value: "small-talk", label: "Small-Talk 💗" },
        { value: "school", label: "School 💙" },
        { value: "Converse", label: "Converse 💜" },
        { value: "Sunset", label: "Sunset Point ❤️" },
      ],
      correctAnswer: "small-talk",
    },
    {
      id: 2,
      question: "Which dress do I love the most?",
      type: "image",
      options: [
        {
          value: "dress1",
          label: "My Birthday",
          image: "/favdress.jpg",
        },
        { value: "dress2", label: "Shorts", image: "dress1.jpg" },
        { value: "dress3", label: "Saree", image: "/dress2.jpg" },
      ],
      correctAnswer: "dress1",
    },
    {
      id: 3,
      question: "What's my Fav thing about you ?",
      type: "text",
      options: [
        { value: "eyes", label: "Eyes 👀" },
        { value: "smile", label: "Smile 😄" },
        { value: "figure", label: "Figure 💃" },
        { value: "drama", label: "Drama 🎭" },
      ],
      correctAnswer: "figure",
    },
    {
      id: 4,
      question: "How many years more will you irritate me",
      type: "text",
      options: [
        { value: "1", label: "Always" },
        { value: "3", label: "Forever" },
        { value: "4", label: "In heaven too" },
        { value: "2", label: "How dare you think that" },
      ],
      correctAnswer: "2",
    },
  ];

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswer(value);
    const correct = value === currentQuestion.correctAnswer;

    setIsCorrect(correct);

    if (correct) {
      setLovePercentage((prev) => Math.min(100, prev + 15));
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);

      setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          setSelectedAnswer(null);
          setIsCorrect(null);
        } else {
          setTimeout(() => {
            onComplete();
          }, 1500);
        }
      }, 1500);
    } else {
      setLovePercentage((prev) => Math.max(0, prev - 10));
      setTimeout(() => {
        setShowNoCakePopup(true);
      }, 1000);
    }
  };

  const handleByeClick = () => {
    setShowNoCakePopup(false);
    setTimeout(() => {
      setShowSecondChancePopup(true);
    }, 300);
  };

  const handleTryAgain = () => {
    setShowSecondChancePopup(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center gradient-magical relative overflow-hidden p-4">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-10">
        <div className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <div className="flex items-center justify-between mb-1 px-2">
            <span className="text-sm font-semibold text-gray-700">
              Love Meter
            </span>
            <span className="text-sm font-bold text-pink-600">
              {lovePercentage}%
            </span>
          </div>
          <div className="relative h-6 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-pink-400 via-rose-500 to-red-500 rounded-full flex items-center justify-end pr-2"
              initial={{ width: "50%" }}
              animate={{ width: `${lovePercentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {lovePercentage > 20 && (
                <Heart className="w-4 h-4 text-white fill-white animate-heartbeat" />
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {showConfetti &&
        Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl"
            initial={{
              x: window.innerWidth / 2,
              y: window.innerHeight / 2,
              opacity: 1,
              scale: 0,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
              scale: 1,
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            {i % 2 === 0 ? "❤️" : "✨"}
          </motion.div>
        ))}

      <div className="max-w-2xl w-full mt-20">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <div className="flex gap-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentQuestionIndex
                      ? "bg-primary w-8"
                      : index < currentQuestionIndex
                      ? "bg-primary/50"
                      : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-card/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl"
          >
            <motion.h2
              className="text-2xl md:text-3xl font-bold mb-8 font-[family-name:var(--font-lora)] text-foreground text-balance"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {currentQuestion.question}
            </motion.h2>

            <div
              className={`grid gap-4 ${
                currentQuestion.type === "image"
                  ? "grid-cols-1 md:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={option.value}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  onClick={() => handleAnswerSelect(option.value)}
                  disabled={selectedAnswer !== null}
                  className={`relative overflow-hidden rounded-2xl transition-all ${
                    selectedAnswer === option.value
                      ? isCorrect
                        ? "ring-4 ring-green-500 scale-105"
                        : "ring-4 ring-red-500 animate-shake"
                      : "hover:scale-105 hover:shadow-xl"
                  } ${
                    selectedAnswer !== null && selectedAnswer !== option.value
                      ? "opacity-50"
                      : ""
                  }`}
                >
                  {currentQuestion.type === "image" ? (
                    <div className="relative">
                      <img
                        src={option.image || "/placeholder.svg"}
                        alt={option.label}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                        <span className="text-white font-semibold">
                          {option.label}
                        </span>
                      </div>
                      {selectedAnswer === option.value && isCorrect && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 flex items-center justify-center bg-green-500/20"
                        >
                          <Heart className="w-16 h-16 text-green-500 fill-green-500" />
                        </motion.div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-muted/50 hover:bg-muted p-4 md:p-6 text-left">
                      <span className="text-lg font-medium text-foreground">
                        {option.label}
                      </span>
                      {selectedAnswer === option.value && isCorrect && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        >
                          <Heart className="w-8 h-8 text-green-500 fill-green-500" />
                        </motion.div>
                      )}
                    </div>
                  )}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {isCorrect !== null && isCorrect && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 p-4 rounded-xl text-center font-semibold bg-green-500/20 text-green-700"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Perfect! You know me so well! 💕
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showNoCakePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                  className="text-6xl mb-4"
                >
                  🚫🎂
                </motion.div>
                <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-lora)] text-foreground">
                  No more cake for you!
                </h3>
                <p className="text-muted-foreground mb-6 text-lg">
                  Wrong answer! Time to say goodbye... 😢
                </p>
                <button
                  onClick={handleByeClick}
                  className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all hover:scale-105"
                >
                  Bye 👋
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSecondChancePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    duration: 0.5,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                  className="text-6xl mb-4"
                >
                  ✋😊
                </motion.div>
                <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-lora)] text-foreground">
                  Wait wait!
                </h3>
                <p className="text-muted-foreground mb-2 text-lg">
                  Here is your chance! 💕
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  I can't let you go without the cake... Try again! 🎂
                </p>
                <button
                  onClick={handleTryAgain}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg"
                >
                  Try Again! ❤️
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
