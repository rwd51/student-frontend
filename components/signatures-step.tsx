'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChevronLeft,
  Upload,
  PenTool,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { StepNavigation } from '@/components/step-navigation';

interface SignaturesStepProps {
  onNext: () => void;
  onBack: () => void;
  currentStep: number;
  completedSteps: number[];
  onStepChange: (step: number) => void;
}

interface SignatureData {
  student_signature: File | null;
  financer_signature: File | null;
}

export function SignaturesStep({
  onNext,
  onBack,
  currentStep,
  completedSteps,
  onStepChange,
}: SignaturesStepProps) {
  const [data, setData] = useState<SignatureData>({
    student_signature: null,
    financer_signature: null,
  });

  const handleSignatureUpload = (
    field: 'student_signature' | 'financer_signature',
    file: File | null
  ) => {
    setData((prev) => ({ ...prev, [field]: file }));
  };

  const isFormValid = () => {
    return data.student_signature && data.financer_signature;
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800'>
      {/* Progress Bar */}
      <div className='sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700'>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '160%' }}
          className='h-2 bg-gradient-to-r from-green-500 to-blue-500'
          transition={{ duration: 0.5 }}
        />
        <div className='px-8 py-4'>
          <div className='flex items-center justify-between'>
            <h2 className='text-xl font-bold text-white'>Digital Signatures</h2>
            <span className='text-slate-300 text-sm'>Step 8 of 9</span>
          </div>
        </div>
      </div>

      <div className='flex h-screen'>
        {/* Left Sidebar */}
        <StepNavigation
          currentStep={currentStep}
          completedSteps={completedSteps}
          onStepClick={onStepChange}
        />

        {/* Main Content */}
        <div className='flex-1 p-8 overflow-y-auto pb-32'>
          <div className='max-w-4xl mx-auto'>
            {/* Back Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={onBack}
              className='mb-6 bg-slate-700/80 hover:bg-slate-600 text-white p-3 rounded-full transition-all duration-200 shadow-lg backdrop-blur-sm'
            >
              <ChevronLeft className='w-6 h-6' />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className='space-y-6'
            >
              {/* Instructions */}
              <Card className='bg-slate-800/60 backdrop-blur-sm border border-slate-700 shadow-xl'>
                <CardHeader>
                  <CardTitle className='text-2xl font-bold text-white flex items-center'>
                    <PenTool className='w-6 h-6 mr-3 text-blue-400' />
                    Digital Signatures Required
                  </CardTitle>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <div className='bg-blue-500/10 border border-blue-500/30 rounded-lg p-4'>
                    <div className='flex items-start space-x-3'>
                      <AlertCircle className='w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0' />
                      <div>
                        <h4 className='font-semibold text-blue-400 mb-2'>
                          Important Instructions:
                        </h4>
                        <ul className='text-slate-300 text-sm space-y-1 list-disc list-inside'>
                          <li>
                            Take a clear photo of signatures on white paper
                          </li>
                          <li>Ensure good lighting and no shadows</li>
                          <li>Signatures should be in black or blue ink</li>
                          <li>Keep the image straight and centered</li>
                          <li>File size should be under 5MB</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Student Signature */}
              <Card className='bg-slate-800/60 backdrop-blur-sm border border-slate-700 shadow-xl'>
                <CardHeader>
                  <CardTitle className='text-xl font-bold text-white'>
                    Student Signature
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      data.student_signature
                        ? 'border-green-500 bg-green-500/5'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type='file'
                      accept='.jpg,.jpeg,.png'
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        handleSignatureUpload('student_signature', file);
                      }}
                      className='hidden'
                      id='student-signature-upload'
                    />
                    <label
                      htmlFor='student-signature-upload'
                      className='cursor-pointer'
                    >
                      {data.student_signature ? (
                        <div className='flex items-center justify-center space-x-3'>
                          <CheckCircle className='w-8 h-8 text-green-400' />
                          <div>
                            <p className='text-green-400 text-lg font-semibold'>
                              Student Signature Uploaded
                            </p>
                            <p className='text-slate-400 text-sm'>
                              {data.student_signature.name}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <Upload className='w-12 h-12 text-slate-400 mx-auto mb-4' />
                          <p className='text-slate-300 text-lg mb-2'>
                            Click to upload student signature
                          </p>
                          <p className='text-slate-500 text-sm'>
                            JPG, JPEG, PNG (Max 5MB)
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Financer Signature */}
              <Card className='bg-slate-800/60 backdrop-blur-sm border border-slate-700 shadow-xl'>
                <CardHeader>
                  <CardTitle className='text-xl font-bold text-white'>
                    Financer Signature
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      data.financer_signature
                        ? 'border-green-500 bg-green-500/5'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type='file'
                      accept='.jpg,.jpeg,.png'
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        handleSignatureUpload('financer_signature', file);
                      }}
                      className='hidden'
                      id='financer-signature-upload'
                    />
                    <label
                      htmlFor='financer-signature-upload'
                      className='cursor-pointer'
                    >
                      {data.financer_signature ? (
                        <div className='flex items-center justify-center space-x-3'>
                          <CheckCircle className='w-8 h-8 text-green-400' />
                          <div>
                            <p className='text-green-400 text-lg font-semibold'>
                              Financer Signature Uploaded
                            </p>
                            <p className='text-slate-400 text-sm'>
                              {data.financer_signature.name}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <Upload className='w-12 h-12 text-slate-400 mx-auto mb-4' />
                          <p className='text-slate-300 text-lg mb-2'>
                            Click to upload financer signature
                          </p>
                          <p className='text-slate-500 text-sm'>
                            JPG, JPEG, PNG (Max 5MB)
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Completion Status */}
              {isFormValid() && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className='bg-green-500/10 border border-green-500/30 shadow-xl'>
                    <CardContent className='p-6'>
                      <div className='flex items-center space-x-3'>
                        <CheckCircle className='w-8 h-8 text-green-400' />
                        <div>
                          <h3 className='text-green-400 font-semibold text-lg'>
                            All Signatures Collected!
                          </h3>
                          <p className='text-slate-300'>
                            You can now proceed to complete your application.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Sticky Continue Button */}
      <div className='fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-sm border-t border-slate-700 p-6'>
        <div className='max-w-4xl mx-auto'>
          <Button
            onClick={onNext}
            disabled={!isFormValid()}
            size='lg'
            className='w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 rounded-xl text-xl shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]'
          >
            Complete Application
            <motion.div
              animate={{ x: isFormValid() ? [0, 8, 0] : 0 }}
              transition={{
                duration: 1.5,
                repeat: isFormValid() ? Number.POSITIVE_INFINITY : 0,
              }}
              className='ml-3 text-xl'
            >
              →
            </motion.div>
          </Button>
        </div>
      </div>
    </div>
  );
}
