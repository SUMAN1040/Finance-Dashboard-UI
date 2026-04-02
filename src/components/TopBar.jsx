import React from 'react';
import { 
  Search, 
  Sun, 
  Moon, 
  Bell, 
  UserCircle,
  Menu
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { cn } from '../utils/cn';

export const TopBar = ({ onMenuClick }) => {
  const { 
    isDarkMode, 
    toggleDarkMode, 
    role, 
    setRole, 
    searchQuery, 
    setSearchQuery 
  } = useFinanceStore();

  return (
    <header className="h-16 px-4 md:px-8 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 md:flex-none md:w-1/3">
        <button 
          onClick={onMenuClick}
          className="p-2 hover:bg-secondary rounded-xl lg:hidden text-muted-foreground mr-2"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="relative w-full max-w-sm hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
        <div className="hidden min-[440px]:flex items-center gap-2 bg-secondary/50 p-1 rounded-xl border border-border">
          <button
            onClick={() => setRole('Admin')}
            className={cn(
              "px-3 py-1 text-xs font-bold rounded-lg transition-all",
              role === 'Admin' ? 'bg-background text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            Admin
          </button>
          <button
            onClick={() => setRole('Viewer')}
            className={cn(
              "px-3 py-1 text-xs font-bold rounded-lg transition-all",
              role === 'Viewer' ? 'bg-background text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            Viewer
          </button>
        </div>

        <button
          onClick={toggleDarkMode}
          className="p-2 bg-secondary/50 hover:bg-secondary rounded-xl border border-border transition-all text-muted-foreground hover:text-primary"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground hover:text-foreground relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-card"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-border/50">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-foreground leading-tight">John Doe</p>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{role}</p>
          </div>
          <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <UserCircle className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
};
