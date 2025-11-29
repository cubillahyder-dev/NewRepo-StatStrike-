'use client';

import { useUser } from '@/firebase';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FistIcon } from '../icons';
import MainLayout from './main-layout';

const AUTH_ROUTES = ['/login'];
const PUBLIC_ROUTES = ['/'];

export default function AuthStateChangeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isUserLoading) return;

    const isAuthRoute = AUTH_ROUTES.includes(pathname);
    const isPublicRoute = PUBLIC_ROUTES.includes(pathname) || AUTH_ROUTES.includes(pathname);

    if (!user && !isPublicRoute) {
      router.push('/login');
    }

    if (user && isAuthRoute) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router, pathname]);

  if (isUserLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <FistIcon className="size-12 animate-pulse text-primary" />
      </div>
    );
  }
  
  const isPublic = PUBLIC_ROUTES.includes(pathname) || AUTH_ROUTES.includes(pathname);

  if (!user && isPublic) {
    return <>{children}</>;
  }
  
  if (user && !isPublic) {
     return <MainLayout>{children}</MainLayout>;
  }

  if (user && isPublic) {
     // User is logged in but on a public page, let them see it
     // but you might want to redirect them to the dashboard from the page itself
     return <>{children}</>;
  }
  
  // Default case for logged out users on public routes
  return <>{children}</>;
}
