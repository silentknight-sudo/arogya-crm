'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

export function initializeFirebase() {
  try {
    const firebaseApp = !getApps().length
      ? initializeApp(firebaseConfig)
      : getApp();

    return {
      firebaseApp,
      auth: getAuth(firebaseApp),
      firestore: getFirestore(firebaseApp)
    };
  } catch (e: any) {
    console.error("FATAL: Could not initialize Firebase. Please check your .env file and Firebase project settings.", e);
    // Return dummy objects to prevent app from crashing on destructure
    return {
        firebaseApp: null,
        auth: null,
        firestore: null,
    } as any;
  }
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
