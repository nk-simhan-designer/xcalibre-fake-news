
import { Home, Search, Bell, Mail, Bookmark, User, ShieldCheck, Settings, Plus, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Search, label: 'Explore', href: '/explore' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: Mail, label: 'Messages', href: '/messages' },
  { icon: Bookmark, label: 'Bookmarks', href: '/bookmarks' },
  { icon: ShieldCheck, label: 'Fake News Detector', href: '/detector' },
  { icon: User, label: 'Profile', href: '/profile' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  return (
    <div className="flex flex-col h-full py-4 space-y-4 items-center xl:items-start">
      <NavLink to="/" className="mb-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight hidden xl:inline">XCalibre</span>
      </NavLink>

      <nav className="flex-1 space-y-2 w-full">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "flex items-center space-x-4 px-4 py-3 rounded-xl transition-all group w-fit xl:w-full",
                isActive 
                  ? "bg-secondary text-primary font-bold shadow-sm" 
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )
            }
          >
            <item.icon className={cn("h-6 w-6")} />
            <span className="text-base hidden xl:inline">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <Button className="rounded-full w-12 xl:w-full h-12 xl:h-14 font-bold text-lg bg-primary hover:opacity-90 text-white shadow-lg shadow-primary/20 transition-all active:scale-95">
        <Plus className="xl:hidden" />
        <span className="hidden xl:inline">Post Truth</span>
      </Button>

      <div className="mt-auto w-full">
        <div className="flex items-center space-x-3 p-3 hover:bg-muted rounded-full transition-colors cursor-pointer w-fit xl:w-full">
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="Avatar" />
          </div>
          <div className="hidden xl:block flex-1 overflow-hidden">
            <p className="font-bold truncate">Current User</p>
            <p className="text-muted-foreground text-sm truncate">@user123</p>
          </div>
          <LogOut className="h-5 w-5 text-muted-foreground hidden xl:block" />
        </div>
      </div>
    </div>
  );
}
