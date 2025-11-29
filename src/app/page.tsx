'use client';

import { Button } from '@/components/ui/button';
import { FistIcon } from '@/components/icons';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

export default function LandingPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <FistIcon className="size-12 animate-pulse text-primary" />
        </div>
    );
  }

  if (user) {
    router.push('/dashboard');
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container z-40 bg-background">
        <div className="flex h-20 items-center justify-between py-6">
            <div className="flex items-center gap-2">
                <FistIcon className="size-8 text-primary" />
                <h1 className="text-xl font-bold">Stat Strike</h1>
            </div>
          <nav>
            <Button onClick={() => router.push('/login')}>Sign In</Button>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
            <h1 className="font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
              The Ultimate Training Companion for Martial Artists
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Track your workouts, compete in challenges, and get AI-powered insights to level up your skills.
            </p>
            <div className="space-x-4">
              <Button size="lg" onClick={() => router.push('/login')}>Join the Fight</Button>
            </div>
          </div>
        </section>
        <section
          id="features"
          className="container space-y-6 bg-slate-50/5 dark:bg-card py-8 md:py-12 lg:py-24 rounded-lg"
        >
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-bold text-2xl leading-[1.1] sm:text-3xl md:text-4xl">
              Features
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Stat Strike is packed with features to help you become a better martial artist.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <div className="relative overflow-hidden rounded-lg border bg-background p-2">
              <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <div className="space-y-2">
                  <h3 className="font-bold">Workout Logging</h3>
                  <p className="text-sm text-muted-foreground">
                    Log your rounds, drills, and RPE to track your effort and consistency.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg border bg-background p-2">
              <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <div className="space-y-2">
                  <h3 className="font-bold">Community Challenges</h3>
                  <p className="text-sm text-muted-foreground">
                    Join monthly challenges like '500 Kicks' to push your limits.
                  </p>
                </div>
              </div>
            </div>
             <div className="relative overflow-hidden rounded-lg border bg-background p-2">
              <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <div className="space-y-2">
                  <h3 className="font-bold">AI Coaching</h3>
                  <p className="text-sm text-muted-foreground">
                    Get personalized workout plans and progress insights from our AI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
