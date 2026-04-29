
import { Search, MoreHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MOCK_TRENDS } from '@/mockData';

export function RightSidebar() {
  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="space-y-4">
        <h3 className="text-sm font-black uppercase tracking-tighter text-muted-foreground/60">Live Intelligence</h3>
        <Card className="p-6 bg-gradient-to-br from-card to-background rounded-3xl border border-border relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-primary/20 blur-3xl group-hover:bg-primary/30 transition-colors"></div>
          <p className="text-xs text-muted-foreground mb-2">Network Credibility</p>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-black text-primary">84</span>
            <span className="text-muted-foreground font-bold mb-2">/100</span>
          </div>
          <div className="w-full h-1.5 bg-secondary rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-primary w-[84%] transition-all duration-1000"></div>
          </div>
          <p className="text-[10px] text-muted-foreground mt-4 leading-tight uppercase font-bold tracking-wider">
            Verified data streams active. Misinformation surge detected in 4 sectors.
          </p>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-black uppercase tracking-tighter text-muted-foreground/60">Global Bias Map</h3>
        <div className="space-y-4 p-4 rounded-3xl border border-border bg-card/20">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs mb-1">
               <span className="text-muted-foreground/80">Sentiment Bias</span>
               <span className="text-foreground font-bold">Moderate Center</span>
            </div>
            <div className="w-full h-1 bg-secondary rounded-full flex overflow-hidden">
               <div className="w-1/2"></div>
               <div className="w-1/4 bg-primary/50"></div>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs mb-1">
               <span className="text-muted-foreground/80">Propaganda Index</span>
               <span className="text-destructive font-black">Low Risk</span>
            </div>
            <div className="w-full h-1 bg-secondary rounded-full">
               <div className="w-[12%] bg-green-500 h-full"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-black uppercase tracking-tighter text-muted-foreground/60">Trending Briefs</h3>
        <Card className="bg-muted/10 border border-border rounded-3xl overflow-hidden p-2">
          <div className="space-y-1">
            {MOCK_TRENDS.slice(0, 3).map((trend) => (
              <div key={trend.id} className="p-3 hover:bg-secondary rounded-2xl cursor-pointer transition-colors">
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{trend.category}</span>
                <p className="font-bold text-sm tracking-tight">#{trend.name}</p>
                <p className="text-[10px] text-muted-foreground">{(trend.postCount / 1000).toFixed(1)}K Analysts verified</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-auto p-5 bg-primary/5 rounded-3xl border border-primary/10 mb-6">
        <h4 className="text-xs font-bold text-primary mb-1">XCalibre Intelligence Pro</h4>
        <p className="text-[11px] text-muted-foreground leading-normal mb-4 font-medium">
          Get real-time deep-fake detection and neural-link source validation.
        </p>
        <Button className="w-full h-10 bg-primary/20 hover:bg-primary/30 text-primary text-xs font-black rounded-xl border border-primary/30 uppercase tracking-tighter">
          Upgrade Protocol
        </Button>
      </div>
    </div>
  );
}
