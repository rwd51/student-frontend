'use client';

import type React from 'react';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Shield, Users, BookOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  const handleLoginClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const authBase = 'https://test-accounts.priyo.com';
    const redirectTo = 'http://localhost:3000/auth/login';

    // const loginUrl = `${authBase}/login/?next=${encodeURIComponent(
    //   redirectTo
    // )}`;

    const loginUrl = `${authBase}/login/?next=http://localhost:3000/auth/login`;

    // const loginUrl =
    //   'https://test-accounts.priyo.com/login/http%3A%2F%2Flocalhost%3A3000%2Fauth%2Flogin';

    window.location.assign(loginUrl);
  };
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800'>
      {/* Navigation */}
      <nav className='relative z-50 px-6 py-4'>
        <div className='max-w-7xl mx-auto flex items-center justify-between'>
          <div className='flex items-center space-x-2'>
            <div className='w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center'>
              <BookOpen className='w-5 h-5 text-white' />
            </div>
            <span className='text-xl font-bold text-white'>Priyo</span>
          </div>
          <Button
            onClick={handleLoginClick}
            className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-200 transform hover:scale-105'
          >
            Sign In
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='relative px-6 py-20'>
        <div className='max-w-7xl mx-auto text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className='text-5xl md:text-7xl font-bold text-white mb-6'>
              Your Journey to
              <span className='text-blue-400 block'>Global Education</span>
            </h1>
            <p className='text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto'>
              Streamlined onboarding process for international students.
              Complete your application with ease and confidence.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button
                onClick={handleLoginClick}
                size='lg'
                className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 transform hover:scale-105'
              >
                Get Started
                <ArrowRight className='ml-2 w-5 h-5' />
              </Button>
              <Button
                variant='outline'
                size='lg'
                className='border-slate-600 text-white hover:bg-slate-700 px-8 py-4 text-lg rounded-lg transition-all duration-200'
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className='px-6 py-20'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl font-bold text-white mb-4'>
              Why Choose Priyo?
            </h2>
            <p className='text-xl text-slate-300 max-w-2xl mx-auto'>
              Experience a seamless application process designed for
              international students
            </p>
          </motion.div>

          <div className='grid md:grid-cols-3 gap-8'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className='bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700'
            >
              <div className='w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-6'>
                <Globe className='w-6 h-6 text-white' />
              </div>
              <h3 className='text-xl font-semibold text-white mb-4'>
                Global Reach
              </h3>
              <p className='text-slate-300'>
                Connect with universities worldwide and explore educational
                opportunities across borders.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className='bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700'
            >
              <div className='w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-6'>
                <Shield className='w-6 h-6 text-white' />
              </div>
              <h3 className='text-xl font-semibold text-white mb-4'>
                Secure & Reliable
              </h3>
              <p className='text-slate-300'>
                Your data is protected with enterprise-grade security and
                privacy measures.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className='bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700'
            >
              <div className='w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-6'>
                <Users className='w-6 h-6 text-white' />
              </div>
              <h3 className='text-xl font-semibold text-white mb-4'>
                Expert Support
              </h3>
              <p className='text-slate-300'>
                Get guidance from experienced advisors throughout your
                application journey.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='px-6 py-20'>
        <div className='max-w-4xl mx-auto text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className='bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12'
          >
            <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
              Ready to Start Your Journey?
            </h2>
            <p className='text-xl text-blue-100 mb-8'>
              Join thousands of students who have successfully applied through
              our platform.
            </p>
            <Button
              onClick={handleLoginClick}
              size='lg'
              className='bg-white text-blue-600 hover:bg-slate-100 px-8 py-4 text-lg rounded-lg transition-all duration-200 transform hover:scale-105'
            >
              Begin Your Application
              <ArrowRight className='ml-2 w-5 h-5' />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className='px-6 py-12 border-t border-slate-700'>
        <div className='max-w-7xl mx-auto text-center'>
          <p className='text-slate-400'>© 2024 Priyo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
