import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { motion } from 'framer-motion';

const Card = ({ title, amount, icon: Icon, trend, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-card p-6 rounded-2xl border border-border flex-1 group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 group-hover:scale-110 transition-transform`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
          trend > 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-destructive/10 text-destructive'
        }`}>
          {trend > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
    <div>
      <p className="text-sm text-muted-foreground font-medium">{title}</p>
      <h3 className="text-2xl font-bold mt-1">
        ${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </h3>
    </div>
  </motion.div>
);

export const SummaryCards = () => {
  const getSummary = useFinanceStore(state => state.getSummary);
  const { totalIncome, totalExpenses, balance } = getSummary();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
      <Card 
        title="Total Balance" 
        amount={balance} 
        icon={Wallet} 
        trend={2.5} 
        color="bg-primary" 
      />
      <Card 
        title="Total Income" 
        amount={totalIncome} 
        icon={TrendingUp} 
        trend={12.3} 
        color="bg-emerald-500" 
      />
      <Card 
        title="Total Expenses" 
        amount={totalExpenses} 
        icon={TrendingDown} 
        trend={-4.1} 
        color="bg-destructive" 
      />
    </div>
  );
};
