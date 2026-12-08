import React from 'react';
import { Sparkles } from 'lucide-react';

export default function ComingSoonView({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto mt-10 shadow-sm">
      <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-4">
        <Sparkles className="w-8 h-8" />
      </div>
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-500 mt-2">
        Modul ini telah disiapkan dalam struktur menu dan arsitektur database
        AL-IHSAN APP untuk pengembangan tahap berikutnya.
      </p>
    </div>
  );
}
