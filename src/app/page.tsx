import Image from 'next/image';
import { LoginForm } from '@/app/components/login-form';
import { placeholderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const loginImage = placeholderImages.find(p => p.id === 'login-background');
  
  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="font-headline text-3xl font-bold">ArogyaCRM</h1>
            <p className="text-balance text-muted-foreground">
              Enter your credentials to access your dashboard
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {loginImage && (
          <Image
            src={loginImage.imageUrl}
            alt={loginImage.description}
            fill
            className="object-cover dark:brightness-[0.3]"
            data-ai-hint={loginImage.imageHint}
          />
        )}
      </div>
    </div>
  );
}
