
import React, { useState } from 'react';
import { Heart, MessageCircle, Repeat2, Share, ShieldCheck, Info, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Post, CredibilityLevel } from '@/types';
import { MOCK_USERS } from '@/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const user = MOCK_USERS.find(u => u.id === post.userId) || MOCK_USERS[0];
  const [showAnalysis, setShowAnalysis] = useState(false);
  const { analyzePost, isAnalyzing } = useAppStore();
  
  const analyzing = isAnalyzing[post.id];

  const getLevelColor = (level?: CredibilityLevel) => {
    switch (level) {
      case 'Reliable': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'Needs Context': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'Potentially Misleading': return 'text-destructive bg-destructive/10 border-destructive/20';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getLevelIcon = (level?: CredibilityLevel) => {
    switch (level) {
      case 'Reliable': return <CheckCircle2 className="h-3 w-3 mr-1" />;
      case 'Needs Context': return <Info className="h-3 w-3 mr-1" />;
      case 'Potentially Misleading': return <AlertTriangle className="h-3 w-3 mr-1" />;
      default: return null;
    }
  };

  return (
    <div className="border-b border-border p-6 hover:bg-muted/5 transition-colors cursor-pointer group relative overflow-hidden">
      {post.analysis?.level === 'Potentially Misleading' && (
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-2 px-2 py-1 bg-destructive/10 text-destructive text-[10px] font-black uppercase tracking-widest rounded-md border border-destructive/20">
            <span className="w-1.5 h-1.5 bg-destructive rounded-full animate-pulse"></span> 
            High Risk Detected
          </div>
        </div>
      )}
      
      <div className="flex space-x-4">
        <div className="h-12 w-12 rounded-full overflow-hidden shrink-0 bg-gradient-to-tr from-indigo-500 to-purple-500">
          <img src={user.avatar} alt={user.name} />
        </div>
        
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-bold hover:underline tracking-tight">{user.name}</span>
              {user.isVerified && <ShieldCheck className="h-4 w-4 text-primary" />}
              <span className="text-muted-foreground text-sm">@{user.username} · 14m ago</span>
            </div>
          </div>

          <p className="text-lg leading-relaxed font-normal">{post.content}</p>

          {post.media && post.media.length > 0 && (
            <div className={cn(
              "grid gap-2 rounded-2xl overflow-hidden border border-border mt-3",
              post.media.length === 1 ? "grid-cols-1" : "grid-cols-2"
            )}>
              {post.media.map((url, idx) => (
                <div key={idx} className="relative aspect-video bg-muted flex items-center justify-center overflow-hidden">
                  {url.match(/\.(mp4|webm|ogg)$/) || url.startsWith('data:video') ? (
                    <video src={url} controls className="w-full h-full object-cover" />
                  ) : (
                    <img src={url} alt="Post media" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-8 items-center pt-2 text-muted-foreground">
            <button className="flex items-center space-x-2 hover:text-primary transition-colors group">
              <MessageCircle className="h-5 w-5" />
              <span className="text-sm font-medium">{post.replies > 1000 ? (post.replies/1000).toFixed(1)+'k' : post.replies}</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-green-500 transition-colors group">
              <Repeat2 className="h-5 w-5" />
              <span className="text-sm font-medium">{post.reposts}</span>
            </button>
            <button className={cn(
              "flex items-center space-x-2 hover:text-pink-500 transition-colors group",
              post.likes > 1000 && "text-pink-500/80"
            )}>
              <Heart className="h-5 w-5" />
              <span className="text-sm font-medium">{post.likes > 1000 ? (post.likes/1000).toFixed(1)+'k' : post.likes}</span>
            </button>
            
            {post.analysis ? (
              <div 
                className="flex items-center gap-2 text-primary font-bold bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20 text-xs cursor-pointer active:scale-95 transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAnalysis(!showAnalysis);
                }}
              >
                <ShieldCheck className="w-5 h-5" />
                Analyzed by XCalibre AI
              </div>
            ) : (
              <Button 
                variant="ghost" 
                size="sm" 
                className={cn(
                  "h-9 rounded-xl bg-secondary/50 text-muted-foreground border-none hover:text-primary",
                  analyzing && "animate-pulse"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  analyzePost(post.id);
                }}
                disabled={analyzing}
              >
                <ShieldCheck className="h-4 w-4 mr-2" />
                {analyzing ? "Scanning..." : "Verify Truth"}
              </Button>
            )}
          </div>

          <AnimatePresence>
            {showAnalysis && post.analysis && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 p-4 rounded-xl bg-muted/30 border border-border space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold flex items-center">
                      <ShieldCheck className="h-4 w-4 mr-2 text-brand" />
                      AI Analysis Report
                    </h4>
                    <span className="text-xs font-mono bg-brand/10 text-brand px-2 py-0.5 rounded">v2.4-stable</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Credibility Score</span>
                        <span className="font-bold">{post.analysis.score}%</span>
                      </div>
                      <Progress value={post.analysis.score} className="h-2" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                       <div className="p-2 rounded-lg bg-background border border-border">
                         <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Bias</p>
                         <p className="text-sm font-bold">{post.analysis.bias}</p>
                       </div>
                       <div className="p-2 rounded-lg bg-background border border-border">
                         <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Clickbait</p>
                         <p className="text-sm font-bold">{post.analysis.clickbait}%</p>
                       </div>
                    </div>
                  </div>

                  <div className="p-3 bg-background/50 rounded-lg border border-border/50">
                    <p className="text-sm leading-relaxed">{post.analysis.explanation}</p>
                  </div>

                  <div className="space-y-2">
                     <p className="text-xs font-bold text-muted-foreground">FACT-CHECK SOURCES</p>
                     <div className="flex flex-wrap gap-2">
                       {post.analysis.references.map((ref, idx) => (
                         <a 
                          key={idx} 
                          href={ref} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center space-x-1 text-xs text-brand hover:underline bg-brand/5 px-2 py-1 rounded"
                         >
                           <ExternalLink className="h-3 w-3" />
                           <span>Source {idx + 1}</span>
                         </a>
                       ))}
                     </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {post.communityNotes && (
            <div className="mt-4 p-4 rounded-xl bg-secondary/50 border border-border space-y-2">
               <p className="text-xs font-bold font-display uppercase tracking-widest text-muted-foreground">Community Notes</p>
               <p className="text-sm leading-relaxed">{post.communityNotes}</p>
               <div className="flex items-center space-x-4 pt-2">
                 <p className="text-xs text-muted-foreground italic">Relatable context provided by users</p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
