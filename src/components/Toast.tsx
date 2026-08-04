import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-md w-full px-4 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`pointer-events-auto p-4 rounded-xl border shadow-2xl flex items-start justify-between gap-3 backdrop-blur-xl ${
              toast.type === 'success'
                ? 'bg-[#16C784]/10 border-[#16C784]/40 text-[#F5F7FA]'
                : toast.type === 'error'
                ? 'bg-[#EF4444]/10 border-[#EF4444]/40 text-[#F5F7FA]'
                : 'bg-[#D97706]/10 border-[#D97706]/40 text-[#F5F7FA]'
            }`}
          >
            <div className="flex items-start gap-3">
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#16C784] shrink-0 mt-0.5" />}
              {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />}
              {toast.type === 'info' && <Info className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />}
              <div>
                <h4 className="text-xs font-bold font-sans tracking-wide">{toast.title}</h4>
                {toast.description && (
                  <p className="text-[11px] text-[#A9B0BB] font-sans mt-0.5">{toast.description}</p>
                )}
              </div>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="text-[#A9B0BB] hover:text-white transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
