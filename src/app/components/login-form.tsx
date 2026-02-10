'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth, initiateEmailSignIn, initiateAnonymousSignIn, useUser } from '@/firebase';
import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsSubmitting(true);
    setError(null);
    try {
        initiateEmailSignIn(auth, email, password);
    } catch (e: any) {
        setError(e.message);
    } finally {
        // Don't set isSubmitting to false here because we are navigating away.
        // If there's an error, the user listener will show it.
    }
  };

  const handleGuestLogin = () => {
    if (!auth) return;
    setIsSubmitting(true);
    setError(null);
    try {
        initiateAnonymousSignIn(auth);
    } catch (e: any) {
        setError(e.message);
    }
  };

  if (isUserLoading || user) {
    return <div className="flex justify-center items-center h-24"><Loader2 className="animate-spin" /></div>;
  }

  return (
    <>
        <form onSubmit={handleSubmit} className="grid gap-4">
        {error && <p className="text-destructive text-sm text-center">{error}</p>}
        <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
            id="email"
            type="email"
            placeholder="manager@arogyabio.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            />
        </div>
        <div className="grid gap-2">
            <div className="flex items-center">
            <Label htmlFor="password">Password</Label>
            <Link
                href="#"
                className="ml-auto inline-block text-sm text-primary/80 hover:text-primary hover:underline"
            >
                Forgot password?
            </Link>
            </div>
            <Input 
                id="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting}
            />
        </div>
        <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="animate-spin" /> : 'Login'}
        </Button>
        </form>
         <Button variant="outline" className="w-full" onClick={handleGuestLogin} disabled={isSubmitting}>
            Sign in as Guest
        </Button>
    </>
  );
}
