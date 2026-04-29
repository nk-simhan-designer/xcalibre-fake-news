
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Input } from '@/components/ui/input';
import { Search, Mail, Settings, Edit2 } from 'lucide-react';

const MOCK_CHATS = [
  { id: 1, name: 'Analyst Sarah', lastMsg: 'I’ve cross-referenced the data with the AP stream.', time: '2h', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', unread: true },
  { id: 2, name: 'Protocol Ops', lastMsg: 'Security key rotation scheduled for 0400.', time: '5h', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Ops', unread: false },
  { id: 3, name: 'Verified Source #42', lastMsg: 'The leak is confirmed by secondary neural links.', time: '1d', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=42', unread: false },
  { id: 4, name: 'XCalibre Guardian', lastMsg: 'Welcome to the secure channel.', time: '3d', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=xcalibre', unread: false },
];

export default function Messages() {
  return (
    <MainLayout showRightSidebar={false}>
      <div className="flex h-screen overflow-hidden">
        {/* Messages List */}
        <div className="w-full flex flex-col border-r border-border">
          <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border p-4 space-y-4">
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-bold font-display tracking-tight uppercase">Secure Channels</h1>
              <div className="flex gap-2">
                <Settings className="w-5 h-5 text-muted-foreground cursor-pointer" />
                <Edit2 className="w-5 h-5 text-muted-foreground cursor-pointer" />
              </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search encrypted comms" 
                className="pl-10 h-10 bg-secondary/50 border-none rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {MOCK_CHATS.map((chat) => (
              <div 
                key={chat.id} 
                className="p-4 flex gap-4 hover:bg-muted/5 cursor-pointer transition-colors border-b border-border/50 relative"
              >
                {chat.unread && <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full"></div>}
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-border">
                  <img src={chat.avatar} alt={chat.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold truncate tracking-tight">{chat.name}</span>
                    <span className="text-xs text-muted-foreground font-bold">{chat.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate font-medium">
                    {chat.lastMsg}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State for Detail */}
        <div className="hidden md:flex flex-col flex-[2] items-center justify-center bg-muted/5 space-y-4 p-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-black tracking-tighter uppercase">Select a Secure Link</h2>
            <p className="text-muted-foreground max-w-xs mx-auto">Pick a channel to view end-to-end encrypted intelligence reports.</p>
          </div>
          <button className="px-6 py-2 bg-primary text-white rounded-full font-bold text-sm shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
            Start New Comms
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
