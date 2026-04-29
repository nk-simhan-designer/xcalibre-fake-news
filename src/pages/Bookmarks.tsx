
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useAppStore } from '@/store/useAppStore';
import { PostCard } from '@/components/feed/PostCard';
import { Bookmark, ShieldCheck } from 'lucide-react';

export default function Bookmarks() {
  const { posts } = useAppStore();
  // Mock bookmarked posts - just taking the first few
  const bookmarkedPosts = posts.slice(0, 2);

  return (
    <MainLayout>
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border p-4">
        <h1 className="text-xl font-bold font-display tracking-tight uppercase">Saved Intel</h1>
        <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">@user123 · {bookmarkedPosts.length} Reports Saved</p>
      </div>

      {bookmarkedPosts.length > 0 ? (
        <div className="flex flex-col">
          {bookmarkedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          <div className="p-12 text-center text-muted-foreground italic text-sm">
            You've reached the end of your saved intelligence.
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh] p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
            <Bookmark className="w-10 h-10 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tighter uppercase">No Saved Evidence</h2>
            <p className="text-muted-foreground max-w-sm">Save posts to review them later or keep them as reference for your truth-checking missions.</p>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
