import React from 'react';
import { 
  BarChart3, 
  Wallet, 
  Settings, 
  CreditCard, 
  PieChart, 
  LayoutDashboard,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { cn } from '../utils/cn';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-primary text-white shadow-lg shadow-primary/20" 
        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-white" : "group-hover:scale-110 transition-transform")} />
    <span className="font-medium">{label}</span>
    {active && <ChevronRight className="w-4 h-4 ml-auto" />}
  </button>
);

export const Sidebar = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = React.useState('Dashboard');

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Transactions', icon: CreditCard },
    { label: 'Spending', icon: PieChart },
    { label: 'Wallets', icon: Wallet },
    { label: 'Analytics', icon: BarChart3 },
    { label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={cn(
          "fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden transition-all duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      <aside className={cn(
        "fixed inset-y-0 left-0 w-64 border-r border-border bg-card flex flex-col p-4 z-50 transition-transform duration-300 lg:relative lg:translate-x-0 lg:z-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between gap-3 px-4 mb-10 mt-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Wallet className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Finance Dashboard</h1>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.label}
              {...item}
              active={activeTab === item.label}
              onClick={() => {
                setActiveTab(item.label);
                if (window.innerWidth < 1024) onClose();
              }}
            />
          ))}
        </nav>

        <div className="mt-auto border-t border-border pt-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-destructive hover:bg-destructive/10 rounded-xl transition-colors font-medium">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
