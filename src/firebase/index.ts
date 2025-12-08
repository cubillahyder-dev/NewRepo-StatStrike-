"use client";

import { firebaseConfig, hasCompleteFirebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!getApps().length) {
    // Try to initialize without args so Firebase hosting can inject options.
    let firebaseApp: FirebaseApp | undefined;
    try {
      firebaseApp = initializeApp();
    } catch (e) {
      const hasEnv = hasCompleteFirebaseConfig();
      if (process.env.NODE_ENV === 'production') {
        if (!hasEnv) {
          // In production we want a clear error rather than silently falling back to a possibly missing config
          throw new Error(
            'Firebase initialization failed: no hosting-provided options and no NEXT_PUBLIC_FIREBASE_* environment variables present. Please provide Firebase options via hosting or env vars.'
          );
        }
      } else {
        // In development, log info and fall back to the embedded config for convenience.
        if (hasEnv) {
          console.info('Automatic initialization failed; falling back to env-provided Firebase options.');
        } else {
          console.warn('Automatic initialization failed. Falling back to embedded firebase config for development.', e);
        }
      }

      firebaseApp = initializeApp(firebaseConfig);
    }

    return getSdks(firebaseApp!);
  }

  // If already initialized, return the SDKs with the already initialized App
  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
