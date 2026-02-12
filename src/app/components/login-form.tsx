'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth, initiateEmailSignIn, initiateGoogleSignIn, sendPasswordReset, useUser } from '@/firebase';
import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { firebaseConfig } from '@/firebase/config';

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const checkFirebaseConfig = () => {
    // Check if the config values are still placeholders
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey.includes('your-api-key')) {
        setError('Firebase is not configured. Please add your project keys to the .env file.');
        return false;
    }
    return true;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsSubmitting(true);
    setError(null);
    
    if (!checkFirebaseConfig()) {
        setIsSubmitting(false);
        return;
    }

    try {
        await initiateEmailSignIn(auth, email, password);
        // On success, the onAuthStateChanged listener in FirebaseProvider will trigger the redirect.
    } catch (e: any) {
        console.error("Login Error:", e); // For debugging
        if (e.code === 'auth/user-not-found' || e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential') {
            setError('Invalid email or password. Please try again.');
        } else if (e.code === 'auth/invalid-api-key') {
            setError('Firebase configuration error. Please check your .env file.');
        } else {
            setError('An unexpected error occurred during login. Please check the console for details.');
        }
        setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) return;
    setIsSubmitting(true);
    setError(null);

    if (!checkFirebaseConfig()) {
        setIsSubmitting(false);
        return;
    }

    try {
        await initiateGoogleSignIn(auth);
    } catch (e: any) {
        console.error("Google Login Error:", e); // For debugging
        if (e.code === 'auth/invalid-api-key' || (e.message && e.message.includes('API key'))) {
            setError('Firebase configuration error. Please check your .env file.');
        } else if (e.code === 'auth/popup-closed-by-user') {
            // This is not really an error, so we just stop submitting.
        }
        else {
            setError('Failed to sign in with Google. Please try again.');
        }
        setIsSubmitting(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
        toast({
            variant: "destructive",
            title: "Email required",
            description: "Please enter your email address to reset your password.",
        });
        return;
    }
    if (!auth) return;

    try {
        await sendPasswordReset(auth, email);
        toast({
            title: "Password Reset Email Sent",
            description: `If an account exists for ${email}, a password reset link has been sent.`,
        });
    } catch (error) {
        console.error("Password Reset Error:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to send password reset email.",
        });
    }
  }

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
                <Button
                    type="button"
                    variant="link"
                    onClick={handlePasswordReset}
                    className="ml-auto inline-block text-sm text-primary/80 hover:text-primary hover:underline h-auto p-0"
                >
                    Forgot password?
                </Button>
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
        <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                Or continue with
                </span>
            </div>
        </div>
         <Button variant="outline" className="w-full" onClick={handleGoogleLogin} disabled={isSubmitting}>
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 177.2 56.4l-64.4 64.4c-33.3-31.9-76.4-51.4-123.3-51.4-96.9 0-175.8 78.8-175.8 176s78.9 176 175.8 176c103.5 0 152.1-73.4 158.3-108.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
            Google
        </Button>
    </>
  );
}
