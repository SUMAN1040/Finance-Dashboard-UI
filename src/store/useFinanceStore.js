import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialTransactions = [
  { id: '1', date: '2026-03-20', amount: 3500.00, category: 'Salary', type: 'Income', description: 'Monthly Salary' },
  { id: '2', date: '2026-03-21', amount: 120.50, category: 'Food', type: 'Expense', description: 'Lunch at Cafe' },
  { id: '3', date: '2026-03-22', amount: 50.00, category: 'Transport', type: 'Expense', description: 'Uber ride' },
  { id: '4', date: '2026-03-23', amount: 200.00, category: 'Shopping', type: 'Expense', description: 'New sneakers' },
  { id: '5', date: '2026-03-24', amount: 1500.00, category: 'Rent', type: 'Expense', description: 'Monthly Rent' },
  { id: '6', date: '2026-03-25', amount: 45.00, category: 'Entertainment', type: 'Expense', description: 'Netflix Subscription' },
  { id: '7', date: '2026-03-26', amount: 60.00, category: 'Transport', type: 'Expense', description: 'Train Ticket' },
  { id: '8', date: '2026-03-27', amount: 85.00, category: 'Food', type: 'Expense', description: 'Grocery shopping' },
  { id: '9', date: '2026-04-01', amount: 1200.00, category: 'Bonus', type: 'Income', description: 'Quarterly Bonus' },
];

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: initialTransactions,
      role: 'Admin', // Default to Admin for now
      isDarkMode: false,
      searchQuery: '',
      filterCategory: 'All',
      sortConfig: { key: 'date', direction: 'desc' },
      notifications: [],

      // Actions
      addNotification: (message, type = 'success') => {
        const id = Date.now();
        set((state) => ({
          notifications: [...state.notifications, { id, message, type }]
        }));
        setTimeout(() => {
          set((state) => ({
            notifications: state.notifications.filter(n => n.id !== id)
          }));
        }, 3000);
      },

      addTransaction: (transaction) => {
        set((state) => ({ 
          transactions: [{ ...transaction, id: crypto.randomUUID() }, ...state.transactions] 
        }));
        get().addNotification('Transaction added successfully!');
      },

      deleteTransaction: (id) => {
        set((state) => ({ 
          transactions: state.transactions.filter(t => t.id !== id) 
        }));
        get().addNotification('Transaction deleted.', 'info');
      },

      editTransaction: (updatedTransaction) => {
        set((state) => ({
          transactions: state.transactions.map(t => 
            t.id === updatedTransaction.id ? updatedTransaction : t
          )
        }));
        get().addNotification('Transaction updated.');
      },

      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      
      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilterCategory: (category) => set({ filterCategory: category }),
      setSortConfig: (config) => set({ sortConfig: config }),

      // Derived States (Getters)
      getSummary: () => {
        const { transactions } = get();
        const income = transactions
          .filter(t => t.type === 'Income')
          .reduce((sum, t) => sum + t.amount, 0);
        const expenses = transactions
          .filter(t => t.type === 'Expense')
          .reduce((sum, t) => sum + t.amount, 0);
        return {
          totalIncome: income,
          totalExpenses: expenses,
          balance: income - expenses,
        };
      },

      getCategoryData: () => {
        const { transactions } = get();
        const categories = {};
        transactions.filter(t => t.type === 'Expense').forEach(t => {
          categories[t.category] = (categories[t.category] || 0) + t.amount;
        });
        return Object.entries(categories).map(([name, value]) => ({ name, value }));
      },

      getTimelineData: () => {
        const { transactions } = get();
        // Group by date for a trend chart
        const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
        let runningBalance = 0;
        return sorted.map(t => {
          runningBalance += (t.type === 'Income' ? t.amount : -t.amount);
          return { date: t.date, balance: runningBalance };
        });
      }
    }),
    {
      name: 'finance-storage',
    }
  )
);
