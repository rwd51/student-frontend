'use client';

import { useState, useEffect } from 'react';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';
import GenericStep from './generic-step';
import { StepNavigation } from '@/components/step-navigation';
import { motion } from 'framer-motion';
import { ChevronLeft, Briefcase } from 'lucide-react';
import {
  postOrPatchJobExperience,
  getJobExperience,
} from '@/lib/jobExperience';

interface JobExperienceData {
  id: number | null | undefined;
  has_job_experience: boolean | null;
  job_position: string;
  organization: string;
  location: string;
  employment_type: string;
  responsibilities: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
}

interface JobExperienceStepProps {
  data: JobExperienceData;
  onUpdate: (data: Partial<JobExperienceData>) => void;
  onContinue: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  currentStep: number;
}

const EMPLOYMENT_TYPES = [
  'Full-time',
  'Part-time',
  'Contract',
  'Freelance',
  'Internship',
  'Volunteer',
];

const POPULAR_ORGANIZATIONS = [
  'Grameenphone Ltd',
  'BRAC Bank Limited',
  'Dutch-Bangla Bank Limited',
  'Robi Axiata Limited',
  'Banglalink Digital Communications',
  'City Bank Limited',
  'Eastern Bank Limited',
  'IFIC Bank Limited',
  'Mutual Trust Bank Limited',
  'Prime Bank Limited',
  'Standard Chartered Bank',
  'HSBC Bangladesh',
  'Unilever Bangladesh Limited',
  'British American Tobacco Bangladesh',
  'Square Pharmaceuticals Ltd',
  'Beximco Pharmaceuticals Ltd',
  'ACI Limited',
  'Nestlé Bangladesh Limited',
  'Reckitt Benckiser (Bangladesh) Ltd',
  'Marico Bangladesh Limited',
  'Walton Hi-Tech Industries Ltd',
  'Summit Group',
  'BRAC',
  'Grameen Bank',
];

const POPULAR_POSITIONS = [
  'Software Engineer',
  'Senior Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Mobile App Developer',
  'UI/UX Designer',
  'Data Analyst',
  'Business Analyst',
  'Product Manager',
  'Project Manager',
  'Marketing Executive',
  'Sales Executive',
  'Account Executive',
  'Human Resources Executive',
  'Financial Analyst',
  'Accountant',
  'Customer Service Representative',
  'Content Writer',
  'Digital Marketing Specialist',
  'Operations Executive',
  'Quality Assurance Engineer',
  'Database Administrator',
  'System Administrator',
  'Network Engineer',
  'Research Assistant',
  'Teaching Assistant',
  'Trainee Officer',
  'Management Trainee',
  'Junior Consultant',
];

const POPULAR_LOCATIONS = [
  'Dhaka',
  'Chittagong',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Sylhet',
  'Rangpur',
  'Mymensingh',
  'Remote',
  'International',
];

const RECENT_YEARS = Array.from({ length: 20 }, (_, i) => {
  const year = new Date().getFullYear() - i;
  return year.toString();
});

