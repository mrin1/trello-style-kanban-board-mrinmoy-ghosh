'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void; }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <div className="bg-white/5 backdrop-blur-md border border-red-500/20 p-12 rounded-3xl shadow-2xl max-w-lg w-full">
        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20">
            <AlertTriangle className="h-8 w-8 text-red-400" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Something went wrong!</h2>
        <p className="text-slate-400 mb-8">An unexpected error occurred. Don't worry, your data is safe.</p>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => reset()} className="bg-indigo-600 hover:bg-indigo-700 text-white">Try again</Button>
          <Button variant="outline" onClick={() => window.location.href = '/'} className="border-white/10 bg-transparent text-slate-300 hover:bg-white/10 hover:text-white">Go to Dashboard</Button>
        </div>
      </div>
    </div>
  );
}