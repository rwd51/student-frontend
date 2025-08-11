'use client';

import { useState, useEffect } from 'react';
import GenericStep from './generic-step';
import { getStudentDocuments } from '@/lib/fileUpload';
import { getFinancerInfo, postOrPatchFinancerInfo } from '@/lib/financer';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';

interface FinancerStepProps {
  onNext: () => void;
  onBack: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  currentStep: number;
}

interface FinancerData {
  id: number | null | undefined;
  files_id: number | null | undefined;
  name: string;
  address: string;
  profession: string;
  nationality: string;
  mobile_number: string;
  relationship_with_student: string;
  are_parents_alive: boolean;
  reason_parents_not_financing: string;
  photo: File | null;
  user: number | null;
}

const POPULAR_RELATIONSHIPS = [
  'Father',
  'Mother',
  'Brother',
  'Sister',
  'Uncle',
  'Aunt',
  'Grandfather',
  'Grandmother',
  'Guardian',
  'Friend',
  'Other',
];

const POPULAR_PROFESSIONS = [
  'Business Owner',
  'Doctor',
  'Engineer',
  'Teacher',
  'Government Employee',
  'Private Employee',
  'Retired',
  'Student',
  'Other',
];

const POPULAR_NATIONALITIES = [
  'Bangladeshi',
  'American',
  'British',
  'Canadian',
  'Australian',
  'German',
  'French',
  'Other',
];

export function FinancerStep({
  onNext,
  onBack,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  currentStep,
}: FinancerStepProps) {
  const userProfile = useAtomValue(myProfileAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const [data, setData] = useState<FinancerData>({
    id: null,
    files_id: null,
    name: '',
    address: '',
    profession: '',
    nationality: '',
    mobile_number: '',
    relationship_with_student: '',
    are_parents_alive: false,
    reason_parents_not_financing: '',
    photo: null,
    user: null,
  });

  const questions = [
    {
      key: 'name',
      title: "What is the financer's name?",
      placeholder: 'Enter full name...',
      suggestions: [],
      type: 'text' as const,
    },
    {
      key: 'address',
      title: "What is the financer's address?",
      placeholder: 'Enter complete address...',
      suggestions: [],
      type: 'text' as const,
    },
    {
      key: 'profession',
      title: "What is the financer's profession?",
      placeholder: 'Select profession...',
      suggestions: POPULAR_PROFESSIONS,
      type: 'text' as const,
    },
    {
      key: 'nationality',
      title: "What is the financer's nationality?",
      placeholder: 'Select nationality...',
      suggestions: POPULAR_NATIONALITIES,
      type: 'text' as const,
    },
    {
      key: 'mobile_number',
      title: "What is the financer's mobile number?",
      placeholder: 'Enter mobile number...',
      suggestions: [],
      type: 'text' as const,
      optional: true,
    },
    {
      key: 'relationship_with_student',
      title: "What is the financer's relationship with the student?",
      placeholder: 'Select relationship...',
      suggestions: POPULAR_RELATIONSHIPS,
      type: 'text' as const,
    },
    {
      key: 'are_parents_alive',
      title: "Are the student's parents alive?",
      placeholder: 'Select Yes or No...',
      suggestions: [],
      type: 'boolean' as const,
      compound: {
        condition: {
          field: 'are_parents_alive',
          value: true,
        },
        followUpQuestions: [
          {
            key: 'reason_parents_not_financing',
            title: "Why are the parents not financing the student's education?",
            placeholder: 'Please explain the reason...',
            suggestions: [
              'Financial difficulties',
              'Health issues',
              'Unemployment',
              'Other family responsibilities',
              'Disagreement with education choice',
              'Other',
            ],
            type: 'text' as const,
          },
        ],
      },
    },
    {
      key: 'photo',
      title: 'Upload a photo of your financer',
      placeholder: 'Upload photo (JPG/PNG)',
      suggestions: [],
      type: 'file' as const,
    },
  ];

  // Load existing data on mount
  useEffect(() => {
    const loadExistingData = async () => {
      if (isDataLoaded) return; // Skip if already loaded

      try {
        // Load financer data
        const financerResponse = await getFinancerInfo();
        console.log('financer response', financerResponse.data);

        let financerId = null;
        let documentsId = null;

        if (
          financerResponse.data &&
          financerResponse.data?.results?.length > 0
        ) {
          // Use the first financer record found
          const existingFinancer = financerResponse.data?.results[0];
          financerId = existingFinancer?.id || null;

          console.log('existingFinancer', existingFinancer);
          // Update the local state with existing financer data
          updateData({
            id: existingFinancer.id,
            name: existingFinancer.name || '',
            address: existingFinancer.address || '',
            profession: existingFinancer.profession || '',
            nationality: existingFinancer.nationality || '',
            mobile_number: existingFinancer.mobile_number || '',
            relationship_with_student:
              existingFinancer.relationship_with_student || '',
            are_parents_alive: existingFinancer.are_parents_alive || false,
            reason_parents_not_financing:
              existingFinancer.reason_parents_not_financing || '',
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
            updateData({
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
  }, [isDataLoaded]);

  const updateData = (newData: Partial<FinancerData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      // Prepare financer data for API
      const financerData = {
        id: data.id || null,
        name: data.name,
        address: data.address,
        profession: data.profession,
        nationality: data.nationality,
        mobile_number: data.mobile_number,
        relationship_with_student: data.relationship_with_student,
        are_parents_alive: data.are_parents_alive,
        reason_parents_not_financing: data.reason_parents_not_financing,
        user:
          userProfile?.id ||
          JSON.parse(localStorage.getItem('user') || '{}').id ||
          null,
        completed: true,
        timestamp: new Date().toISOString(),
      };

      console.log('financerData', financerData);

      // Save financer data - POST if new, PATCH if existing
      const financerResponse = await postOrPatchFinancerInfo(
        financerData,
        data.id // Use financer ID for PATCH
      );

      console.log('financerResponse', financerResponse);
      const financerId = financerResponse.data.id;

      // Update the local state with the financer ID
      updateData({ id: financerId });

      // Upload files if they exist
      // if (data.photo) {
      //   const filesData = {
      //     photo: data.photo,
      //   };

      //   const filesResponse = await postOrPatchFinancerFiles(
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
      console.error('Failed to save financer step:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GenericStep
      stepNumber={currentStep}
      stepTitle='Financer Information'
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
