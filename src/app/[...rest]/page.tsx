'use client';

import { SignIn } from '@clerk/nextjs';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-6 py-12">
      {/* header for HackathonAI formatting */}
      <div className="mb-12">
        <div className="bg-slate-800 text-white text-center py-3 px-8 rounded-lg font-semibold text-xl tracking-wide shadow-md">
          HackathonAI
        </div>
      </div>

      <div className="w-full max-w-sm space-y-6">
        <SignIn
          routing="path"
          path="/login"
          afterSignInUrl="/dashboard"

          appearance={{
            elements: {
              // input formatting
              formFieldInput:
                'w-full bg-white text-gray-900 px-5 py-4 rounded-xl text-base ' +
                'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ' +
                'focus:ring-offset-slate-900 transition-all' ,

              // labels formatting
              formFieldLabel: 'block text-white/90 text-sm font-medium mb-2',

              //buttons formatting
              formButtonPrimary:
                'w-full bg-gradient-to-r from-white-500 to-purple-600 ' +
                'hover:from-indigo-600 hover:to-purple-700 ' +
                'text-white font-semibold py-3 px-6 rounded-xl ' +
                'shadow-md transition-all flex items-center justify-center gap-2',

              formButton:
                'w-full bg-gradient-to-r from-white-500 to-purple-600 ' +
                'hover:from-indigo-600 hover:to-purple-700 ' +
                'text-white font-semibold py-3 px-6 rounded-xl ' +
                'shadow-md transition-all',

              //links formatting
              footerActionLink:
                'text-white-300 hover:text-indigo-200 font-medium text-sm underline',

              formFieldAction:
                'text-white-300 hover:text-indigo-200 text-sm underline cursor-pointer',

              internalLink:
                'text-white-300 hover:text-indigo-200 font-medium',

              //headers
              headerTitle: 'text-white text-2xl font-bold',
              headerSubtitle: 'text-white/80 text-sm',
              formFieldHint: 'text-white/70 text-xs mt-1',

              // hide clerk trash
              rootBox: 'bg-transparent shadow-none',
              card: 'bg-transparent shadow-none p-0',
              socialButtonsBlockButton: 'hidden',
              dividerLine: 'hidden',
              dividerText: 'hidden',
              footer: 'hidden',
            },

            variables: {
              colorPrimary: '#6366F1',
              colorText: '#FFFFFF',
              colorBackground: 'transparent',
              colorInputBackground: '#FFFFFF',
              colorInputText: '##FFFFFF',
            },
          }}
        />
      </div>
    </div>
  );
}