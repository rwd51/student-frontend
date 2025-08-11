'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, GraduationCap, FileText, MapPin } from 'lucide-react';

interface SuccessStepProps {
  universityData: {
    institution_name: string;
    degree_title: string;
    field_of_study: string;
    start_date: string;
    end_date: string;
  };
  addressData: {
    country: string;
    address_line_1: string;
    address_line_2: string;
    city: string;
    district: string;
    thana: string;
    state: string;
    postal_code: string;
  };
  passportData: {
    passport_issue_place: string;
    passport_number: string;
    passport_issue_date: string;
    passport_expiry_date: string;
  };
}

export default function SuccessStep({
  universityData,
  addressData,
  passportData,
}: SuccessStepProps) {
  useEffect(() => {
    // Confetti effect or celebration animation can be added here
    console.log('Profile completed successfully!');
  }, []);

  const handleDownloadProfile = () => {
    const profileData = {
      university: universityData,
      address: addressData,
      passport: passportData,
      completedAt: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(profileData, null, 2);
    const dataUri =
      'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

    const exportFileDefaultName = 'academic-profile.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-8'>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className='max-w-4xl w-full'
      >
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className='text-center mb-12'
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            className='inline-flex items-center justify-center w-24 h-24 bg-green-500 rounded-full mb-6'
          >
            <CheckCircle className='w-12 h-12 text-white' />
          </motion.div>

          <h1 className='text-4xl font-bold text-white mb-4'>
            Profile Complete! 🎉
          </h1>
          <p className='text-xl text-slate-300'>
            Your academic profile has been successfully created and saved.
          </p>
        </motion.div>

        {/* Profile Summary Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className='bg-slate-800/60 backdrop-blur-sm border-slate-700 h-full'>
              <CardContent className='p-6'>
                <div className='flex items-center space-x-3 mb-4'>
                  <GraduationCap className='w-6 h-6 text-green-400' />
                  <h3 className='text-lg font-semibold text-white'>
                    Education
                  </h3>
                </div>
                <div className='space-y-2 text-sm'>
                  <p className='text-slate-300'>
                    <span className='font-medium'>University:</span>{' '}
                    {universityData.institution_name}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Degree:</span>{' '}
                    {universityData.degree_title}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Field:</span>{' '}
                    {universityData.field_of_study}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Duration:</span>{' '}
                    {universityData.start_date} - {universityData.end_date}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className='bg-slate-800/60 backdrop-blur-sm border-slate-700 h-full'>
              <CardContent className='p-6'>
                <div className='flex items-center space-x-3 mb-4'>
                  <MapPin className='w-6 h-6 text-blue-400' />
                  <h3 className='text-lg font-semibold text-white'>Address</h3>
                </div>
                <div className='space-y-2 text-sm'>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Country:</span>{' '}
                    {addressData.country}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Address:</span>{' '}
                    {addressData.address_line_1}
                    {addressData.address_line_2 &&
                      `, ${addressData.address_line_2}`}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>District:</span>{' '}
                    {addressData.district}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Thana:</span>{' '}
                    {addressData.thana}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Postal:</span>{' '}
                    {addressData.postal_code}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Passport Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <Card className='bg-slate-800/60 backdrop-blur-sm border-slate-700 h-full'>
              <CardContent className='p-6'>
                <div className='flex items-center space-x-3 mb-4'>
                  <FileText className='w-6 h-6 text-purple-400' />
                  <h3 className='text-lg font-semibold text-white'>Passport</h3>
                </div>
                <div className='space-y-2 text-sm'>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Number:</span>{' '}
                    {passportData.passport_number}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Issued:</span>{' '}
                    {passportData.passport_issue_place}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Issue Date:</span>{' '}
                    {passportData.passport_issue_date}
                  </p>
                  <p className='text-slate-300'>
                    <span className='font-medium'>Expiry:</span>{' '}
                    {passportData.passport_expiry_date}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className='flex flex-col sm:flex-row gap-4 justify-center'
        >
          <Button
            onClick={handleDownloadProfile}
            size='lg'
            className='bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]'
          >
            Download Profile
          </Button>

          <Button
            variant='outline'
            size='lg'
            className='border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white py-4 px-8 rounded-xl text-lg transition-all duration-300 bg-transparent'
            onClick={() => window.location.reload()}
          >
            Create Another Profile
          </Button>
        </motion.div>

        {/* Floating Avatar */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
          className='fixed bottom-8 right-8'
        >
          <div className='w-16 h-16 rounded-full overflow-hidden shadow-xl border-3 border-green-300'>
            <div className='w-full h-full bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex items-center justify-center'>
              <video
                autoPlay
                loop
                muted
                playsInline
                className='w-full h-full object-cover'
                style={{ transform: 'scale(1.2)' }}
              >
                <source src='/avatar.webm' type='video/webm' />
              </video>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
