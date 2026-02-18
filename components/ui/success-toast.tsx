import { CheckCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SuccessToastProps {
  message: string;
  title?: string;
  duration?: number;
  onClose?: () => void;
}

export function SuccessToast({
  message,
  title = 'Success',
  duration = 3000,
  onClose,
}: SuccessToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg shadow-lg z-50 max-w-md">
      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="font-semibold text-green-900">{title}</p>
        <p className="text-green-700 text-sm mt-1">{message}</p>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="text-green-600 hover:text-green-700 flex-shrink-0"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
