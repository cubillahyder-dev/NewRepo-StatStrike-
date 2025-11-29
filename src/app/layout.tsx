import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import AuthStateChangeProvider from '@/components/layout/auth-state-change-provider';

export const metadata: Metadata = {
  title: 'Stat Strike',
  description: 'The ultimate training companion for martial artists.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <AuthStateChangeProvider>
            {children}
          </AuthStateChangeProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
