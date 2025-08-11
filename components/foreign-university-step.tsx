'use client';

import { useState, useEffect } from 'react';
import GenericStep from './generic-step';
import {
  getForeignUniversityInfo,
  postOrPatchForeignUniversityInfo,
} from '@/lib/foreignUniversity';
import { getStudentDocuments } from '@/lib/fileUpload';

interface UniversityData {
  id: number | null | undefined;
  files_id: number | null | undefined;
  university_name: string;
  student_id: string;
  course_name: string;
  course_start_date: string;
  duration_of_course: string;
  annual_exp_tuition_fee_in_usd: string;
  annual_exp_other_fees_in_usd: string;
  advance_remittance_amount_in_usd: string;
  deadline_date_of_advance_remittance: string;
  is_advance_remittance_amount_refundable: boolean;
  admission_letter: File | null;
  invoice: File | null;
  remittance_deadline: Date | undefined;
}

interface ForeignUniversityStepProps {
  onNext: () => void;
  onBack: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  currentStep: number;
}

const POPULAR_UNIVERSITIES = [
  'Harvard University',
  'Stanford University',
  'Massachusetts Institute of Technology (MIT)',
  'University of Cambridge',
  'University of Oxford',
  'California Institute of Technology (Caltech)',
  'University of Chicago',
  'Princeton University',
  'Yale University',
  'Columbia University',
  'University of Pennsylvania',
  'University of California, Berkeley',
  'University of California, Los Angeles (UCLA)',
  'University of Michigan',
  'Cornell University',
  'New York University (NYU)',
  'University of Toronto',
  'University of British Columbia',
  'McGill University',
  'University of Melbourne',
  'University of Sydney',
  'Australian National University',
  'University of Edinburgh',
  "King's College London",
];

const POPULAR_COURSES = [
  'Master of Science in Computer Science',
  'Master of Business Administration (MBA)',
  'Master of Engineering',
  'Master of Science in Data Science',
  'Master of Science in Artificial Intelligence',
  'Master of Public Health',
  'Master of Science in Finance',
  'Master of Arts in International Relations',
  'Master of Science in Mechanical Engineering',
  'Master of Science in Electrical Engineering',
  'Master of Science in Civil Engineering',
  'Master of Science in Chemical Engineering',
  'Master of Science in Biomedical Engineering',
  'Master of Science in Environmental Engineering',
  'Master of Science in Information Technology',
  'Master of Science in Cybersecurity',
  'Master of Science in Software Engineering',
  'Master of Science in Machine Learning',
  'Master of Science in Biotechnology',
  'Master of Science in Physics',
  'Master of Science in Chemistry',
  'Master of Science in Mathematics',
  'Master of Science in Statistics',
  'Master of Science in Economics',
];

const DURATION_OPTIONS = [
  '1 year',
  '1.5 years',
  '2 years',
  '3 years',
  '4 years',
];

