'use client';

import { useClerk, SignedIn, SignedOut } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { signOut } = useClerk();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Welcome to Hackathon Dashboard!
        </h1>

        <SignedIn>
          <p className="text-gray-600 mb-6">You are signed in!</p>

          <div className="bg-indigo-50 p-4 rounded-md mb-6">
            <p className="text-indigo-800">
              Your hackathon journey starts here. Add features later!
            </p>
          </div>

          {/* Sign Out Button */}
          <button
            onClick={() => signOut(() => router.push('/login'))}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md w-full"
          >
            Sign Out
          </button>
        </SignedIn>

        <SignedOut>
          {/* This won't show because middleware/layout redirects */}
          <p className="text-red-600">Redirecting to login...</p>
        </SignedOut>
      </div>
    </div>
  );
}