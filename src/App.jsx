import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { SummaryCards } from './components/SummaryCards';
import { ChartsSection } from './components/ChartsSection';
import { TransactionsList } from './components/TransactionsList';
import { InsightsSection } from './components/InsightsSection';
import { AddTransactionModal } from './components/AddTransactionModal';
import { Toast } from './components/Toast';
import { useFinanceStore } from './store/useFinanceStore';
import { cn } from './utils/cn';

function App() {
  const isDarkMode = useFinanceStore(state => state.isDarkMode);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen">
      <div className="flex bg-background text-foreground transition-colors duration-500 overflow-hidden h-screen">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        
        <main className="flex-1 h-screen overflow-y-auto no-scrollbar relative w-full">
          <TopBar onMenuClick={toggleSidebar} />
          
          <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
            <header className="px-2 md:px-0">
              <h2 className="text-3xl font-bold tracking-tight">Financial Overview</h2>
              <p className="text-muted-foreground mt-1">Welcome back, here's what's happening with your money.</p>
            </header>

            <SummaryCards />

            <ChartsSection />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <TransactionsList onAddClick={() => setIsModalOpen(true)} />
              </div>
              <div className="lg:col-span-1">
                <InsightsSection />
              </div>
            </div>
          </div>
          
          {/* Decorative background elements */}
          <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="fixed bottom-0 left-64 -z-10 w-[400px] h-[400px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />
        </main>

        <AddTransactionModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />

        <Toast />
      </div>
    </div>
  );
}

export default App;
