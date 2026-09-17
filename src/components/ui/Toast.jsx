import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const Toast = () => {
  const { toast } = usePortfolio();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-volt flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-400 flex-shrink-0" />,
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-bounce-in">
      <div className="flex items-start gap-3 p-4 bg-surface border border-volt/40 text-white shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        {icons[toast.type] || icons.info}
        <div className="flex-1 text-xs md:text-sm font-sans text-zinc-200">
          {toast.message}
        </div>
      </div>
    </div>
  );
};

export default Toast;
