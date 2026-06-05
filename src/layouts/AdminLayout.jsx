import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Bell, Search, User } from 'lucide-react';

export function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-8">
          <div className="flex items-center bg-muted px-3 py-1.5 rounded-md w-64 border border-border">
            <Search className="w-4 h-4 text-muted-foreground mr-2" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent border-none outline-none text-sm w-full text-foreground placeholder:text-muted-foreground"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium border border-primary/20">
              <User className="w-5 h-5" />
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 p-8 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
