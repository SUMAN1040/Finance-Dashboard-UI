import React, { useState, useMemo } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Filter, 
  MoreVertical, 
  Plus, 
  Trash2, 
  Edit2,
  Calendar,
  FileDown
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import { AddTransactionModal } from './AddTransactionModal';

export const TransactionsList = ({ onAddClick }) => {
  const { 
    transactions, 
    role, 
    deleteTransaction, 
    searchQuery, 
    filterCategory, 
    setFilterCategory,
    sortConfig,
    setSortConfig,
    addNotification
  } = useFinanceStore();

  const [editingTransaction, setEditingTransaction] = useState(null);

  const categories = useMemo(() => {
    return ['All', ...new Set(transactions.map(t => t.category))];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             t.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterCategory === 'All' || t.category === filterCategory;
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        const { key, direction } = sortConfig;
        if (key === 'date') {
          return direction === 'asc' 
            ? new Date(a.date) - new Date(b.date) 
            : new Date(b.date) - new Date(a.date);
        }
        if (key === 'amount') {
          return direction === 'asc' ? a.amount - b.amount : b.amount - a.amount;
        }
        return 0;
      });
  }, [transactions, searchQuery, filterCategory, sortConfig]);

  const toggleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'desc' ? 'asc' : 'desc'
    });
  };

  const exportToCSV = () => {
    try {
      const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
      const rows = filteredTransactions.map(t => [
        t.date, 
        t.description, 
        t.category, 
        t.type, 
        t.amount
      ]);
      const csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(',') + "\n"
        + rows.map(e => e.join(",")).join("\n");
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "transactions.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      addNotification('CSV exported successfully!');
    } catch (error) {
      addNotification('Failed to export CSV.', 'error');
    }
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl border border-border overflow-hidden"
      >
      <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">Recent Transactions</h3>
          <p className="text-sm text-muted-foreground">Manage and track your latest spending.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-secondary/50 rounded-xl p-1 gap-1 border border-border max-w-[200px] overflow-x-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded-lg transition-all whitespace-nowrap",
                  filterCategory === cat ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:bg-secondary'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <button 
            onClick={exportToCSV}
            className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground hover:text-foreground"
            title="Export CSV"
          >
            <FileDown className="w-5 h-5" />
          </button>

          {role === 'Admin' && (
            <button 
              onClick={onAddClick}
              className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Transaction</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full text-left min-w-[600px]">
          <thead className="bg-secondary/30 text-xs font-bold text-muted-foreground uppercase">
            <tr>
              <th className="px-4 md:px-6 py-4 cursor-pointer hover:text-foreground whitespace-nowrap" onClick={() => toggleSort('date')}>
                <div className="flex items-center gap-2">
                  Date
                  <Calendar className="w-3 h-3" />
                </div>
              </th>
              <th className="px-4 md:px-6 py-4 whitespace-nowrap">Transaction</th>
              <th className="px-4 md:px-6 py-4 whitespace-nowrap">Category</th>
              <th className="px-4 md:px-6 py-4 cursor-pointer hover:text-foreground whitespace-nowrap" onClick={() => toggleSort('amount')}>
                <div className="flex items-center gap-2">
                  Amount
                  <Filter className="w-3 h-3" />
                </div>
              </th>
              <th className="px-4 md:px-6 py-4 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <AnimatePresence mode='popLayout'>
              {filteredTransactions.map((t) => (
                <motion.tr 
                  layout
                  key={t.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="hover:bg-secondary/20 transition-colors group"
                >
                  <td className="px-4 md:px-6 py-4 text-sm text-muted-foreground whitespace-nowrap">
                    {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-4 md:px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-transform group-hover:scale-110",
                        t.type === 'Income' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-destructive/10 text-destructive'
                      )}>
                        {t.type === 'Income' ? <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" /> : <ArrowDownRight className="w-4 h-4 md:w-5 md:h-5" />}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground truncate max-w-[120px] md:max-w-none">{t.description}</p>
                        <p className="text-[10px] md:text-xs text-muted-foreground">{t.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4">
                    <span className="px-2 py-1 bg-secondary text-muted-foreground rounded-lg text-[10px] md:text-xs font-medium border border-border">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-4">
                    <span className={cn(
                      "text-sm font-bold whitespace-nowrap",
                      t.type === 'Income' ? 'text-emerald-500' : 'text-foreground'
                    )}>
                      {t.type === 'Income' ? '+' : '-'}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 md:gap-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                      {role === 'Admin' && (
                        <>
                          <button 
                            onClick={() => setEditingTransaction(t)}
                            className="p-1.5 md:p-2 hover:bg-secondary rounded-lg text-muted-foreground hover:text-foreground"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => deleteTransaction(t.id)}
                            className="p-1.5 md:p-2 hover:bg-destructive/10 rounded-lg text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center mb-2">
                      <Filter className="w-8 h-8 text-muted-foreground/30" />
                    </div>
                    <p className="text-lg font-bold text-foreground">No transactions found</p>
                    <p className="text-sm text-muted-foreground max-w-[250px]">
                      Try adjusting your search or filters to find what you're looking for.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>

    <AddTransactionModal 
      isOpen={!!editingTransaction} 
      onClose={() => setEditingTransaction(null)} 
      initialData={editingTransaction}
    />
  </>
  );
};
