"use client"

import { motion } from "framer-motion"
import { getVisibleSteps } from "@/lib/step-config"

interface StepNavigationProps {
  currentStep: number
  completedSteps: number[]
  onStepClick: (step: number) => void
}

export function StepNavigation({ currentStep, completedSteps, onStepClick }: StepNavigationProps) {
  const steps = getVisibleSteps()

  return (
    <div className="w-80 bg-slate-800/50 backdrop-blur-sm border-r border-slate-700 p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white mb-6">Profile Steps</h3>
        {steps.map((step) => {
          const isActive = currentStep === step.id
          const isCompleted = completedSteps.includes(step.id)
          const isAccessible = isCompleted || step.id <= Math.max(currentStep, Math.max(...completedSteps, 0) + 1)

          return (
            <motion.button
              key={step.id}
              onClick={() => isAccessible && onStepClick(step.id)}
              disabled={!isAccessible}
              className={`w-full flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 text-left ${
                isActive
                  ? "bg-green-500/20 border border-green-500/30 text-green-400"
                  : isCompleted
                    ? "bg-green-600/20 border border-green-600/30 text-green-300 hover:bg-green-600/30 cursor-pointer"
                    : isAccessible
                      ? "bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 cursor-pointer"
                      : "bg-slate-800/30 text-slate-500 cursor-not-allowed"
              }`}
            >
              <step.icon className="w-6 h-6" />
              <span className="font-medium">{step.name}</span>
              {isCompleted && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto w-3 h-3 bg-green-600 rounded-full"
                />
              )}
              {isActive && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto w-3 h-3 bg-green-500 rounded-full"
                />
              )}
            </motion.button>
          )
        })}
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
  )
}
