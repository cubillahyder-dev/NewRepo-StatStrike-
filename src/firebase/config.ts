// Prefer runtime environment variables (NEXT_PUBLIC_*) for production and hosting
// Falls back to the embedded values for local development only.
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? 'AIzaSyCr-MrHQXosT2NVtmNgxMsjr1iS5JOvdmk',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? 'studio-315181182-e0cb5.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? 'studio-315181182-e0cb5',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? '1:875727054996:web:6f681fff3e3a3649d8ec81',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ?? '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '875727054996',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? 'studio-315181182-e0cb5.appspot.com',
};

export function hasCompleteFirebaseConfig() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}