export function ForeignUniversityStep({
  onNext,
  onBack,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  currentStep,
}: ForeignUniversityStepProps) {
  const [data, setData] = useState<UniversityData>({
    id: null,
    files_id: null,
    university_name: '',
    student_id: '',
    course_name: '',
    course_start_date: '',
    duration_of_course: '',
    annual_exp_tuition_fee_in_usd: '',
    annual_exp_other_fees_in_usd: '',
    advance_remittance_amount_in_usd: '',
    deadline_date_of_advance_remittance: '',
    is_advance_remittance_amount_refundable: false,
    admission_letter: null,
    invoice: null,
    remittance_deadline: undefined,
  });

  const questions = [
    {
      key: 'university_name',
      title: 'Which foreign university are you applying to?',
      placeholder: 'Search for university...',
      suggestions: POPULAR_UNIVERSITIES,
      type: 'text' as const,
    },
    {
      key: 'student_id',
      title: 'What is your student ID? (Optional - can be skipped)',
      placeholder: 'Enter your student ID...',
      suggestions: [],
      type: 'text' as const,
      optional: true,
    },
    {
      key: 'course_name',
      title: 'What course are you applying for?',
      placeholder: 'Search for course...',
      suggestions: POPULAR_COURSES,
      type: 'text' as const,
    },
    {
      key: 'course_start_date',
      title: 'When does your course start?',
      placeholder: 'Select start date...',
      suggestions: [],
      type: 'date' as const,
    },
    {
      key: 'duration_of_course',
      title: 'How long is the course?',
      placeholder: 'Select duration...',
      suggestions: DURATION_OPTIONS,
      type: 'text' as const,
    },
    {
      key: 'annual_exp_tuition_fee_in_usd',
      title: 'What is the annual tuition fee in USD?',
      placeholder: 'Enter amount in USD...',
      suggestions: ['$20,000', '$30,000', '$40,000', '$50,000', '$60,000'],
      type: 'text' as const,
    },
    {
      key: 'annual_exp_other_fees_in_usd',
      title: 'What are the annual other fees in USD?',
      placeholder: 'Enter amount in USD...',
      suggestions: ['$5,000', '$10,000', '$15,000', '$20,000', '$25,000'],
      type: 'text' as const,
    },
    {
      key: 'advance_remittance_amount_in_usd',
      title: 'What is the advance remittance amount in USD?',
      placeholder: 'Enter amount in USD...',
      suggestions: ['$10,000', '$15,000', '$20,000', '$25,000', '$30,000'],
      type: 'text' as const,
    },
    {
      key: 'deadline_date_of_advance_remittance',
      title: 'What is the deadline for advance remittance?',
      placeholder: 'Select deadline date...',
      suggestions: [],
      type: 'date' as const,
    },
    {
      key: 'is_advance_remittance_amount_refundable',
      title: 'Is the advance remittance amount refundable?',
      placeholder: 'Select Yes or No...',
      suggestions: [],
      type: 'boolean' as const,
    },
    {
      key: 'admission_letter',
      title: 'Upload your admission letter',
      placeholder: 'Upload admission letter (PDF/Image)',
      suggestions: [],
      type: 'file' as const,
    },
    {
      key: 'invoice',
      title: 'Upload the tuition invoice',
      placeholder: 'Upload invoice (PDF/Image)',
      suggestions: [],
      type: 'file' as const,
    },
  ];

  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load existing data on mount
  useEffect(() => {
    const loadExistingData = async () => {
      if (isDataLoaded) return; // Skip if already loaded

      try {
        // Load foreign university data
        const universityResponse = await getForeignUniversityInfo();
        console.log('foreign university response', universityResponse.data);

        let universityId = null;
        let documentsId = null;

        if (
          universityResponse.data &&
          universityResponse.data?.results?.length > 0
        ) {
          // Use the first foreign university record found
          const existingUniversity = universityResponse.data?.results[0];
          universityId = existingUniversity?.id || null;

          console.log('existingUniversity', existingUniversity);
          // Update the local state with existing university data
          updateData({
            id: existingUniversity.id,
            university_name: existingUniversity.university_name || '',
            student_id: existingUniversity.student_id || '',
            course_name: existingUniversity.course_name || '',
            course_start_date: existingUniversity.course_start_date
              ? new Date(existingUniversity.course_start_date)
                  .toISOString()
                  .split('T')[0]
              : '',
            duration_of_course: existingUniversity.duration_of_course || '',
            annual_exp_tuition_fee_in_usd:
              existingUniversity.annual_exp_tuition_fee_in_usd || '',
            annual_exp_other_fees_in_usd:
              existingUniversity.annual_exp_other_fees_in_usd || '',
            advance_remittance_amount_in_usd:
              existingUniversity.advance_remittance_amount_in_usd || '',
            deadline_date_of_advance_remittance:
              existingUniversity.deadline_date_of_advance_remittance
                ? new Date(
                    existingUniversity.deadline_date_of_advance_remittance
                  )
                    .toISOString()
                    .split('T')[0]
                : '',
            is_advance_remittance_amount_refundable:
              existingUniversity.is_advance_remittance_amount_refundable ||
              false,
          });
        }

        // Load student documents
        const documentsResponse = await getStudentDocuments();
        console.log('documents response', documentsResponse.data);

        // if (
        //   documentsResponse.data &&
        //   documentsResponse.data?.results?.length > 0
        // ) {
        //   // Use the first student documents record found
        //   const existingDocuments = documentsResponse.data?.results[0];
        //   documentsId = existingDocuments?.id || null;

        //   console.log('existingDocuments', existingDocuments);

        //   // Update files_id if we found documents
        //   if (documentsId) {
        //     updateData({
        //       files_id: documentsId,
        //     });
        //   }
        // }
      } catch (error) {
        console.error('Failed to load existing data:', error);
      } finally {
        setIsDataLoaded(true);
      }
    };

    loadExistingData();
  }, [isDataLoaded]);

  const updateData = (newData: Partial<UniversityData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      // Prepare foreign university data for API
      const universityData = {
        id: data.id || null,
        university_name: data.university_name,
        student_id: data.student_id,
        course_name: data.course_name,
        course_start_date: data.course_start_date
          ? new Date(data.course_start_date).toISOString().split('T')[0]
          : '',
        duration_of_course: data.duration_of_course,
        annual_exp_tuition_fee_in_usd: data.annual_exp_tuition_fee_in_usd,
        annual_exp_other_fees_in_usd: data.annual_exp_other_fees_in_usd,
        advance_remittance_amount_in_usd: data.advance_remittance_amount_in_usd,
        deadline_date_of_advance_remittance:
          data.deadline_date_of_advance_remittance
            ? new Date(data.deadline_date_of_advance_remittance)
                .toISOString()
                .split('T')[0]
            : '',
        is_advance_remittance_amount_refundable:
          data.is_advance_remittance_amount_refundable,
        user: JSON.parse(localStorage.getItem('user') || '{}').id || null,
        completed: true,
        timestamp: new Date().toISOString(),
      };

      console.log('universityData', universityData);

      // Save foreign university data - POST if new, PATCH if existing
      const universityResponse = await postOrPatchForeignUniversityInfo(
        universityData,
        data.id // Use university ID for PATCH
      );

      console.log('universityResponse', universityResponse);
      const universityId = universityResponse.data.id;

      // Update the local state with the university ID
      updateData({ id: universityId });

      // // Upload files if they exist
      // if (data.admission_letter || data.invoice) {
      //   const filesData = {
      //     admission_letter: data.admission_letter,
      //     invoice: data.invoice,
      //   };

      //   const filesResponse = await postOrPatchForeignUniversityFiles(
      //     filesData,
      //     data.files_id || null
      //   );

      //   console.log('filesResponse', filesResponse);

      //   // Update the files_id if it's a new upload
      //   if (filesResponse.data.id && !data.files_id) {
      //     updateData({ files_id: filesResponse.data.id });
      //   }
      // }

      // Continue to next step
      onNext();
    } catch (error) {
      console.error('Failed to save foreign university step:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GenericStep
      stepNumber={currentStep}
      stepTitle='Foreign University Information'
      questions={questions}
      data={data}
      onUpdate={updateData}
      onContinue={handleContinue}
      onStepChange={onStepChange}
      completedSteps={completedSteps}
      continueButtonText={continueButtonText}
      isLoading={isLoading}
    />
  );
}
