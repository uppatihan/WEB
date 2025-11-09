// Alert.tsx
import { useState, useEffect, type FC } from "react";

interface AlertProps {
  type: "success" | "info" | "warning" | "failed" | "error";
  message: string;
  duration?: number;
  onHidden?: () => void;
}

const Alert: FC<AlertProps> = ({ type, message, duration = 3000, onHidden }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onHidden?.(), 1000); 
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onHidden]);

  const colors: Record<string, string> = {
    success: "bg-green-100 dark:bg-green-900 border-green-500 dark:border-green-700 text-green-900 dark:text-green-100",
    info: "bg-blue-100 dark:bg-blue-900 border-blue-500 dark:border-blue-700 text-blue-900 dark:text-blue-100",
    warning: "bg-yellow-100 dark:bg-yellow-900 border-yellow-500 dark:border-yellow-700 text-yellow-900 dark:text-yellow-100",
    failed: "bg-red-100 dark:bg-red-900 border-red-500 dark:border-red-700 text-red-900 dark:text-red-100",
    error: "bg-red-100 dark:bg-red-900 border-red-500 dark:border-red-700 text-red-900 dark:text-red-100",
  };

  return (
    <div className={`border-l-4 p-3 rounded-lg flex items-center shadow-lg transition-all duration-700 ease-in-out transform ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"} ${colors[type]}`}>
      <svg stroke="currentColor" viewBox="0 0 24 24" fill="none" className="h-5 w-5 flex-shrink-0 mr-2">
        <path d="M13 16h-1v-4h1m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
      </svg>
      <p className="text-xs font-semibold">{message}</p>
    </div>
  );
};

export default Alert;
