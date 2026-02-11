'use client';

import { useUser as useAuthUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { UserProfile } from '@/lib/types';
import type { User } from 'firebase/auth';

// Combine Firebase Auth User with Firestore UserProfile
export type AppUser = User & UserProfile;

interface UseAppUserResult {
    user: AppUser | null;
    isLoading: boolean;
    error: Error | null;
}

export function useAppUser(): UseAppUserResult {
  const { user: authUser, isUserLoading: isAuthUserLoading, userError: authError } = useAuthUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !authUser) return null;
    return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);

  const { data: userProfile, isLoading: isProfileLoading, error: profileError } = useDoc<UserProfile>(userProfileRef);

  const isLoading = isAuthUserLoading || (!!authUser && isProfileLoading);
  
  const user = authUser && userProfile ? { ...authUser, ...userProfile } : null;

  return { user: user as AppUser | null, isLoading, error: authError || profileError };
}

    