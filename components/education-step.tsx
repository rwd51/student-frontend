'use client';

import { useState, useEffect } from 'react';
import GenericStep from './generic-step';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';
import { postOrPatchEducationInfo, getEducationInfo } from '@/lib/educations';
import { getStudentDocuments } from '@/lib/fileUpload';

interface EducationData {
  id: number | null | undefined;
  institution_name: string;
  degree_title: string;
  field_of_study: string;
  start_date: string;
  end_date: string;
  files_id: number | null | undefined;
  certificates: File | null;
  language_test_results: File | null;
}

interface EducationStepProps {
  data: EducationData;
  onUpdate: (data: Partial<EducationData>) => void;
  onContinue: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  currentStep: number;
}

const TOP_BANGLADESHI_UNIVERSITIES = [
  'University of Dhaka',
  'Bangladesh University of Engineering and Technology (BUET)',
  'Chittagong University',
  'Rajshahi University',
  'Jahangirnagar University',
  'North South University',
  'Independent University Bangladesh',
  'BRAC University',
];

const POPULAR_DEGREES = [
  'Bachelor of Science',
  'Bachelor of Arts',
  'Bachelor of Business Administration',
  'Master of Science',
  'Master of Arts',
  'Master of Business Administration',
];

const POPULAR_FIELDS = [
  'Computer Science & Engineering',
  'Business Administration',
  'Electrical & Electronic Engineering',
  'Economics',
  'English Literature',
  'Mathematics',
  'Physics',
  'Chemistry',
];

export default function EducationStep({
  data,
  onUpdate,
  onContinue,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  currentStep,
}: EducationStepProps) {
  const currentYear = new Date().getFullYear();
  const RECENT_YEARS = Array.from({ length: 10 }, (_, i) =>
    (currentYear - i).toString()
  );

  const userProfile = useAtomValue(myProfileAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Load existing education data and student documents on mount
  useEffect(() => {
    const loadExistingData = async () => {
      if (isDataLoaded) return; // Skip if already loaded

      try {
        // Load education data
        const educationResponse = await getEducationInfo();
        console.log('education response', educationResponse.data);

        let educationId = null;
        let documentsId = null;

        if (
          educationResponse.data &&
          educationResponse.data?.results?.length > 0
        ) {
          // Use the first education record found
          const existingEducation = educationResponse.data?.results[0];
          educationId = existingEducation?.id || null;

          console.log('existingEducation', existingEducation);
          // Update the local state with existing education data
          onUpdate({
            id: existingEducation.id,
            institution_name: existingEducation.institution_name || '',
            degree_title: existingEducation.degree_title || '',
            field_of_study: existingEducation.field_of_study || '',
            start_date: existingEducation.start_date
              ? new Date(existingEducation.start_date)
                  .toISOString()
                  .split('T')[0]
              : '',
            end_date: existingEducation.end_date
              ? new Date(existingEducation.end_date).toISOString().split('T')[0]
              : '',
          });
        }

        // Load student documents
        const documentsResponse = await getStudentDocuments();
        console.log('documents response', documentsResponse.data);

        if (
          documentsResponse.data &&
          documentsResponse.data?.results?.length > 0
        ) {
          // Use the first student documents record found
          const existingDocuments = documentsResponse.data?.results[0];
          documentsId = existingDocuments?.id || null;

          console.log('existingDocuments', existingDocuments);

          // Update files_id if we found documents
          if (documentsId) {
            onUpdate({
              files_id: documentsId,
            });
          }
        }
      } catch (error) {
        console.error('Failed to load existing data:', error);
      } finally {
        setIsDataLoaded(true);
      }
    };

    loadExistingData();
  }, [isDataLoaded, onUpdate]);

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      // Prepare education data for API
      const educationData = {
        id: data.id || null,
        institution_name: data.institution_name,
        degree_title: data.degree_title,
        field_of_study: data.field_of_study,
        start_date: new Date(data.start_date).toISOString().split('T')[0],
        end_date: new Date(data.end_date).toISOString().split('T')[0],
        user:
          userProfile?.id ||
          JSON.parse(localStorage.getItem('user') || '{}').id ||
          null,
        completed: true,
        timestamp: new Date().toISOString(),
      };

      console.log('educationData', educationData);

      // Save education data - POST if new, PATCH if existing
      const educationResponse = await postOrPatchEducationInfo(
        educationData,
        data.id // Use education ID for PATCH
      );

      console.log('educationResponse', educationResponse);
      const educationId = educationResponse.data.id;

      // Update the local state with the education ID
      onUpdate({ id: educationId });

      // Handle file uploads if files exist
      // if (data.certificates || data.language_test_results) {
      //   const filesData = {
      //     educationDocs: data.certificates,
      //     languageTestResult: data.language_test_results,
      //   };

      //   // Upload files - POST if new, PATCH if existing
      //   const filesResponse = await uploadEducationFiles(
      //     filesData,
      //     data.files_id // Use documents ID for PATCH
      //   );

      //   console.log('filesResponse', filesResponse);
      //   const documentsId = filesResponse.data.id;

      //   // Update the local state with the documents ID
      //   onUpdate({ files_id: documentsId });
      // }

      // Continue to next step
      onContinue();
    } catch (error) {
      console.error('Failed to save education step:', error);
      // You can show an error toast here
    } finally {
      setIsLoading(false);
    }
  };

  const questions = [
    {
      key: 'institution_name',
      title: 'Which university did you attend in Bangladesh?',
      placeholder: 'Search for your university...',
      suggestions: TOP_BANGLADESHI_UNIVERSITIES,
      type: 'text' as const,
    },
    {
      key: 'degree_title',
      title: 'What degree did you earn?',
      placeholder: 'Select your degree',
      suggestions: POPULAR_DEGREES,
      type: 'text' as const,
    },
    {
      key: 'field_of_study',
      title: 'What was your field of study?',
      placeholder: 'Select your field',
      suggestions: POPULAR_FIELDS,
      type: 'text' as const,
    },
    {
      key: 'start_date',
      title: 'When did you start?',
      placeholder: 'Select year',
      suggestions: RECENT_YEARS,
      type: 'date' as const,
    },
    {
      key: 'end_date',
      title: 'When did you graduate?',
      placeholder: 'Select year',
      suggestions: RECENT_YEARS,
      type: 'date' as const,
    },
    {
      key: 'certificates',
      title: 'Upload your education certificate',
      placeholder: 'Upload certificate (image/PDF)',
      suggestions: [],
      type: 'file' as const,
    },
    {
      key: 'language_test_results',
      title: 'Upload language test result',
      placeholder: 'Upload IELTS/TOEFL result (image/PDF)',
      suggestions: [],
      type: 'file' as const,
    },
  ];

  return (
    <GenericStep
      stepNumber={currentStep}
      stepTitle='Education Information'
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
