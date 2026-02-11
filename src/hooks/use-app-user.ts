'use client';

import { useUser as useAuthUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { UserProfile } from '@/lib/types';
import type { User } from 'firebase/auth';

// The `WithId` utility will add the `id` field.
export type AppUser = User & UserProfile & { id: string };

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

  // The `useDoc` hook returns `data` which includes the document `id`.
  const { data: userProfile, isLoading: isProfileLoading, error: profileError } = useDoc<UserProfile>(userProfileRef);

  const isLoading = isAuthUserLoading || (!!authUser && isProfileLoading);
  
  // The user profile from `useDoc` already has the `id`.
  const user = authUser && userProfile ? { ...authUser, ...userProfile } : null;

  return { user: user as AppUser | null, isLoading, error: authError || profileError };
}

    