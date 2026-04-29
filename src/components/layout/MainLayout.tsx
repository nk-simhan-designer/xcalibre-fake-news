
import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { RightSidebar } from './RightSidebar';

interface MainLayoutProps {
  children: ReactNode;
  showRightSidebar?: boolean;
}

export function MainLayout({ children, showRightSidebar = true }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex justify-center max-w-7xl mx-auto px-4 md:px-0">
      {/* Left Sidebar */}
      <div className="sticky top-0 h-screen hidden sm:block w-20 xl:w-64 border-r border-border shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-2xl min-h-screen border-r border-border overflow-x-hidden">
        {children}
      </main>

      {/* Right Sidebar */}
      {showRightSidebar && (
        <div className="sticky top-0 h-screen hidden lg:block w-80 xl:w-96 p-4">
          <RightSidebar />
        </div>
      )}
    </div>
  );
}
