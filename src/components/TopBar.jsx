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

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-secondary/50 p-1 rounded-xl border border-border">
          <button
            onClick={() => setRole('Admin')}
            className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
              role === 'Admin' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground'
            }`}
          >
            Admin
          </button>
          <button
            onClick={() => setRole('Viewer')}
            className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
              role === 'Viewer' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground'
            }`}
          >
            Viewer
          </button>
        </div>

        <div className="flex bg-secondary/50 rounded-xl p-1 border border-border group">
          <button
            onClick={toggleDarkMode}
            className={cn(
              "p-2 rounded-lg transition-all duration-300",
              !isDarkMode ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
            title="Light Mode"
          >
            <Sun className="w-4 h-4" />
          </button>
          <button
            onClick={toggleDarkMode}
            className={cn(
              "p-2 rounded-lg transition-all duration-300",
              isDarkMode ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
            title="Dark Mode"
          >
            <Moon className="w-4 h-4" />
          </button>
        </div>

        <button className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground hover:text-foreground relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-card"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-foreground">John Doe</p>
            <p className="text-xs text-muted-foreground capitalize">{role}</p>
          </div>
          <UserCircle className="w-8 h-8 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
};
