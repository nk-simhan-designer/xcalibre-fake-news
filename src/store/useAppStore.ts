
import { create } from 'zustand';
import { Post, Analysis } from '../types';
import { MOCK_POSTS } from '../mockData';
import { analyzeContent } from '../lib/gemini';
import { toast } from 'sonner';

interface AppState {
  posts: Post[];
  isAnalyzing: Record<string, boolean>;
  addPost: (content: string, media?: string[]) => void;
  analyzePost: (postId: string) => Promise<void>;
  updatePostAnalysis: (postId: string, analysis: Analysis) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  posts: MOCK_POSTS,
  isAnalyzing: {},
  addPost: (content, media) => {
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'u2', // Current user
      content,
      media,
      createdAt: new Date().toISOString(),
      likes: 0,
      reposts: 0,
      replies: 0,
    };
    set((state) => ({ posts: [newPost, ...state.posts] }));
    toast.success("Post shared successfully!");
  },
  analyzePost: async (postId) => {
    const post = get().posts.find(p => p.id === postId);
    if (!post) return;

    set((state) => ({ isAnalyzing: { ...state.isAnalyzing, [postId]: true } }));
    
    try {
      const analysis = await analyzeContent(post.content);
      get().updatePostAnalysis(postId, analysis);
      toast.success("AI Analysis complete!");
    } catch (error) {
      console.error("Analysis failed:", error);
      toast.error("Failed to analyze content. Please try again.");
    } finally {
      set((state) => ({ isAnalyzing: { ...state.isAnalyzing, [postId]: false } }));
    }
  },
  updatePostAnalysis: (postId, analysis) => {
    set((state) => ({
      posts: state.posts.map(p => p.id === postId ? { ...p, analysis } : p)
    }));
  }
}));
