'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileUpload } from '@/components/ui/file-upload';
import { ChevronLeft, Search } from 'lucide-react';
import { StepNavigation } from '@/components/step-navigation';
import { DropdownDatePicker } from '@/components/ui/date-picker';

interface Question {
  key: string;
  title: string;
  placeholder: string;
  suggestions: string[];
  type: 'text' | 'file' | 'date' | 'boolean';
  optional?: boolean;
  compound?: {
    condition: {
      field: string;
      value: any;
    };
    followUpQuestions: Question[];
  };
}

interface GenericStepProps {
  stepNumber: number;
  stepTitle: string;
  questions: Question[];
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onContinue: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  isLoading?: boolean;
}

export default function GenericStep({
  stepNumber,
  stepTitle,
  questions,
  data,
  onUpdate,
  onContinue,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  isLoading = false,
}: GenericStepProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const currentQ = questions[currentQuestion];

  // Get all questions including compound follow-ups
  const getAllQuestions = () => {
    const allQuestions: Question[] = [];
    questions.forEach((question) => {
      allQuestions.push(question);
      if (question.compound) {
        const conditionMet =
          data[question.compound.condition.field] ===
          question.compound.condition.value;
        if (conditionMet) {
          allQuestions.push(...question.compound.followUpQuestions);
        }
      }
    });
    return allQuestions;
  };

  const allQuestions = getAllQuestions();
  const currentQInAll = allQuestions[currentQuestion];

  // Initialize searchTerm when current question changes
  useEffect(() => {
    if (currentQInAll.type === 'text') {
      const currentValue = data[currentQInAll.key];
      setSearchTerm(currentValue ? String(currentValue) : '');
    } else {
      setSearchTerm('');
    }
  }, [currentQuestion, currentQInAll.key, currentQInAll.type, data]);
  const filteredSuggestions = searchTerm
    ? currentQInAll.suggestions
        .filter((suggestion) =>
          suggestion
            .toLowerCase()
            .includes(String(searchTerm || '').toLowerCase())
        )
        .slice(0, 4)
    : currentQInAll.suggestions.slice(0, 4);

  const handleInputChange = (value: string) => {
    const stringValue = String(value || '');
    setSearchTerm(stringValue);
    onUpdate({ [currentQInAll.key]: stringValue });
  };

  const handleFileChange = (files: File[]) => {
    onUpdate({ [currentQInAll.key]: files });
  };

  const handleDateChange = (date: Date | undefined) => {
    onUpdate({ [currentQInAll.key]: date?.toDateString() });
  };

  const handleSuggestionClick = (suggestion: string) => {
    onUpdate({ [currentQInAll.key]: suggestion });
    setSearchTerm(suggestion);
  };

  const nextQuestion = () => {
    if (currentQuestion < allQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      const nextQ = allQuestions[currentQuestion + 1];
      if (nextQ.type === 'text') {
        setSearchTerm((data[nextQ.key] as string) || '');
      }
    } else {
      console.log(`${stepTitle} step completed, calling onContinue`);
      onContinue();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      const prevQ = allQuestions[currentQuestion - 1];
      if (prevQ.type === 'text') {
        setSearchTerm((data[prevQ.key] as string) || '');
      }
    }
  };

  const isCurrentQuestionValid = () => {
    const value = data[currentQInAll.key];
    // If the question is optional, it's always valid (can be skipped)
    if (currentQInAll.optional) {
      return true;
    }
    if (currentQInAll.type === 'file') {
      return Array.isArray(value) && value.length > 0;
    }
    if (currentQInAll.type === 'boolean') {
      return value === true || value === false;
    }
    return !!value;
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800'>
      {/* Top Progress Bar */}
      <div className='sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700'>
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${((currentQuestion + 1) / allQuestions.length) * 100}%`,
          }}
          className='h-2 bg-gradient-to-r from-green-500 to-blue-500'
          transition={{ duration: 0.5 }}
        />
        <div className='px-8 py-4'>
          <div className='flex items-center justify-between'>
            <h2 className='text-xl font-bold text-white'>{stepTitle}</h2>
            <span className='text-slate-300 text-sm'>
              {currentQuestion + 1} of {allQuestions.length}
            </span>
          </div>
        </div>
      </div>

      <div className='flex h-screen'>
        {/* Left Sidebar - Steps Progress */}
        <StepNavigation
          currentStep={stepNumber}
          completedSteps={completedSteps}
          onStepClick={onStepChange}
        />

        {/* Middle - Main Content */}
        <div className='flex-1 p-8 overflow-y-auto pb-32'>
          <div className='max-w-2xl mx-auto'>
            {/* Back Button */}
            {currentQuestion > 0 && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={prevQuestion}
                className='mb-6 bg-slate-700/80 hover:bg-slate-600 text-white p-3 rounded-full transition-all duration-200 shadow-lg backdrop-blur-sm'
              >
                <ChevronLeft className='w-6 h-6' />
              </motion.button>
            )}

            <AnimatePresence mode='wait'>
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className='space-y-8'
              >
                <div className='bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 shadow-xl'>
                  <h2 className='text-3xl font-bold text-white mb-6 leading-tight'>
                    {currentQInAll.title}
                  </h2>

                  {/* Input Field */}
                  {currentQInAll.type === 'text' && (
                    <div className='relative group mb-6'>
                      <Search className='absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 w-6 h-6 z-10' />
                      <Input
                        value={searchTerm}
                        onChange={(e) => handleInputChange(e.target.value)}
                        placeholder={currentQInAll.placeholder}
                        className='pl-14 h-16 text-xl bg-slate-800/80 backdrop-blur-sm border-2 border-slate-600 text-white placeholder:text-slate-400 focus:border-green-500 focus:ring-green-500/20 focus:bg-slate-800 rounded-xl transition-all duration-300 shadow-lg'
                        autoFocus
                      />
                    </div>
                  )}

                  {/* Boolean Input */}
                  {currentQInAll.type === 'boolean' && (
                    <div className='mb-6'>
                      <div className='grid grid-cols-2 gap-4'>
                        <motion.button
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() =>
                            onUpdate({ [currentQInAll.key]: true })
                          }
                          className={`p-6 rounded-xl border-2 transition-all duration-300 text-center shadow-lg ${
                            data[currentQInAll.key] === true
                              ? 'border-green-500 bg-green-500/15 text-green-400 shadow-green-500/25'
                              : 'border-slate-600 bg-slate-800/60 text-slate-200 hover:border-slate-500 hover:bg-slate-700/60 backdrop-blur-sm'
                          }`}
                        >
                          <span className='font-semibold text-xl'>Yes</span>
                        </motion.button>
                        <motion.button
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() =>
                            onUpdate({ [currentQInAll.key]: false })
                          }
                          className={`p-6 rounded-xl border-2 transition-all duration-300 text-center shadow-lg ${
                            data[currentQInAll.key] === false
                              ? 'border-green-500 bg-green-500/15 text-green-400 shadow-green-500/25'
                              : 'border-slate-600 bg-slate-800/60 text-slate-200 hover:border-slate-500 hover:bg-slate-700/60 backdrop-blur-sm'
                          }`}
                        >
                          <span className='font-semibold text-xl'>No</span>
                        </motion.button>
                      </div>
                    </div>
                  )}

                  {/* File Upload */}
                  {currentQInAll.type === 'file' && (
                    <div className='mb-6'>
                      <FileUpload
                        onFileChange={handleFileChange}
                        value={(data[currentQInAll.key] as File[]) || []}
                        multiple
                        accept={{
                          'image/*': ['.png', '.jpg', '.jpeg'],
                          'application/pdf': ['.pdf'],
                        }}
                      />
                    </div>
                  )}

                  {/* Date Picker */}
                  {currentQInAll.type === 'date' && (
                    <div className='mb-4'>
                      <DropdownDatePicker
                        date={
                          (data[currentQInAll.key] as Date) ||
                          new Date(data[currentQInAll.key])
                        }
                        onDateChange={handleDateChange}
                        placeholder={currentQInAll.placeholder}
                        label={currentQInAll.title}
                      />
                    </div>
                  )}

                  {/* Popular Choices - Only for text inputs */}
                  {currentQInAll.type === 'text' &&
                    filteredSuggestions.length > 0 && (
                      <div className='space-y-4'>
                        <Label className='text-slate-300 text-lg font-semibold'>
                          {searchTerm
                            ? 'Matching suggestions:'
                            : 'Popular choices:'}
                        </Label>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                          {filteredSuggestions.map((suggestion, index) => (
                            <motion.button
                              key={suggestion}
                              initial={{ opacity: 0, scale: 0.9, y: 20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleSuggestionClick(suggestion)}
                              className={`p-5 rounded-xl border-2 transition-all duration-300 text-left min-h-[70px] flex items-center shadow-lg ${
                                data[currentQInAll.key] === suggestion
                                  ? 'border-green-500 bg-green-500/15 text-green-400 shadow-green-500/25'
                                  : 'border-slate-600 bg-slate-800/60 text-slate-200 hover:border-slate-500 hover:bg-slate-700/60 backdrop-blur-sm'
                              }`}
                            >
                              <span className='font-semibold text-base leading-tight break-words'>
                                {suggestion}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Sidebar - Progress */}
        <div className='w-96 bg-slate-800/50 backdrop-blur-sm border-l border-slate-700 p-6 overflow-y-auto'>
          <div className='flex items-center justify-between mb-6'>
            <h3 className='text-lg font-semibold text-white'>Your Progress</h3>
            <span className='text-sm text-slate-400'>
              {
                Object.values(data).filter((val) =>
                  Array.isArray(val) ? val.length > 0 : !!val
                ).length
              }
              /{allQuestions.length} completed
            </span>
          </div>

          {/* Question Navigation */}
          <div className='space-y-3'>
            {allQuestions.map((q, index) => {
              const value = data[q.key];
              const isCompleted = Array.isArray(value)
                ? value.length > 0
                : !!value;
              const isAccessible = isCompleted || index <= currentQuestion;

              return (
                <motion.button
                  key={q.key}
                  onClick={() => {
                    if (isAccessible) {
                      setCurrentQuestion(index);
                      if (q.type === 'text') {
                        setSearchTerm((data[q.key] as string) || '');
                      }
                    }
                  }}
                  disabled={!isAccessible}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                    index === currentQuestion
                      ? 'border-green-500 bg-green-500/15 text-green-400'
                      : isCompleted
                      ? 'border-green-600/50 bg-green-600/10 text-green-300 hover:bg-green-600/20'
                      : isAccessible
                      ? 'border-slate-600 bg-slate-700/30 text-slate-400 hover:bg-slate-700/50'
                      : 'border-slate-700 bg-slate-800/30 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <div className='flex items-center space-x-3'>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isCompleted
                          ? 'bg-green-500 text-white'
                          : index === currentQuestion
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-600 text-slate-400'
                      }`}
                    >
                      {isCompleted ? '✓' : index + 1}
                    </div>
                    <div className='flex-1 min-w-0'>
                      <p className='text-sm font-medium truncate'>{q.title}</p>
                      {isCompleted && (
                        <p className='text-xs opacity-75 truncate mt-1'>
                          {Array.isArray(value)
                            ? `${value.length} files`
                            : (value as string)}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky Continue Button */}
      <div className='fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-sm border-t border-slate-700 p-6'>
        <div className='max-w-2xl mx-auto'>
          <div className='flex gap-4'>
            {currentQInAll.optional && (
              <Button
                onClick={nextQuestion}
                size='lg'
                variant='outline'
                className='flex-1 bg-transparent border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white font-bold py-4 rounded-xl text-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]'
              >
                Skip
              </Button>
            )}
            <Button
              onClick={nextQuestion}
              disabled={!isCurrentQuestionValid() || isLoading}
              size='lg'
              className={`${
                currentQInAll.optional ? 'flex-1' : 'w-full'
              } bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 rounded-xl text-xl shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]`}
            >
              {isLoading
                ? 'Saving...'
                : currentQuestion === allQuestions.length - 1
                ? continueButtonText
                : 'Continue'}
              <motion.div
                animate={{
                  x: isCurrentQuestionValid() && !isLoading ? [0, 8, 0] : 0,
                }}
                transition={{
                  duration: 1.5,
                  repeat:
                    isCurrentQuestionValid() && !isLoading
                      ? Number.POSITIVE_INFINITY
                      : 0,
                }}
                className='ml-3 text-xl'
              >
                {isLoading ? '⏳' : '→'}
              </motion.div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
