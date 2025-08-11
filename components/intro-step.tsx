'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { GraduationCap, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';

interface IntroStepProps {
  onContinue: () => void;
}

export default function IntroStep({ onContinue }: IntroStepProps) {
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });
  const userProfile = useAtomValue(myProfileAtom);
  const userName = userProfile?.name;

  const handleContinue = () => {
    // No API call for intro step - just continue to next step
    onContinue();
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });

      const handleResize = () => {
        setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      };

      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
      className='flex flex-col items-center justify-center min-h-screen p-8 text-center'
    >
      {/* Animated Background Elements */}
      <div className='absolute inset-0 overflow-hidden'>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className='absolute w-2 h-2 bg-blue-400/20 rounded-full'
            initial={{
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
              scale: 0,
            }}
            animate={{
              scale: [0, 1, 0],
              y: [null, -100],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 20,
          delay: 0.2,
        }}
        className='relative mb-8'
      >
        <div className='w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-2xl'>
          <GraduationCap className='w-16 h-16 text-white' />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: 'linear',
            }}
            className='absolute -top-2 -right-2'
          >
            <Sparkles className='w-8 h-8 text-yellow-400' />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className='space-y-6 max-w-md'
      >
        <h1 className='text-4xl font-bold text-white'>
          Welcome{userName ? `, ${userName}` : ''} to
          <span className='block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400'>
            Priyo
          </span>
        </h1>

        <p className='text-lg text-slate-300 leading-relaxed'>
          {userName ? `${userName}, your` : 'Your'} journey to study abroad
          starts here! Let's create your profile and help you connect with the
          best opportunities worldwide.
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className='mt-12'
      >
        <Button
          onClick={handleContinue}
          size='lg'
          className='bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105'
        >
          Get Started
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            className='ml-2'
          >
            →
          </motion.div>
        </Button>
      </motion.div>
    </motion.div>
  );
}
