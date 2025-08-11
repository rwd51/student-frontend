"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, Search, GraduationCap, FileText } from "lucide-react"

interface UniversityData {
  institution_name: string
  degree_title: string
  field_of_study: string
  start_date: string
  end_date: string
}

interface UniversityStepProps {
  data: UniversityData
  onUpdate: (data: Partial<UniversityData>) => void
  onContinue: () => void
}

const TOP_BANGLADESHI_UNIVERSITIES = [
  "University of Dhaka",
  "Bangladesh University of Engineering and Technology (BUET)",
  "Chittagong University",
  "Rajshahi University",
  "Jahangirnagar University",
  "North South University",
  "Independent University Bangladesh",
  "BRAC University",
]

const POPULAR_DEGREES = [
  "Bachelor of Science",
  "Bachelor of Arts",
  "Bachelor of Business Administration",
  "Master of Science",
  "Master of Arts",
  "Master of Business Administration",
]

const POPULAR_FIELDS = [
  "Computer Science & Engineering",
  "Business Administration",
  "Electrical & Electronic Engineering",
  "Economics",
  "English Literature",
  "Mathematics",
  "Physics",
  "Chemistry",
]

export default function UniversityStep({ data, onUpdate, onContinue }: UniversityStepProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [searchTerm, setSearchTerm] = useState("")

  const currentYear = new Date().getFullYear()
  const RECENT_YEARS = Array.from({ length: 6 }, (_, i) => (currentYear - i).toString())

  const questions = [
    {
      key: "institution_name" as keyof UniversityData,
      title: "Which university did you attend in Bangladesh?",
      placeholder: "Search for your university...",
      suggestions: TOP_BANGLADESHI_UNIVERSITIES,
    },
    {
      key: "degree_title" as keyof UniversityData,
      title: "What degree did you earn?",
      placeholder: "e.g., Bachelor of Science",
      suggestions: POPULAR_DEGREES,
    },
    {
      key: "field_of_study" as keyof UniversityData,
      title: "What was your field of study?",
      placeholder: "e.g., Computer Science & Engineering",
      suggestions: POPULAR_FIELDS,
    },
    {
      key: "start_date" as keyof UniversityData,
      title: "When did you start?",
      placeholder: "YYYY",
      suggestions: RECENT_YEARS,
    },
    {
      key: "end_date" as keyof UniversityData,
      title: "When did you graduate?",
      placeholder: "YYYY",
      suggestions: RECENT_YEARS,
    },
  ]

  const currentQ = questions[currentQuestion]
  const filteredSuggestions = searchTerm
    ? currentQ.suggestions
        .filter((suggestion) => suggestion.toLowerCase().includes(searchTerm.toLowerCase()))
        .slice(0, 4)
    : currentQ.suggestions.slice(0, 4)

  const handleInputChange = (value: string) => {
    setSearchTerm(value)
    onUpdate({ [currentQ.key]: value })
  }

  const handleSuggestionClick = (suggestion: string) => {
    onUpdate({ [currentQ.key]: suggestion })
    setSearchTerm(suggestion)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      const nextIndex = currentQuestion + 1
      setCurrentQuestion(nextIndex)
      setSearchTerm(data[questions[nextIndex].key] || "")
    } else {
      onContinue()
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      const prevIndex = currentQuestion - 1
      setCurrentQuestion(prevIndex)
      setSearchTerm(data[questions[prevIndex].key] || "")
    }
  }

  const steps = [
    { name: "Education", icon: GraduationCap, active: true },
    { name: "Passport", icon: FileText, active: false },
  ]

  useEffect(() => {
    setSearchTerm(data[currentQ.key] || "")
  }, [currentQuestion, data, currentQ.key])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Top Progress Bar */}
      <div className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          className="h-2 bg-gradient-to-r from-green-500 to-blue-500"
          transition={{ duration: 0.5 }}
        />
        <div className="px-8 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Education Information</h2>
            <span className="text-slate-300 text-sm">
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>
        </div>
      </div>

      <div className="flex h-screen">
        {/* Left Sidebar - Steps Progress */}
        <div className="w-80 bg-slate-800/50 backdrop-blur-sm border-r border-slate-700 p-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-6">Profile Steps</h3>
            {steps.map((step, index) => (
              <motion.div
                key={step.name}
                className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                  step.active
                    ? "bg-green-500/20 border border-green-500/30 text-green-400"
                    : "bg-slate-700/30 text-slate-400"
                }`}
              >
                <step.icon className="w-6 h-6" />
                <span className="font-medium">{step.name}</span>
                {step.active && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto w-3 h-3 bg-green-500 rounded-full"
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Avatar */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="mt-12 flex justify-center"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden shadow-xl border-3 border-green-300">
              <div className="w-full h-full bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex items-center justify-center">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  style={{ transform: "scale(1.2)" }}
                >
                  <source src="/avatar.webm" type="video/webm" />
                </video>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Middle - Main Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-2xl mx-auto">
            {/* Back Button */}
            {currentQuestion > 0 && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={prevQuestion}
                className="mb-6 bg-slate-700/80 hover:bg-slate-600 text-white p-3 rounded-full transition-all duration-200 shadow-lg backdrop-blur-sm"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                {/* Question */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 shadow-xl"
                >
                  <h2 className="text-3xl font-bold text-white mb-6 leading-tight">{currentQ.title}</h2>

                  {/* Input Field */}
                  <div className="relative group mb-6">
                    <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 w-6 h-6 z-10" />
                    <Input
                      value={searchTerm}
                      onChange={(e) => handleInputChange(e.target.value)}
                      placeholder={currentQ.placeholder}
                      className="pl-14 h-16 text-xl bg-slate-800/80 backdrop-blur-sm border-2 border-slate-600 text-white placeholder:text-slate-400 focus:border-green-500 focus:ring-green-500/20 focus:bg-slate-800 rounded-xl transition-all duration-300 shadow-lg"
                      autoFocus
                    />
                  </div>

                  {/* Popular Choices - Limited to 4 */}
                  <div className="space-y-4">
                    <Label className="text-slate-300 text-lg font-semibold">
                      {searchTerm ? "Matching suggestions:" : "Popular choices:"}
                    </Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {filteredSuggestions.map((suggestion, index) => (
                        <motion.button
                          key={suggestion}
                          initial={{ opacity: 0, scale: 0.9, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className={`p-5 rounded-xl border-2 transition-all duration-300 text-left min-h-[70px] flex items-center shadow-lg ${
                            data[currentQ.key] === suggestion
                              ? "border-green-500 bg-green-500/15 text-green-400 shadow-green-500/25"
                              : "border-slate-600 bg-slate-800/60 text-slate-200 hover:border-slate-500 hover:bg-slate-700/60 backdrop-blur-sm"
                          }`}
                        >
                          <span className="font-semibold text-base leading-tight break-words">{suggestion}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Continue Button */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: data[currentQ.key] ? 1 : 0.5 }}
                  className="pt-4"
                >
                  <Button
                    onClick={nextQuestion}
                    disabled={!data[currentQ.key]}
                    size="lg"
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-5 rounded-xl text-xl shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {currentQuestion === questions.length - 1 ? "Continue to Passport" : "Continue"}
                    <motion.div
                      animate={{ x: data[currentQ.key] ? [0, 8, 0] : 0 }}
                      transition={{ duration: 1.5, repeat: data[currentQ.key] ? Number.POSITIVE_INFINITY : 0 }}
                      className="ml-3 text-xl"
                    >
                      →
                    </motion.div>
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Sidebar - Answered Questions */}
        <div className="w-96 bg-slate-800/50 backdrop-blur-sm border-l border-slate-700 p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Your Progress</h3>
            <span className="text-sm text-slate-400">{Object.values(data).filter(Boolean).length}/5 completed</span>
          </div>

          {/* Question Navigation */}
          <div className="space-y-3 mb-8">
            {questions.map((q, index) => (
              <motion.button
                key={q.key}
                onClick={() => {
                  if (data[q.key] || index <= currentQuestion) {
                    setCurrentQuestion(index)
                    setSearchTerm(data[q.key])
                  }
                }}
                disabled={!data[q.key] && index > currentQuestion}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                  index === currentQuestion
                    ? "border-green-500 bg-green-500/15 text-green-400"
                    : data[q.key]
                      ? "border-green-600/50 bg-green-600/10 text-green-300 hover:bg-green-600/20"
                      : index < currentQuestion
                        ? "border-slate-600 bg-slate-700/30 text-slate-400 hover:bg-slate-700/50"
                        : "border-slate-700 bg-slate-800/30 text-slate-500 cursor-not-allowed"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      data[q.key]
                        ? "bg-green-500 text-white"
                        : index === currentQuestion
                          ? "bg-blue-500 text-white"
                          : "bg-slate-600 text-slate-400"
                    }`}
                  >
                    {data[q.key] ? "✓" : index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{q.title.split("?")[0]}?</p>
                    {data[q.key] && <p className="text-xs opacity-75 truncate mt-1">{data[q.key]}</p>}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
