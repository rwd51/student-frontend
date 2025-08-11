'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { isAuthenticated, handleLogout } from '@/lib/auth';
import LandingPage from '@/components/landing-page';
import IntroStep from '@/components/intro-step';
import WelcomeStep from '@/components/welcome-step';
import EducationStep from '@/components/education-step';
import AddressStep from '@/components/address-step';
import JobExperienceStep from '@/components/job-experience-step';
import { ForeignUniversityStep } from '@/components/foreign-university-step';
import { FinancerStep } from '@/components/financer-step';
import { FinancialInfoStep } from '@/components/financial-info-step';
import { SignaturesStep } from '@/components/signatures-step';
import PassportStep from '@/components/passport-step';
import SuccessStep from '@/components/success-step';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';
import { stepMap, reverseStepMap, getNextStepName } from '@/lib/step-config';

const initialEducationData = {
  id: null as number | null | undefined,
  institution_name: '',
  degree_title: '',
  field_of_study: '',
  start_date: '',
  end_date: '',
  files_id: null as number | null | undefined,
  certificates: null as File | null,
  language_test_results: null as File | null,
};

const initialAddressData = {
  id: null as number | null | undefined,
  country: '',
  address_line_1: '',
  address_line_2: '',
  city: '',
  division: '',
  district: '',
  thana: '',
  state: '',
  postal_code: '',
};

const initialPassportData = {
  id: null as number | null | undefined,
  files_id: null as number | null | undefined,
  passport_image: null as File | null,
  passport_issue_place: '',
  passport_number: '',
  passport_issue_date: '',
  passport_expiry_date: '',
};

const initialJobExperienceData = {
  id: null as number | null | undefined,
  has_job_experience: null as boolean | null,
  job_position: '',
  organization: '',
  location: '',
  employment_type: '',
  responsibilities: '',
  start_date: '',
  end_date: null as string | null,
  is_current: false,
};