export default function JobExperienceStep({
  data,
  onUpdate,
  onContinue,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  currentStep,
}: JobExperienceStepProps) {
  const userProfile = useAtomValue(myProfileAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Load existing job experience data on mount
  useEffect(() => {
    const loadExistingJobData = async () => {
      if (isDataLoaded) return;

      try {
        const existingJob = await getJobExperience();
        console.log('existingJob', existingJob);

        if (existingJob) {
          onUpdate({
            id: existingJob.id,
            has_job_experience: existingJob.has_job_experience || true, // Default to true if exists
            job_position: existingJob.job_position || '',
            organization: existingJob.organization || '',
            location: existingJob.location || '',
            employment_type: existingJob.employment_type || '',
            responsibilities: existingJob.responsibilities || '',
            start_date: existingJob.start_date || '',
            end_date: existingJob.is_current
              ? null
              : existingJob.end_date || '', // Set null if currently working
            is_current: existingJob.is_current || false,
          });
        }
      } catch (error) {
        console.error('Failed to load existing job data:', error);
      } finally {
        setIsDataLoaded(true);
      }
    };

    loadExistingJobData();
  }, [isDataLoaded, onUpdate]);

  const handleContinue = async () => {
    setIsLoading(true);

    const jobData = {
      id: data.id || null,
      has_job_experience: data.has_job_experience,
      job_position: data.job_position,
      organization: data.organization,
      location: data.location,
      employment_type: data.employment_type,
      responsibilities: data.responsibilities,
      start_date: data.start_date,
      end_date: data.is_current ? null : data.end_date, // Set null if currently working
      is_current: data.is_current,
      user:
        userProfile?.id ||
        JSON.parse(localStorage.getItem('user') || '{}').id ||
        null,
      completed: true,
      timestamp: new Date().toISOString(),
    };

    try {
      const response = await postOrPatchJobExperience(jobData, data.id);
      const id = response.data.id;
      onUpdate({ id: id });
      onContinue();
    } catch (error: any) {
      console.error('Failed to save job experience step:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // If user hasn't answered the initial question
  if (data.has_job_experience === null) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800'>
        <div className='sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700'>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '40%' }}
            className='h-2 bg-gradient-to-r from-green-500 to-blue-500'
            transition={{ duration: 0.5 }}
          />
          <div className='px-8 py-4'>
            <div className='flex items-center justify-between'>
              <h2 className='text-xl font-bold text-white'>Job Experience</h2>
              <span className='text-slate-300 text-sm'>Step 4 of 9</span>
            </div>
          </div>
        </div>

        <div className='flex h-screen'>
          <StepNavigation
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={onStepChange}
          />

          <div className='flex-1 p-8 overflow-y-auto pb-32'>
            <div className='max-w-2xl mx-auto'>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => onStepChange(3)}
                className='mb-6 bg-slate-700/80 hover:bg-slate-600 text-white p-3 rounded-full transition-all duration-200 shadow-lg backdrop-blur-sm'
              >
                <ChevronLeft className='w-6 h-6' />
              </motion.button>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className='space-y-8'
              >
                <div className='bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 shadow-xl'>
                  <h2 className='text-3xl font-bold text-white mb-6 leading-tight'>
                    Do you have any work experience?
                  </h2>

                  <div className='space-y-4'>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        onUpdate({ has_job_experience: true });
                      }}
                      className='w-full p-6 rounded-xl border-2 border-slate-600 bg-slate-800/60 text-slate-200 hover:border-slate-500 hover:bg-slate-700/60 backdrop-blur-sm transition-all duration-300 text-left'
                    >
                      <div className='flex items-center space-x-4'>
                        <Briefcase className='w-8 h-8 text-green-400' />
                        <div>
                          <h3 className='text-xl font-semibold'>
                            Yes, I have work experience
                          </h3>
                          <p className='text-slate-400'>
                            I'll help you add your job details
                          </p>
                        </div>
                      </div>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        onUpdate({ has_job_experience: false });
                        onContinue();
                      }}
                      className='w-full p-6 rounded-xl border-2 border-slate-600 bg-slate-800/60 text-slate-200 hover:border-slate-500 hover:bg-slate-700/60 backdrop-blur-sm transition-all duration-300 text-left'
                    >
                      <div className='flex items-center space-x-4'>
                        <div className='w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center'>
                          <span className='text-white font-bold'>0</span>
                        </div>
                        <div>
                          <h3 className='text-xl font-semibold'>
                            No work experience yet
                          </h3>
                          <p className='text-slate-400'>
                            I'll skip to the next section
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If user answered no, skip to next step
  if (data.has_job_experience === false) {
    return null; // This should not happen as we call onContinue() above
  }

  // Questions for job experience
  const questions = [
    {
      key: 'job_position',
      title: 'What was your job position?',
      placeholder: 'Search for your position...',
      suggestions: POPULAR_POSITIONS,
      type: 'text' as const,
    },
    {
      key: 'organization',
      title: 'Which organization did you work for?',
      placeholder: 'Search for your organization...',
      suggestions: POPULAR_ORGANIZATIONS,
      type: 'text' as const,
    },
    {
      key: 'location',
      title: 'Where was this job located?',
      placeholder: 'Enter location...',
      suggestions: POPULAR_LOCATIONS,
      type: 'text' as const,
    },
    {
      key: 'employment_type',
      title: 'What type of employment was this?',
      placeholder: 'Select employment type...',
      suggestions: EMPLOYMENT_TYPES,
      type: 'text' as const,
    },
    {
      key: 'start_date',
      title: 'When did you start this job?',
      placeholder: 'Select start date...',
      suggestions: RECENT_YEARS,
      type: 'date' as const,
    },
    {
      key: 'is_current',
      title: 'Do you currently work here?',
      placeholder: 'Select Yes or No...',
      suggestions: [],
      type: 'boolean' as const,
      compound: {
        condition: {
          field: 'is_current',
          value: false,
        },
        followUpQuestions: [
          {
            key: 'end_date',
            title: 'When did you end this job?',
            placeholder: 'Select end date...',
            suggestions: RECENT_YEARS,
            type: 'date' as const,
          },
        ],
      },
    },
    {
      key: 'responsibilities',
      title: 'Briefly describe your responsibilities',
      placeholder: 'Describe your role...',
      suggestions: [],
      type: 'text' as const,
    },
  ];

  return (
    <GenericStep
      stepNumber={4}
      stepTitle='Job Experience'
      questions={questions}
      data={data}
      onUpdate={onUpdate}
      onContinue={handleContinue}
      onStepChange={onStepChange}
      completedSteps={completedSteps}
      continueButtonText={isLoading ? 'Saving...' : continueButtonText}
    />
  );
}
