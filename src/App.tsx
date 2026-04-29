
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Detector from './pages/Detector';
import Analytics from './pages/Analytics';
import Auth from './pages/Auth';
import Explore from './pages/Explore';
import Notifications from './pages/Notifications';
import Messages from './pages/Messages';
import Bookmarks from './pages/Bookmarks';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detector" element={<Detector />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/404" element={
          <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold font-display tracking-tight uppercase">404 - Node Not Found</h1>
              <p className="text-muted-foreground">The requested data stream does not exist or has been redacted.</p>
              <button 
                onClick={() => window.history.back()}
                className="text-primary font-bold hover:underline uppercase text-sm tracking-widest"
              >
                Return to Network
              </button>
            </div>
          </div>
        } />
        <Route path="*" element={<Navigate to="/404" />} />
      </Routes>
    </BrowserRouter>
  );
}
