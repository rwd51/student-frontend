'use client';

import { useState, useEffect } from 'react';
import GenericStep from './generic-step';
import { getStudentDocuments } from '@/lib/fileUpload';
import {
  getFinancialInfo,
  postOrPatchFinancialInfo,
} from '@/lib/financialInfo';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';

interface FinancialInfoStepProps {
  onNext: () => void;
  onBack: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  currentStep: number;
}

interface FinancialData {
  id: number | null | undefined;
  files_id: number | null | undefined;
  scholarship_title: string;
  scholarship_period: string;
  remittance_by_other_channels: string;
  willing_to_return_to_bd: boolean;
  scholarship_amount_in_usd: string;
  estimated_income_in_usd_from_part_time_per_month: string;
  financial_estimate: File | null;
  user: number | null;
}

const SCHOLARSHIP_AMOUNTS = [
  '$5,000',
  '$10,000',
  '$15,000',
  '$20,000',
  '$25,000',
  '$30,000',
  '$35,000',
  '$40,000',
  '$50,000',
  'Other',
];

const PART_TIME_INCOME_AMOUNTS = [
  '$500',
  '$1,000',
  '$1,500',
  '$2,000',
  '$2,500',
  '$3,000',
  '$3,500',
  '$4,000',
  '$5,000',
  'Other',
];

const REMITTANCE_CHANNELS = [
  'Bank Transfer',
  'Money Transfer Service',
  'Digital Wallet',
  'Cryptocurrency',
  'Family/Friend Transfer',
  'Other',
];

export function FinancialInfoStep({
  onNext,
  onBack,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  currentStep,
}: FinancialInfoStepProps) {
  const userProfile = useAtomValue(myProfileAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const [data, setData] = useState<FinancialData>({
    id: null,
    files_id: null,
    scholarship_title: '',
    scholarship_period: '',
    remittance_by_other_channels: '',
    willing_to_return_to_bd: false,
    scholarship_amount_in_usd: '',
    estimated_income_in_usd_from_part_time_per_month: '',
    financial_estimate: null,
    user: null,
  });

  const questions = [
    {
      key: 'scholarship_title',
      title: 'What is the title of your scholarship?',
      placeholder: 'Enter scholarship title...',
      suggestions: [],
      type: 'text' as const,
      optional: true,
    },
    {
      key: 'scholarship_period',
      title: 'What is the scholarship period?',
      placeholder: 'Enter scholarship period...',
      suggestions: [],
      type: 'text' as const,
      optional: true,
    },
    {
      key: 'remittance_by_other_channels',
      title: 'How do you receive remittance through other channels?',
      placeholder: 'Select remittance channel...',
      suggestions: REMITTANCE_CHANNELS,
      type: 'text' as const,
      optional: true,
    },
    {
      key: 'willing_to_return_to_bd',
      title: 'Are you willing to return to Bangladesh after your studies?',
      placeholder: 'Select Yes or No...',
      suggestions: [],
      type: 'boolean' as const,
    },
    {
      key: 'scholarship_amount_in_usd',
      title: 'What is your scholarship amount in USD?',
      placeholder: 'Enter scholarship amount...',
      suggestions: SCHOLARSHIP_AMOUNTS,
      type: 'text' as const,
    },
    {
      key: 'estimated_income_in_usd_from_part_time_per_month',
      title:
        'What is your estimated monthly income from part-time work in USD?',
      placeholder: 'Enter estimated income...',
      suggestions: PART_TIME_INCOME_AMOUNTS,
      type: 'text' as const,
    },
    {
      key: 'financial_estimate',
      title: 'Upload your financial estimate document',
      placeholder: 'Upload financial estimate (PDF/Image)',
      suggestions: [],
      type: 'file' as const,
    },
  ];

  // Load existing data on mount
  useEffect(() => {
    const loadExistingData = async () => {
      if (isDataLoaded) return; // Skip if already loaded

      try {
        // Load financial info data
        const financialResponse = await getFinancialInfo();
        console.log('financial response', financialResponse.data);

        let financialId = null;
        let documentsId = null;

        if (
          financialResponse.data &&
          financialResponse.data?.results?.length > 0
        ) {
          // Use the first financial info record found
          const existingFinancial = financialResponse.data?.results[0];
          financialId = existingFinancial?.id || null;

          console.log('existingFinancial', existingFinancial);
          // Update the local state with existing financial data
          updateData({
            id: existingFinancial.id,
            scholarship_title: existingFinancial.scholarship_title || '',
            scholarship_period: existingFinancial.scholarship_period || '',
            remittance_by_other_channels:
              existingFinancial.remittance_by_other_channels || '',
            willing_to_return_to_bd:
              existingFinancial.willing_to_return_to_bd || false,
            scholarship_amount_in_usd:
              existingFinancial.scholarship_amount_in_usd || '',
            estimated_income_in_usd_from_part_time_per_month:
              existingFinancial.estimated_income_in_usd_from_part_time_per_month ||
              '',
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

  const updateData = (newData: Partial<FinancialData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      // Prepare financial info data for API
      const financialData = {
        id: data.id || null,
        scholarship_title: data.scholarship_title,
        scholarship_period: data.scholarship_period,
        remittance_by_other_channels: data.remittance_by_other_channels,
        willing_to_return_to_bd: data.willing_to_return_to_bd,
        scholarship_amount_in_usd: data.scholarship_amount_in_usd,
        estimated_income_in_usd_from_part_time_per_month:
          data.estimated_income_in_usd_from_part_time_per_month,
        user:
          userProfile?.id ||
          JSON.parse(localStorage.getItem('user') || '{}').id ||
          null,
        completed: true,
        timestamp: new Date().toISOString(),
      };

      console.log('financialData', financialData);

      // Save financial info data - POST if new, PATCH if existing
      const financialResponse = await postOrPatchFinancialInfo(
        financialData,
        data.id // Use financial ID for PATCH
      );

      console.log('financialResponse', financialResponse);
      const financialId = financialResponse.data.id;

      // Update the local state with the financial ID
      updateData({ id: financialId });

      // Upload files if they exist
      // if (data.financial_estimate) {
      //   const filesData = {
      //     financial_estimate: data.financial_estimate,
      //   };

      //   const filesResponse = await postOrPatchFinancialInfoFiles(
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
      console.error('Failed to save financial info step:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GenericStep
      stepNumber={currentStep}
      stepTitle='Financial Information'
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