export default function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const step = searchParams.get('step');
  const userData = useAtomValue(myProfileAtom);
  // Add a loading state to prevent rendering before sync
  const [isInitialized, setIsInitialized] = useState(false);
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  const [currentStep, setCurrentStep] = useLocalStorage('onboarding-step', 0);
  const [completedSteps, setCompletedSteps] = useLocalStorage<number[]>(
    'completed-steps',
    []
  );
  const [educationData, setEducationData] = useLocalStorage(
    'education-data',
    initialEducationData
  );
  const [addressData, setAddressData] = useLocalStorage(
    'address-data',
    initialAddressData
  );
  const [passportData, setPassportData] = useLocalStorage(
    'passport-data',
    initialPassportData
  );
  const [jobExperienceData, setJobExperienceData] = useLocalStorage(
    'job-experience-data',
    initialJobExperienceData
  );

  // Check authentication status
  useEffect(() => {
    const checkAuth = () => {
      const authenticated = isAuthenticated();
      setIsAuthChecked(true);

      // If not authenticated and not on auth callback page, show landing page
      if (!authenticated && !window.location.pathname.includes('/auth/')) {
        setIsInitialized(true);
        return;
      }

      // If authenticated, initialize onboarding flow
      if (authenticated) {
        initializeOnboarding();
      }
    };

    checkAuth();
  }, []);

  // Initialize and sync URL with current step (only for authenticated users)
  const initializeOnboarding = () => {
    console.log(
      'Initializing onboarding - URL step:',
      step,
      'Current step:',
      currentStep
    );

    if (step && stepMap.hasOwnProperty(step)) {
      // URL has a valid step, sync currentStep with it
      const urlStepNumber = stepMap[step];
      console.log('URL step found:', step, '->', urlStepNumber);
      if (urlStepNumber !== currentStep) {
        setCurrentStep(urlStepNumber);
      }
    } else if (!step) {
      // No URL step parameter
      if (currentStep === 0) {
        // First time user or reset - stay on intro, no URL needed
        console.log('First time user - staying on intro');
      } else {
        // User has progress, sync URL with their current step
        const stepName = reverseStepMap[currentStep];
        if (stepName) {
          console.log(
            'Syncing URL with saved progress:',
            currentStep,
            '->',
            stepName
          );
          router.replace(`/?step=${stepName}`);
        }
      }
    } else {
      // Invalid step in URL, redirect to intro
      console.log('Invalid step in URL:', step, '- redirecting to intro');
      setCurrentStep(0);
      router.replace('/');
    }

    setIsInitialized(true);
  };

  const nextStep = () => {
    const newStep = currentStep + 1;
    console.log(`Moving from step ${currentStep} to step ${newStep}`);

    // Mark current step as completed
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }

    setCurrentStep(newStep);

    const stepName = reverseStepMap[newStep];
    if (stepName) {
      console.log(`Navigating to step: ${stepName}`);
      router.push(`/?step=${stepName}`);
    }
  };

  const goToStep = (targetStep: number) => {
    console.log('Going to step:', targetStep);
    setCurrentStep(targetStep);
    const stepName = reverseStepMap[targetStep];
    if (stepName) {
      router.push(`/?step=${stepName}`);
    }
  };

  const updateEducationData = (data: Partial<typeof educationData>) => {
    setEducationData((prev) => ({ ...prev, ...data }));
  };

  const updateAddressData = (data: Partial<typeof addressData>) => {
    setAddressData((prev) => ({ ...prev, ...data }));
  };

  const updatePassportData = (data: Partial<typeof passportData>) => {
    setPassportData((prev) => ({ ...prev, ...data }));
  };

  const updateJobExperienceData = (data: Partial<typeof jobExperienceData>) => {
    setJobExperienceData((prev) => ({ ...prev, ...data }));
  };

  const resetProgress = () => {
    console.log('Resetting progress');

    setCurrentStep(0);
    setCompletedSteps([]);
    setEducationData(initialEducationData);
    setAddressData(initialAddressData);
    setPassportData(initialPassportData);
    setJobExperienceData(initialJobExperienceData);

    // Clear localStorage
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }

    router.push('/');
  };

  // Show loading while checking auth
  if (!isAuthChecked) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center'>
        <div className='text-white text-lg'>Loading...</div>
      </div>
    );
  }

  // Show landing page for unauthenticated users
  if (!isAuthenticated()) {
    return <LandingPage />;
  }

  // Don't render onboarding until we've synchronized the state
  if (!isInitialized) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center'>
        <div className='text-white text-lg'>Loading...</div>
      </div>
    );
  }

  // Debug info
  console.log('Rendering step:', currentStep, 'URL step:', step);

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden'>
      {/* Header with Logout Button */}
      <div className='fixed top-4 right-4 z-50 flex gap-2'>
        <Button
          onClick={handleLogout}
          variant='outline'
          size='sm'
          className='bg-slate-800/80 backdrop-blur-sm border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white'
        >
          Logout
        </Button>

        {/* Reset Button - Only show after intro */}
        {currentStep > 0 && (
          <Button
            onClick={resetProgress}
            variant='outline'
            size='sm'
            className='bg-slate-800/80 backdrop-blur-sm border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white'
          >
            <RotateCcw className='w-4 h-4 mr-2' />
            Start Over
          </Button>
        )}
      </div>

      <AnimatePresence mode='wait'>
        {currentStep === 0 && <IntroStep key='intro' onContinue={nextStep} />}
        {currentStep === 1 && (
          <WelcomeStep key='welcome' onContinue={nextStep} />
        )}
        {currentStep === 2 && (
          <EducationStep
            key='education'
            data={educationData}
            onUpdate={updateEducationData}
            onContinue={nextStep}
            onStepChange={goToStep}
            completedSteps={completedSteps}
            continueButtonText={`Continue to ${getNextStepName(currentStep)}`}
            currentStep={currentStep}
          />
        )}
        {currentStep === 3 && (
          <AddressStep
            key='address'
            data={addressData}
            onUpdate={updateAddressData}
            onContinue={nextStep}
            onStepChange={goToStep}
            completedSteps={completedSteps}
            continueButtonText={`Continue to ${getNextStepName(currentStep)}`}
            currentStep={currentStep}
          />
        )}
        {currentStep === 4 && (
          <JobExperienceStep
            key='job-experience'
            data={jobExperienceData}
            onUpdate={updateJobExperienceData}
            onContinue={nextStep}
            onStepChange={goToStep}
            completedSteps={completedSteps}
            continueButtonText={`Continue to ${getNextStepName(currentStep)}`}
            currentStep={currentStep}
          />
        )}
        {currentStep === 5 && (
          <ForeignUniversityStep
            key='foreign-university'
            onNext={nextStep}
            onBack={() => goToStep(4)}
            onStepChange={goToStep}
            completedSteps={completedSteps}
            continueButtonText={`Continue to ${getNextStepName(currentStep)}`}
            currentStep={currentStep}
          />
        )}
        {currentStep === 6 && (
          <PassportStep
            key='passport'
            data={passportData}
            onUpdate={updatePassportData}
            onContinue={nextStep}
            onStepChange={goToStep}
            completedSteps={completedSteps}
            continueButtonText={`Continue to ${getNextStepName(currentStep)}`}
            currentStep={currentStep}
          />
        )}
        {currentStep === 7 && (
          <FinancerStep
            key='financer'
            onNext={nextStep}
            onBack={() => goToStep(6)}
            onStepChange={goToStep}
            completedSteps={completedSteps}
            continueButtonText={`Continue to ${getNextStepName(currentStep)}`}
            currentStep={currentStep}
          />
        )}
        {currentStep === 8 && (
          <FinancialInfoStep
            key='financial'
            onNext={nextStep}
            onBack={() => goToStep(7)}
            onStepChange={goToStep}
            completedSteps={completedSteps}
            continueButtonText={`Continue to ${getNextStepName(currentStep)}`}
            currentStep={currentStep}
          />
        )}
        {currentStep === 9 && (
          <SignaturesStep
            key='signatures'
            onNext={nextStep}
            onBack={() => goToStep(8)}
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepChange={goToStep}
          />
        )}
        {currentStep === 10 && (
          <SuccessStep
            key='success'
            universityData={educationData}
            passportData={passportData}
            addressData={addressData}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
