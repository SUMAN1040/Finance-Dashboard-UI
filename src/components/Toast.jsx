import React from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '../utils/cn';

export const Toast = () => {
  const notifications = useFinanceStore(state => state.notifications);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className={cn(
              "pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border backdrop-blur-md min-w-[280px]",
              n.type === 'success' && "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400",
              n.type === 'error' && "bg-destructive/10 border-destructive/20 text-destructive",
              n.type === 'info' && "bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400"
            )}
          >
            <div className="flex-shrink-0">
              {n.type === 'success' && <CheckCircle className="w-5 h-5" />}
              {n.type === 'error' && <AlertCircle className="w-5 h-5" />}
              {n.type === 'info' && <Info className="w-5 h-5" />}
            </div>
            <p className="text-sm font-medium flex-1">{n.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
