import { AlertCircle, X } from 'lucide-react';
import { useState } from 'react';

interface ErrorAlertProps {
  message: string;
  title?: string;
  onClose?: () => void;
  className?: string;
}

export function ErrorAlert({
  message,
  title = 'Error',
  onClose,
  className,
}: ErrorAlertProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  return (
    <div
      className={`flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg ${className}`}
    >
      <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="font-semibold text-red-900">{title}</p>
        <p className="text-red-700 text-sm mt-1">{message}</p>
      </div>
      <button
        onClick={handleClose}
        className="text-red-600 hover:text-red-700 flex-shrink-0"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
