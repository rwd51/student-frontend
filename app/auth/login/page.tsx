'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AuthData, setAuthData } from '@/lib/auth';
import { motion } from 'framer-motion';
import { CheckCircle, Loader2 } from 'lucide-react';
import AgentApi from '@/lib/api';
import { useSetAtom } from 'jotai';
import { myProfileAtom } from '@/store/authAtoms';

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setMyProfile = useSetAtom(myProfileAtom);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  );
  const [message, setMessage] = useState('Processing authentication...');

  useEffect(() => {
    const handleAuthCallback = async () => {
      let user;
      try {
        // Get JWT token from the 'q' parameter
        const jwtToken = searchParams.get('q');

        if (!jwtToken) {
          setStatus('error');
          setMessage(
            'Missing authentication token. Please try logging in again.'
          );
          return;
        }

        // Store the JWT token first
        const token = jwtToken;
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', token);
        }

        // Fetch user profile data from API
        let userName, userEmail, userCountry, profileImage;
        try {
          const response = await AgentApi.get('/user/');
          const userData = response.data?.results[0];
          user = {
            id: userData?.id,
            name: userData?.first_name
              ? userData?.first_name
              : userData?.last_name,
            email: userData?.email_address,
            country: userData?.user_address?.country,
            profileImage:
              userData?.profile_image_icon || userData?.avatar || null,
          };
          // Set the complete user profile in the atom
          setMyProfile({
            id: userData?.id || null,
            name: user?.name || null,
            email: user?.email || null,
            country: user?.country || null,
            profileImage: user?.profileImage || null,
          });

          typeof window !== 'undefined' &&
            localStorage.setItem('userCountry', user?.country);
          typeof window !== 'undefined' &&
            localStorage.setItem('user', JSON.stringify(user));

          // Extract for auth data storage
          userName = user?.name;
          userEmail = user?.email;
          userCountry = user?.country;
          profileImage = userData?.profile_image || userData?.avatar || '';
        } catch (error) {
          console.log(error);
          setStatus('error');
          setMessage(
            'Failed to fetch user profile. Please try logging in again.'
          );
          return;
        }

        // Store auth data in localStorage
        const authData: AuthData = {
          profileImage: profileImage || '',
          token,
          user: {
            id: user?.id || null,
            name: userName,
            email: userEmail,
            country: userCountry,
          },
          userCountry,
        };

        setAuthData(authData);

        setStatus('success');
        setMessage('Authentication successful! Redirecting to onboarding...');

        // Use CSS transition for smooth progress animation
        setTimeout(() => {
          router.push('/?step=intro');
        }, 2000);
      } catch (error) {
        console.error('Auth callback error:', error);
        setStatus('error');
        setMessage('Authentication failed. Please try again.');
      }
    };

    handleAuthCallback();
  }, [searchParams, router]);

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center'>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className='bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 max-w-md w-full mx-4'
      >
        <div className='text-center'>
          {status === 'loading' && (
            <div className='flex flex-col items-center space-y-4'>
              <Loader2 className='w-12 h-12 text-blue-400 animate-spin' />
              <h2 className='text-xl font-semibold text-white'>Processing</h2>
              <p className='text-slate-300'>{message}</p>
            </div>
          )}

          {status === 'success' && (
            <div className='flex flex-col items-center space-y-4'>
              <CheckCircle className='w-12 h-12 text-green-400' />
              <h2 className='text-xl font-semibold text-white'>Success!</h2>
              <p className='text-slate-300'>{message}</p>
              <div className='w-full bg-slate-700 rounded-full h-2 mt-4'>
                <div
                  className='bg-green-400 h-2 rounded-full transition-all duration-2000 ease-out'
                  style={{
                    width: '100%',
                  }}
                ></div>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className='flex flex-col items-center space-y-4'>
              <div className='w-12 h-12 bg-red-500 rounded-full flex items-center justify-center'>
                <span className='text-white text-xl font-bold'>!</span>
              </div>
              <h2 className='text-xl font-semibold text-white'>Error</h2>
              <p className='text-slate-300'>{message}</p>
              <button
                onClick={() => router.push('/')}
                className='mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
              >
                Go Back
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
