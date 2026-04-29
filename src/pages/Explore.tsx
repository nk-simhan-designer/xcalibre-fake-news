
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Search, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import { MOCK_TRENDS } from '@/mockData';

export default function Explore() {
  return (
    <MainLayout>
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search XCalibre Intelligence" 
            className="pl-12 h-12 bg-secondary/50 border-none rounded-2xl focus-visible:ring-primary/20 text-lg"
          />
        </div>
      </div>

      <div className="p-4 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-black tracking-tight uppercase">Trending Intel</h2>
          </div>
          <div className="grid gap-4">
            {MOCK_TRENDS.map((trend) => (
              <Card key={trend.id} className="p-4 bg-card/50 border-border hover:bg-secondary/30 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{trend.category}</span>
                    <p className="text-lg font-bold tracking-tight">#{trend.name}</p>
                    <p className="text-sm text-muted-foreground">{(trend.postCount / 1000).toFixed(1)}K Analyst reports</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-black tracking-tight uppercase">Verified Headlines</h2>
          </div>
          <div className="space-y-4">
            {[
              { title: "Global Energy Crisis: Neural-verified source confirms 12% drop in supply.", time: "2h ago", source: "Intel Stream" },
              { title: "AI Integrity Act passes with 84% cross-border consensus.", time: "5h ago", source: "Gov Tracker" },
              { title: "Deepfake surge detected in regional election cycles.", time: "8h ago", source: "Threat Map" },
            ].map((news, i) => (
              <div key={i} className="p-4 rounded-2xl border border-border bg-secondary/20 hover:border-primary/30 transition-all cursor-pointer">
                <p className="font-bold mb-2">{news.title}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground font-bold">
                  <span className="text-primary uppercase tracking-widest">{news.source}</span>
                  <span>·</span>
                  <span>{news.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
