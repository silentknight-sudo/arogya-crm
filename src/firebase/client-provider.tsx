'use client';

import React, { useMemo, type ReactNode, useState, useEffect } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const firebaseServices = useMemo(() => {
    // This will only run on the client, preventing build-time errors.
    if (typeof window !== 'undefined') {
      return initializeFirebase();
    }
    // Return dummy services for server-side pass
    return { firebaseApp: null, auth: null, firestore: null } as any;
  }, []); 

  // On the server or before the client has mounted, we render nothing.
  // This prevents any component that relies on Firebase from causing a build error.
  if (!isClient) {
    return null;
  }

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
