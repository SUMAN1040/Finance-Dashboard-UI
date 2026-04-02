import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  ChevronDown, 
  DollarSign, 
  Calendar, 
  Tag, 
  Layers 
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

export const AddTransactionModal = ({ isOpen, onClose, initialData = null }) => {
  const { addTransaction, editTransaction } = useFinanceStore();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'Expense',
    date: new Date().toISOString().split('T')[0]
  });

  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        description: '',
        amount: '',
        category: 'Food',
        type: 'Expense',
        date: new Date().toISOString().split('T')[0]
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const categories = ['Food', 'Transport', 'Entertainment', 'Salary', 'Rent', 'Shopping', 'Bonus', 'Others'];

  const validate = () => {
    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Amount must be greater than 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    if (initialData) {
      editTransaction(transaction);
    } else {
      addTransaction(transaction);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-card border border-border rounded-3xl shadow-2xl p-8 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-emerald-500" />
            
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  {initialData ? 'Edit Transaction' : 'Add Transaction'}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {initialData ? 'Update the details of this record.' : 'Record a new financial movement.'}
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  Description
                </label>
                <input
                  autoFocus
                  type="text"
                  placeholder="Rent, Coffee, Salary..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className={cn(
                    "w-full px-4 py-3 bg-secondary/50 border rounded-xl focus:outline-none focus:ring-2 transition-all",
                    errors.description ? "border-destructive focus:ring-destructive/20" : "border-border focus:ring-primary/20"
                  )}
                  required
                />
                {errors.description && <p className="text-xs text-destructive font-medium">{errors.description}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    className={cn(
                      "w-full px-4 py-3 bg-secondary/50 border rounded-xl focus:outline-none focus:ring-2 transition-all font-mono",
                      errors.amount ? "border-destructive focus:ring-destructive/20" : "border-border focus:ring-primary/20"
                    )}
                    required
                  />
                  {errors.amount && <p className="text-xs text-destructive font-medium">{errors.amount}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Tag className="w-4 h-4 text-primary" />
                    Category
                  </label>
                  <div className="relative">
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full appearance-none px-4 py-3 bg-secondary/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    >
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Tag className="w-4 h-4 text-primary" />
                    Type
                  </label>
                  <div className="flex bg-secondary/50 p-1 rounded-xl border border-border h-[50px]">
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, type: 'Income'})}
                      className={cn(
                        "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                        formData.type === 'Income' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-muted-foreground'
                      )}
                    >
                      Income
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, type: 'Expense'})}
                      className={cn(
                        "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                        formData.type === 'Expense' ? 'bg-destructive text-white shadow-lg shadow-destructive/20' : 'text-muted-foreground'
                      )}
                    >
                      Expense
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 border border-border rounded-xl text-sm font-bold hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-center"
                >
                  {initialData ? 'Save Changes' : 'Submit'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
