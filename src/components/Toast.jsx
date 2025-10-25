import { useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

let toastId = 0;
const listeners = new Set();

export const toast = {
  success: (message) => showToast(message, 'success'),
  error: (message) => showToast(message, 'error'),
  info: (message) => showToast(message, 'info'),
};

const showToast = (message, type) => {
  const id = toastId++;
  const toastData = { id, message, type };
  listeners.forEach(listener => listener(toastData));
  setTimeout(() => {
    listeners.forEach(listener => listener({ id, remove: true }));
  }, 3000);
};

export const Toaster = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const listener = (data) => {
      if (data.remove) {
        setToasts(prev => prev.filter(t => t.id !== data.id));
      } else {
        setToasts(prev => [...prev, data]);
      }
    };
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  return (
    <div className="fixed top-4 right-4 scale-z-100 flex flex-col gap-2">
      {toasts.map(({ id, message, type }) => (
        <div
          key={id}
          className="gradient-card border border-border rounded-xl p-4 shadow-card animate-slide-in-right flex items-center gap-3 min-w-[300px]"
        >
          {icons[type]}
          <p className="flex-1 text-foreground">{message}</p>
          <button
            onClick={() => setToasts(prev => prev.filter(t => t.id !== id))}
            className="hover:bg-secondary rounded p-1 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
