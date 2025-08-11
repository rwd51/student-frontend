import {
  GraduationCap,
  MapPin,
  FileText,
  Briefcase,
  Building2,
  DollarSign,
  FileSignature,
  CheckCircle,
  User,
  Home,
} from "lucide-react"

export interface StepConfig {
  id: number
  name: string
  path: string
  icon: any
  component: string
  isVisible: boolean
}

export const STEPS_CONFIG: StepConfig[] = [
  { id: 0, name: "Intro", path: "intro", icon: Home, component: "IntroStep", isVisible: false },
  { id: 1, name: "Welcome", path: "welcome", icon: User, component: "WelcomeStep", isVisible: false },
  { id: 2, name: "Education", path: "education", icon: GraduationCap, component: "EducationStep", isVisible: true },
  { id: 3, name: "Address", path: "address", icon: MapPin, component: "AddressStep", isVisible: true },
  { id: 4, name: "Job Experience", path: "job-experience", icon: Briefcase, component: "JobExperienceStep", isVisible: true },
  { id: 5, name: "Foreign University", path: "foreign-university", icon: Building2, component: "ForeignUniversityStep", isVisible: true },
  { id: 6, name: "Passport", path: "passport", icon: FileSignature, component: "PassportStep", isVisible: true },
  { id: 7, name: "Financer Info", path: "financer", icon: DollarSign, component: "FinancerStep", isVisible: true },
  { id: 8, name: "Financial Info", path: "financial", icon: FileText, component: "FinancialInfoStep", isVisible: true },
  { id: 9, name: "Signatures", path: "signatures", icon: CheckCircle, component: "SignaturesStep", isVisible: true },
  { id: 10, name: "Success", path: "success", icon: CheckCircle, component: "SuccessStep", isVisible: false },
]

// Helper functions
export const getStepById = (id: number): StepConfig | undefined => {
  return STEPS_CONFIG.find(step => step.id === id)
}

export const getStepByPath = (path: string): StepConfig | undefined => {
  return STEPS_CONFIG.find(step => step.path === path)
}

export const getVisibleSteps = (): StepConfig[] => {
  return STEPS_CONFIG.filter(step => step.isVisible)
}

export const getNextStepName = (currentStep: number): string => {
  const nextStep = STEPS_CONFIG.find(step => step.id === currentStep + 1)
  return nextStep?.name || 'Next Step'
}

// Get step numbers for specific steps
export const getStepNumber = (stepPath: string): number => {
  const step = getStepByPath(stepPath)
  return step?.id ?? -1
}

export const getSignaturesStepNumber = (): number => getStepNumber('signatures')
export const getFinancerStepNumber = (): number => getStepNumber('financer')
export const getFinancialStepNumber = (): number => getStepNumber('financial')
export const getPassportStepNumber = (): number => getStepNumber('passport')

// Create step maps for backward compatibility
export const stepMap: Record<string, number> = STEPS_CONFIG.reduce((acc, step) => {
  acc[step.path] = step.id
  return acc
}, {} as Record<string, number>)

export const reverseStepMap: Record<number, string> = STEPS_CONFIG.reduce((acc, step) => {
  acc[step.id] = step.path
  return acc
}, {} as Record<number, string>)

export const stepNames: Record<number, string> = STEPS_CONFIG.reduce((acc, step) => {
  acc[step.id] = step.name
  return acc
}, {} as Record<number, string>) 