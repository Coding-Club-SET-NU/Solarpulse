import React from 'react';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signInAnonymously } from 'firebase/auth';
import { Sun, LogIn, UserCircle } from 'lucide-react';

export const Auth: React.FC = () => {
  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Auth error:', error);
    }
  };

  const handleDemoSignIn = async () => {
    try {
      await signInAnonymously(auth);
    } catch (error) {
      console.error('Demo Auth error:', error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="bg-white dark:bg-stone-900 p-8 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 max-w-md w-full text-center">
        <div className="bg-amber-50 dark:bg-amber-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Sun className="h-8 w-8 text-amber-500" />
        </div>
        <h2 className="text-2xl font-bold mb-2 dark:text-white">Welcome to SolarPulse</h2>
        <p className="text-stone-500 dark:text-stone-400 mb-8">
          Sign in to save your solar projects and track your energy transition.
        </p>
        <button
          onClick={handleSignIn}
          className="w-full flex items-center justify-center space-x-3 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 px-6 py-3 rounded-xl font-medium hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors mb-4"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" referrerPolicy="no-referrer" />
          <span>Continue with Google</span>
        </button>

        <button
          onClick={handleDemoSignIn}
          className="w-full flex items-center justify-center space-x-3 bg-amber-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-amber-600 transition-colors"
        >
          <UserCircle className="h-5 w-5" />
          <span>Try Demo Login (Free)</span>
        </button>
      </div>
    </div>
  );
};
