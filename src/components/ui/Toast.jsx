import React from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const Toast = () => {
  const { toast } = usePortfolio();

  if (!toast) return null;

  const bg = {
    success: 'bg-[#2E9E5B] text-white',
    error: 'bg-[#EE4B22] text-white',
    info: 'bg-[#F6B81D] text-[#1D1D1B]',
  };

  const icons = {
    success: <CheckCircle className="w-4 h-4 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 shrink-0" />,
    info: <Info className="w-4 h-4 shrink-0" />,
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md w-full pr-6">
      <div className={`flex items-start gap-3 p-4 border border-[#1D1D1B] shadow-lg ${bg[toast.type] || bg.info}`}>
        {icons[toast.type] || icons.info}
        <div className="flex-1 text-xs font-mono font-bold">{toast.message}</div>
      </div>
    </div>
  );
};

export default Toast;
