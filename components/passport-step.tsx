'use client';

import { useState, useEffect } from 'react';
import GenericStep from './generic-step';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';
import { getStudentDocuments } from '@/lib/fileUpload';
import { getPassportInfo, postOrPatchPassportInfo } from '@/lib/passport';

interface PassportData {
  id: number | null | undefined;
  files_id: number | null | undefined;
  passport_image: File | null;
  passport_issue_place: string;
  passport_number: string;
  passport_issue_date: string;
  passport_expiry_date: string;
}

interface PassportStepProps {
  data: PassportData;
  onUpdate: (data: Partial<PassportData>) => void;
  onContinue: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  currentStep: number;
}

const POPULAR_PASSPORT_PLACES = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Rangpur',
  'Mymensingh',
];

const RECENT_YEARS = Array.from({ length: 10 }, (_, i) => {
  const year = new Date().getFullYear() - 5 + i;
  return year.toString();
});

const FUTURE_YEARS = Array.from({ length: 15 }, (_, i) => {
  const year = new Date().getFullYear() + i;
  return year.toString();
});

const questions = [
  {
    key: 'passport_image',
    title: 'Upload your passport image',
    placeholder: 'Upload passport image',
    suggestions: [],
    type: 'file' as const,
  },
  {
    key: 'passport_issue_place',
    title: 'Where was your passport issued?',
    placeholder: 'e.g., Dhaka',
    suggestions: POPULAR_PASSPORT_PLACES,
    type: 'text' as const,
  },
  {
    key: 'passport_number',
    title: 'What is your passport number?',
    placeholder: 'e.g., A12345678',
    suggestions: [],
    type: 'text' as const,
  },
  {
    key: 'passport_issue_date',
    title: 'When was your passport issued?',
    placeholder: 'Select issue date',
    suggestions: RECENT_YEARS,
    type: 'date' as const,
  },
  {
    key: 'passport_expiry_date',
    title: 'When does your passport expire?',
    placeholder: 'Select expiry date',
    suggestions: FUTURE_YEARS,
    type: 'date' as const,
  },
];

export default function PassportStep({
  data,
  onUpdate,
  onContinue,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  currentStep,
}: PassportStepProps) {
  const userProfile = useAtomValue(myProfileAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Load existing data on mount
  useEffect(() => {
    const loadExistingData = async () => {
      if (isDataLoaded) return; // Skip if already loaded

      try {
        // Load passport data
        const passportResponse = await getPassportInfo();
        console.log('passport response', passportResponse.data);

        let passportId = null;
        let documentsId = null;

        if (
          passportResponse.data &&
          passportResponse.data?.results?.length > 0
        ) {
          // Use the first passport record found
          const existingPassport = passportResponse.data?.results[0];
          passportId = existingPassport?.id || null;

          console.log('existingPassport', existingPassport);
          // Update the local state with existing passport data
          onUpdate({
            id: existingPassport.id,
            passport_number: existingPassport.passport_number || '',
            passport_issue_place: existingPassport.passport_issue_place || '',
            passport_issue_date: existingPassport.passport_issue_date
              ? new Date(existingPassport.passport_issue_date)
                  .toISOString()
                  .split('T')[0]
              : '',
            passport_expiry_date: existingPassport.passport_expiry_date
              ? new Date(existingPassport.passport_expiry_date)
                  .toISOString()
                  .split('T')[0]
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
      // Prepare passport data for API
      const passportData = {
        id: data.id || null,
        passport_number: data.passport_number,
        passport_issue_place: data.passport_issue_place,
        passport_issue_date: data.passport_issue_date
          ? new Date(data.passport_issue_date).toISOString().split('T')[0]
          : '',
        passport_expiry_date: data.passport_expiry_date
          ? new Date(data.passport_expiry_date).toISOString().split('T')[0]
          : '',
        user:
          userProfile?.id ||
          JSON.parse(localStorage.getItem('user') || '{}').id ||
          null,
        completed: true,
        timestamp: new Date().toISOString(),
      };

      console.log('passportData', passportData);

      // Save passport data - POST if new, PATCH if existing
      const passportResponse = await postOrPatchPassportInfo(
        passportData,
        data.id // Use passport ID for PATCH
      );

      console.log('passportResponse', passportResponse);
      const passportId = passportResponse.data.id;

      // Update the local state with the passport ID
      onUpdate({ id: passportId });

      // Upload files if they exist
      // if (data.passport_image) {
      //   const filesData = {
      //     passport_image: data.passport_image,
      //   };

      //   const filesResponse = await postOrPatchPassportFiles(
      //     filesData,
      //     data.files_id || null
      //   );

      //   console.log('filesResponse', filesResponse);

      //   // Update the files_id if it's a new upload
      //   if (filesResponse.data.id && !data.files_id) {
      //     onUpdate({ files_id: filesResponse.data.id });
      //   }
      // }

      // Continue to next step
      onContinue();
    } catch (error) {
      console.error('Failed to save passport step:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GenericStep
      stepNumber={currentStep}
      stepTitle='Passport Information'
      questions={questions}
      data={data}
      onUpdate={onUpdate}
      onContinue={handleContinue}
      onStepChange={onStepChange}
      completedSteps={completedSteps}
      continueButtonText={continueButtonText}
      isLoading={isLoading}
    />
  );
}
