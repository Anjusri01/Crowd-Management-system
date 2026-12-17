import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ text = 'Loading data...', fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-xs">
        <div className="flex flex-col items-center gap-3 rounded-xl bg-white px-6 py-5 shadow-lg">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
          <p className="text-sm font-medium text-slate-700">{text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-10 text-slate-500">
      <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
      {text && <p className="mt-2.5 text-sm font-medium">{text}</p>}
    </div>
  );
};

export default Loader;
