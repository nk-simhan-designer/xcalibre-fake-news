
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useAppStore } from '@/store/useAppStore';
import { PostCard } from '@/components/feed/PostCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, ShieldCheck, MapPin, Link as LinkIcon, Edit3 } from 'lucide-react';

export default function Profile() {
  const { posts } = useAppStore();
  const userPosts = posts.filter(p => p.userId === 'u2' || p.userId === 'u1');

  return (
    <MainLayout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border p-4 flex items-center gap-4">
        <button onClick={() => window.history.back()} className="p-2 hover:bg-muted rounded-full transition-colors">
          <ShieldCheck className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold font-display tracking-tight uppercase leading-none">Protocol User</h1>
          <span className="text-xs text-muted-foreground font-black uppercase tracking-widest">{userPosts.length} Intel Reports</span>
        </div>
      </div>

      {/* Banner & Avatar */}
      <div className="relative">
        <div className="h-48 w-full bg-gradient-to-r from-primary/20 via-primary/5 to-secondary"></div>
        <div className="absolute -bottom-16 left-6 p-1 bg-background rounded-full">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background bg-muted">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="absolute bottom-[-60px] right-6">
          <Button variant="outline" className="rounded-full font-bold px-6 border-2 hover:bg-secondary transition-all">
            <Edit3 className="w-4 h-4 mr-2" /> Adjust Credentials
          </Button>
        </div>
      </div>

      {/* Bio Section */}
      <div className="mt-20 px-6 space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-black tracking-tighter uppercase leading-none">Protocol User</h2>
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <p className="text-muted-foreground font-medium">@user123</p>
        </div>

        <p className="text-lg leading-relaxed">
          Open-source intelligence analyst. Dedicated to purging the network of synthetic deception and neural manipulation.
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground font-medium">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" /> Global Node
          </div>
          <div className="flex items-center gap-1.5">
            <LinkIcon className="w-4 h-4" /> xcalibre.xyz
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> Joined April 2024
          </div>
        </div>

        <div className="flex gap-6 pt-2">
          <div className="flex gap-1 items-baseline">
            <span className="font-black text-foreground">844</span>
            <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Following</span>
          </div>
          <div className="flex gap-1 items-baseline">
            <span className="font-black text-foreground">12.5K</span>
            <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Verified Followers</span>
          </div>
          <div className="flex gap-1 items-baseline">
            <span className="font-black text-primary">84/100</span>
            <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest text-primary/70">Credibility</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6">
        <Tabs defaultValue="posts" className="w-full border-b border-border">
          <TabsList className="w-full bg-transparent p-0 h-14 rounded-none">
            <TabsTrigger value="posts" className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary h-full font-bold">Reports</TabsTrigger>
            <TabsTrigger value="replies" className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary h-full font-bold">Responses</TabsTrigger>
            <TabsTrigger value="media" className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary h-full font-bold">Evidence</TabsTrigger>
            <TabsTrigger value="likes" className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary h-full font-bold">Endorsements</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex flex-col">
        {userPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </MainLayout>
  );
}
