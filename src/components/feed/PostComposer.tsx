
import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Smile, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

export function PostComposer() {
  const [content, setContent] = useState('');
  const [media, setMedia] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addPost } = useAppStore();

  const handlePost = () => {
    if (!content.trim() && media.length === 0) return;
    addPost(content, media);
    setContent('');
    setMedia([]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setMedia(prev => [...prev, event.target!.result as string].slice(0, 4));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeMedia = (index: number) => {
    setMedia(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 border-b border-border flex gap-4">
      <div className="h-12 w-12 rounded-full overflow-hidden shrink-0 bg-gradient-to-tr from-indigo-500 to-purple-500">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="Avatar" />
      </div>
      
      <div className="flex-1 space-y-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's happening?"
          className="w-full bg-transparent border-none focus:ring-0 text-lg resize-none h-16 placeholder:text-muted-foreground outline-none"
        />

        {media.length > 0 && (
          <div className={cn(
            "grid gap-2 rounded-2xl overflow-hidden border border-border",
            media.length === 1 ? "grid-cols-1" : "grid-cols-2"
          )}>
            {media.map((url, idx) => (
              <div key={idx} className="relative aspect-video bg-muted group">
                {url.startsWith('data:video') ? (
                  <video src={url} className="w-full h-full object-cover" />
                ) : (
                  <img src={url} alt="Preview" className="w-full h-full object-cover" />
                )}
                <button 
                  onClick={() => removeMedia(idx)}
                  className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex gap-4 text-primary">
            <input 
              type="file" 
              accept="image/*,video/*" 
              multiple 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 rounded-full hover:bg-primary/10"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImageIcon className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-primary/10">
              <Smile className="h-5 w-5" />
            </Button>
          </div>
          
          <Button 
            disabled={!content.trim() && media.length === 0} 
            onClick={handlePost}
            className="px-6 py-2 bg-primary hover:opacity-90 text-white rounded-full font-bold text-sm transition-all"
          >
            Post Truth
          </Button>
        </div>
      </div>
    </div>
  );
}
