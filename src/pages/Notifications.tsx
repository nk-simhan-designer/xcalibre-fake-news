
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Bell, ShieldCheck, MessageCircle, Heart, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'verification', content: 'Your post was verified as "Reliable" by 12 analysts.', time: '2m ago', icon: ShieldCheck, color: 'text-primary' },
  { id: 2, type: 'like', content: 'Alex and 42 others verified (liked) your report.', time: '15m ago', icon: Heart, color: 'text-pink-500' },
  { id: 3, type: 'mention', content: 'Sarah mentioned you in a truth-check thread.', time: '1h ago', icon: MessageCircle, color: 'text-blue-400' },
  { id: 4, type: 'follow', content: 'Protocol Chief started following your intel stream.', time: '3h ago', icon: UserPlus, color: 'text-green-500' },
  { id: 5, type: 'alert', content: 'Misinformation surge detected in your subscribed topic: #Web3', time: '5h ago', icon: Bell, color: 'text-amber-500' },
];

export default function Notifications() {
  return (
    <MainLayout>
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="p-4">
          <h1 className="text-xl font-bold font-display tracking-tight uppercase">Intel Alerts</h1>
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full bg-transparent p-0 h-14 rounded-none border-t border-border">
            <TabsTrigger value="all" className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary h-full font-bold">All</TabsTrigger>
            <TabsTrigger value="verified" className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary h-full font-bold">Verified</TabsTrigger>
            <TabsTrigger value="mentions" className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary h-full font-bold">Mentions</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex flex-col">
        {MOCK_NOTIFICATIONS.map((notif) => (
          <div key={notif.id} className="p-6 border-b border-border hover:bg-muted/5 transition-colors cursor-pointer group">
            <div className="flex gap-4">
              <div className={cn("mt-1", notif.color)}>
                <notif.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-[15px] font-medium leading-relaxed group-hover:text-foreground transition-colors">{notif.content}</p>
                <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{notif.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-12 text-center text-muted-foreground">
        <p className="text-sm font-medium">No more notifications. You are up to date.</p>
      </div>
    </MainLayout>
  );
}
