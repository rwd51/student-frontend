import AgentApi from './api';

export interface JobExperienceData {
  id: number | null | undefined;
  job_position: string;
  organization: string;
  location: string;
  employment_type: string;
  responsibilities: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  user: number | null;
  completed: boolean;
  timestamp: string;
}

// API response interface
export interface JobExperienceApiResponse {
  id: number;
  job_position?: string;
  organization?: string;
  location?: string;
  employment_type?: string;
  responsibilities?: string;
  start_date?: string;
  end_date?: string;
  is_current?: boolean;
  user?: number;
  completed?: boolean;
  timestamp?: string;
}

export const getJobExperience = async () => {
  try {
    const response = await AgentApi.get(`/experiences/`);
    console.log('experience info: ', response?.data?.results);

    // Return first experience or null
    const experiences = response?.data?.results;
    if (experiences && experiences.length > 0) {
      return experiences[0] as JobExperienceApiResponse;
    }
    return null;
  } catch (error) {
    console.error('Failed to get job experience:', error);
    return null;
  }
};

export const postOrPatchJobExperience = async (
  data: JobExperienceData,
  id?: number | null | undefined
) => {
  try {
    if (id) {
      // Update existing job experience
      const response = await AgentApi.patch(`/experiences/${id}/`, data);
      return response;
    } else {
      // Create new job experience
      const response = await AgentApi.post('/experiences/', data);
      return response;
    }
  } catch (error) {
    console.error('Failed to save job experience:', error);
    throw error;
  }
};
