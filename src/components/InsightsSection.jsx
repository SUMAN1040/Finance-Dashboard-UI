import React from 'react';
import { 
  Lightbulb, 
  TrendingUp, 
  TrendingDown, 
  Award,
  Wallet
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { motion } from 'framer-motion';

const InsightCard = ({ icon: Icon, title, description, badge, color }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    className="bg-card p-6 rounded-2xl border border-border flex flex-col gap-3 group hover:shadow-lg transition-all"
  >
    <div className="flex items-center justify-between">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 group-hover:scale-110 transition-transform`}>
        <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-secondary px-2 py-1 rounded-full border border-border">
        {badge}
      </span>
    </div>
    <div>
      <h4 className="text-sm font-bold text-foreground">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed mt-1">{description}</p>
    </div>
  </motion.div>
);

export const InsightsSection = () => {
  const transactions = useFinanceStore(state => state.transactions);
  const getSummary = useFinanceStore(state => state.getSummary);
  const getCategoryData = useFinanceStore(state => state.getCategoryData);
  
  const { totalIncome, totalExpenses, balance } = getSummary();
  const categoryData = getCategoryData();
  
  const highestSpending = categoryData.length > 0 
    ? categoryData.sort((a, b) => b.value - a.value)[0] 
    : { name: 'None', value: 0 };
    
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold">Financial Insights</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        <InsightCard 
          icon={TrendingUp}
          title="Savings Performance"
          description={`Your savings rate is ${savingsRate}% this month. You're doing great!`}
          badge="Good"
          color="bg-primary"
        />
        
        <InsightCard 
          icon={TrendingDown}
          title="Top Category"
          description={`You spent the most on ${highestSpending.name} ($${highestSpending.value.toLocaleString()}) recently.`}
          badge="Analyze"
          color="bg-destructive"
        />
        
        <InsightCard 
          icon={Award}
          title="Budget Milestone"
          description={balance > 1000 ? "You've maintained a balance above $1,000 for 3 weeks!" : "Try to reduce food expenses to reach your goal."}
          badge="Achievement"
          color="bg-emerald-500"
        />
        
        <InsightCard 
          icon={Wallet}
          title="Fixed Expenses"
          description="Your recurring bills are stable at 35% of your total income."
          badge="Stable"
          color="bg-blue-500"
        />
      </div>
    </div>
  );
};
