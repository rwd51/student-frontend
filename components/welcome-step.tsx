'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAtomValue } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';

interface WelcomeStepProps {
  onContinue: () => void;
}

export default function WelcomeStep({ onContinue }: WelcomeStepProps) {
  const [showContent, setShowContent] = useState(true);
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });
  const userProfile = useAtomValue(myProfileAtom);
  const userName = userProfile?.name;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }
  }, []);

  const handleContinue = () => {
    setShowContent(false);
    // Delay the step transition to allow avatar to move first
    setTimeout(() => {
      onContinue();
    }, 800);
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen p-8 relative'>
      {/* Avatar - Stays on screen during transition */}
      <motion.div
        initial={{ scale: 0, y: 50 }}
        animate={
          showContent
            ? { scale: 1, y: 0, x: 0 }
            : {
                scale: 0.6,
                x: -windowSize.width * 0.35,
                y: -windowSize.height * 0.35,
              }
        }
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 25,
          delay: showContent ? 0.2 : 0,
          duration: showContent ? 0.6 : 0.8,
        }}
        className='relative mb-12 z-20'
      >
        <div className='relative'>
          <div className='w-48 h-48 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-green-300 overflow-hidden'>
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

          {/* Speech Bubble - Proper Duolingo Style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: showContent ? 1 : 0,
              scale: showContent ? 1 : 0.8,
            }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className='absolute -top-16 -right-12 bg-slate-800 text-white px-8 py-6 rounded-3xl shadow-2xl border-2 border-slate-700'
            style={{ minWidth: '240px' }}
          >
            <div className='text-center'>
              <p className='font-bold text-2xl leading-relaxed text-white'>
                Hi{userName ? `, ${userName}` : ' there'}!
                <br />
                I'm Priyo!
              </p>
            </div>
            {/* Speech bubble tail - pointing to avatar */}
            <div className='absolute bottom-4 left-8 w-0 h-0 border-r-16 border-t-12 border-b-12 border-r-slate-800 border-t-transparent border-b-transparent'></div>
          </motion.div>
        </div>
      </motion.div>

      {/* Content that disappears */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className='text-center space-y-8 max-w-lg'
          >
            <h2 className='text-4xl font-bold text-white'>
              Ready to begin{userName ? `, ${userName}` : ''}?
            </h2>
            <p className='text-xl text-slate-300 leading-relaxed'>
              Let's create your academic profile for studying abroad!
            </p>

            <motion.div className='pt-4'>
              <Button
                onClick={handleContinue}
                size='lg'
                className='bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold px-10 py-5 rounded-full text-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105'
              >
                Continue
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
