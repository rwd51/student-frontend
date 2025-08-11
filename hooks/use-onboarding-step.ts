import { useState } from 'react';
import OnboardingApi from '@/lib/onboardingApi';

export interface UseOnboardingStepOptions {
  step: string;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

export function useOnboardingStep({
  step,
  onSuccess,
  onError,
}: UseOnboardingStepOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveStepData = async (data: any) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await OnboardingApi.saveStepData(step, data);
      onSuccess?.(result);
      return result;
    } catch (err: any) {
      const errorMessage = err.message || `Failed to save ${step} data`;
      setError(errorMessage);
      onError?.(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const getStepData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await OnboardingApi.getStepData(step);
      onSuccess?.(result);
      return result;
    } catch (err: any) {
      const errorMessage = err.message || `Failed to fetch ${step} data`;
      setError(errorMessage);
      onError?.(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    saveStepData,
    getStepData,
    isLoading,
    error,
    clearError: () => setError(null),
  };
}

// Step-specific hooks for better type safety
export function useIntroStep() {
  return useOnboardingStep({ step: 'intro' });
}

export function useWelcomeStep() {
  return useOnboardingStep({ step: 'welcome' });
}

export function useAddressStep() {
  return useOnboardingStep({ step: 'address' });
}

export function useEducationStep() {
  return useOnboardingStep({ step: 'education' });
}

export function useUniversityStep() {
  return useOnboardingStep({ step: 'university' });
}

export function useForeignUniversityStep() {
  return useOnboardingStep({ step: 'foreign-university' });
}

export function useJobExperienceStep() {
  return useOnboardingStep({ step: 'job-experience' });
}

export function useFinancialInfoStep() {
  return useOnboardingStep({ step: 'financial-info' });
}

export function useFinancerStep() {
  return useOnboardingStep({ step: 'financer' });
}

export function usePassportStep() {
  return useOnboardingStep({ step: 'passport' });
}

export function useSignaturesStep() {
  return useOnboardingStep({ step: 'signatures' });
}

export function useSuccessStep() {
  return useOnboardingStep({ step: 'success' });
}
