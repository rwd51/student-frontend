import AgentApi from './api';

export interface OnboardingStepData {
  step: string;
  data: any;
  userId: number;
}

class OnboardingApi {
  // Generic method to save step data
  static async saveStepData(step: string, data: any) {
    const user =
      typeof window !== 'undefined'
        ? JSON.parse(localStorage.getItem('user') || '{}')
        : {};
    const userId = user.id;

    if (!userId) {
      throw new Error('User ID not found');
    }

    const payload: OnboardingStepData = {
      step,
      data,
      userId,
    };

    try {
      const response = await AgentApi.post(`/${step}/`, payload);
      return response.data;
    } catch (error) {
      console.error(`Error saving ${step} data:`, error);
      throw error;
    }
  }

  // Step-specific methods for better type safety and clarity
  static async saveIntroStep(data: any) {
    return this.saveStepData('intro', data);
  }

  static async saveWelcomeStep(data: any) {
    return this.saveStepData('welcome', data);
  }

  static async saveAddressStep(data: any) {
    return this.saveStepData('address', data);
  }

  static async saveEducationStep(data: any) {
    return this.saveStepData('educations', data);
  }

  static async saveUniversityStep(data: any) {
    return this.saveStepData('university', data);
  }

  static async saveForeignUniversityStep(data: any) {
    return this.saveStepData('foreign-university', data);
  }

  static async saveJobExperienceStep(data: any) {
    return this.saveStepData('job-experience', data);
  }

  static async saveFinancialInfoStep(data: any) {
    return this.saveStepData('financial-info', data);
  }

  static async saveFinancerStep(data: any) {
    return this.saveStepData('financer', data);
  }

  static async savePassportStep(data: any) {
    return this.saveStepData('passport', data);
  }

  static async saveSignaturesStep(data: any) {
    return this.saveStepData('signatures', data);
  }

  static async saveSuccessStep(data: any) {
    return this.saveStepData('success', data);
  }

  // Get step data
  static async getStepData(step: string) {
    const user =
      typeof window !== 'undefined'
        ? JSON.parse(localStorage.getItem('user') || '{}')
        : {};
    const userId = user.id;

    if (!userId) {
      throw new Error('User ID not found');
    }

    try {
      const response = await AgentApi.get(
        `/onboarding/${step}/?user_id=${userId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${step} data:`, error);
      throw error;
    }
  }

  // Get all onboarding progress
  static async getOnboardingProgress() {
    const user =
      typeof window !== 'undefined'
        ? JSON.parse(localStorage.getItem('user') || '{}')
        : {};
    const userId = user.id;

    if (!userId) {
      throw new Error('User ID not found');
    }

    try {
      const response = await AgentApi.get(
        `/onboarding/progress/?user_id=${userId}`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching onboarding progress:', error);
      throw error;
    }
  }
}

export default OnboardingApi;
