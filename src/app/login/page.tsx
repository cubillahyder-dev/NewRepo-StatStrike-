'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { FistIcon } from '@/components/icons';
import { useAuth } from '@/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
} from 'firebase/auth';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters long.'),
});

export default function LoginPage() {
  const { toast } = useToast();
  const auth = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleAuthAction = async (action: 'signIn' | 'signUp') => {
    setIsLoading(true);
    setAuthError(null);
    const { email, password } = form.getValues();

    try {
      if (action === 'signIn') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      toast({
        title: `Successfully ${action === 'signIn' ? 'signed in' : 'signed up'}!`,
        description: `Welcome to Stat Strike!`,
      });
      router.push('/dashboard');
    } catch (error: any) {
      console.error(error);
      const friendlyMessage =
        error.code === 'auth/user-not-found' ? 'No account found with this email.'
        : error.code === 'auth/wrong-password' ? 'Incorrect password. Please try again.'
        : error.code === 'auth/email-already-in-use' ? 'An account already exists with this email.'
        : 'An unexpected error occurred. Please try again.';
      setAuthError(friendlyMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnonymousSignIn = async () => {
    setIsLoading(true);
    setAuthError(null);
    try {
        await signInAnonymously(auth);
        toast({
            title: 'Signed in anonymously',
            description: 'You can explore the app. Sign up to save your progress.',
        });
        router.push('/dashboard');
    } catch (error) {
        console.error(error);
        setAuthError('Could not sign in anonymously. Please try again.');
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <FistIcon className="size-12 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">Welcome to Stat Strike</CardTitle>
          <CardDescription>
            Sign in or create an account to start training
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-6"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               {authError && (
                <p className="text-sm font-medium text-destructive">{authError}</p>
              )}
              <div className="flex flex-col gap-4">
                <Button
                  type="button"
                  className="w-full"
                  onClick={() => handleAuthAction('signIn')}
                  disabled={isLoading}
                >
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign In
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => handleAuthAction('signUp')}
                  disabled={isLoading}
                >
                   {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign Up
                </Button>
                 <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={handleAnonymousSignIn}
                  disabled={isLoading}
                >
                   {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Continue as Guest
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
