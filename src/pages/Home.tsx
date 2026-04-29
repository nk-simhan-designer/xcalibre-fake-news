
import { useAppStore } from '@/store/useAppStore';
import { PostCard } from '@/components/feed/PostCard';
import { PostComposer } from '@/components/feed/PostComposer';
import { MainLayout } from '@/components/layout/MainLayout';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  const { posts } = useAppStore();

  return (
    <MainLayout>
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex justify-between items-center p-4">
          <h1 className="text-xl font-bold font-display tracking-tight">Latest Intelligence</h1>
          <div className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-500/20">
            Network Stable
          </div>
        </div>
        <Tabs defaultValue="foryou" className="w-full">
          <TabsList className="w-full bg-transparent p-0 h-14 rounded-none border-t border-border">
            <TabsTrigger 
              value="foryou" 
              className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-brand h-full font-bold"
            >
              For you
            </TabsTrigger>
            <TabsTrigger 
              value="following" 
              className="flex-1 rounded-none data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-brand h-full font-bold"
            >
              Following
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <PostComposer />

      <div className="flex flex-col">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      
      <div className="p-10 text-center text-muted-foreground">
        <p>No more posts to show.</p>
      </div>
    </MainLayout>
  );
}
