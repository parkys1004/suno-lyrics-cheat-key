import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for animation to finish
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message && !isVisible) return null;

  return (
    <div
      className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-full 
      bg-white/90 dark:bg-slate-900/90 
      border border-slate-200 dark:border-green-500/50 
      text-slate-800 dark:text-white 
      shadow-[0_4px_20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_20px_rgba(34,197,94,0.3)] 
      backdrop-blur-md transition-all duration-300 ease-out ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'
      }`}
    >
      <CheckCircle2 className="w-5 h-5 text-green-500 dark:text-green-400" />
      <span className="font-medium text-sm md:text-base tracking-wide">
        <span className="text-green-600 dark:text-green-400 font-bold">"{message}"</span> 복사 완료!
      </span>
    </div>
  );
};

export default Toast;