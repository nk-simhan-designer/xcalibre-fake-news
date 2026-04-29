
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, LineChart, Line 
} from 'recharts';
import { ShieldAlert, TrendingUp, Users, CheckCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const trendData = [
  { name: 'Mon', attempts: 4000, fixed: 2400 },
  { name: 'Tue', attempts: 3000, fixed: 1398 },
  { name: 'Wed', attempts: 2000, fixed: 9800 },
  { name: 'Thu', attempts: 2780, fixed: 3908 },
  { name: 'Fri', attempts: 1890, fixed: 4800 },
  { name: 'Sat', attempts: 2390, fixed: 3800 },
  { name: 'Sun', attempts: 3490, fixed: 4300 },
];

const sourceData = [
  { name: 'Direct Links', value: 45 },
  { name: 'Cross-platform', value: 30 },
  { name: 'Bot Networks', value: 15 },
  { name: 'Other', value: 10 },
];

export default function Analytics() {
  return (
    <MainLayout showRightSidebar={false}>
      <div className="p-8 space-y-8 max-w-6xl mx-auto">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-display tracking-tight">Intelligence Dashboard</h1>
            <p className="text-muted-foreground">Monitor platform health and misinformation surge trends globally.</p>
          </div>
          <div className="flex space-x-2">
            <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center space-x-2">
               <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
               <span className="text-xs font-bold text-green-500 uppercase">System Nominal</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Flagged Content', value: '1,284', delta: '+12%', icon: ShieldAlert, color: 'text-brand' },
            { label: 'Active Analysts', value: '842', delta: '+5%', icon: Users, color: 'text-brand' },
            { label: 'Verified Truth', value: '12.4K', delta: '+18%', icon: CheckCircle, color: 'text-green-500' },
            { label: 'Avg Credibility', value: '82%', delta: '-2%', icon: TrendingUp, color: 'text-amber-500' },
          ].map((stat, i) => (
            <Card key={i} className="p-6 border-border bg-card/50">
              <div className="flex justify-between items-start">
                <stat.icon className={stat.color} size={24} />
                <span className={cn("text-xs font-bold flex items-center px-2 py-0.5 rounded-full",
                  stat.delta.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-destructive/10 text-destructive'
                )}>
                  {stat.delta.startsWith('+') ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                  {stat.delta}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-bold font-display">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 p-6 border-border bg-card">
            <h3 className="text-xl font-bold mb-6 font-display">Misinformation Attack Vectors (7D)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1D9BF0" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1D9BF0" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'gray', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: 'gray', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'black', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#1D9BF0' }}
                  />
                  <Area type="monotone" dataKey="attempts" stroke="#1D9BF0" fillOpacity={1} fill="url(#colorAtt)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6 border-border bg-card">
            <h3 className="text-xl font-bold mb-6 font-display">Source Credibility Heatmap</h3>
            <div className="space-y-6">
               {[
                 { name: 'Major Outlets', score: 92, color: 'bg-green-500' },
                 { name: 'Independent Blogs', score: 64, color: 'bg-amber-500' },
                 { name: 'Social Aggregators', score: 38, color: 'bg-amber-600' },
                 { name: 'Unclassified Repos', score: 12, color: 'bg-destructive' },
               ].map((source, i) => (
                 <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>{source.name}</span>
                      <span className="font-bold">{source.score}%</span>
                    </div>
                    <Progress value={source.score} className="h-1.5" indicatorClassName={source.color} />
                 </div>
               ))}
            </div>
            <div className="mt-10 p-4 rounded-xl bg-muted/30 border border-border">
               <p className="text-xs text-muted-foreground italic">"Independent blogs show a 15% increase in verification failure this quarter."</p>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <Card className="p-6 border-border bg-card">
             <h3 className="text-xl font-bold mb-6 font-display">Regional Credibility Trends</h3>
             <div className="h-[250px]">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={trendData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'gray', fontSize: 12}} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: 'gray', fontSize: 12}} />
                   <Tooltip />
                   <Bar dataKey="fixed" fill="#1D9BF0" radius={[4, 4, 0, 0]} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
           </Card>

           <Card className="p-6 border-border bg-card flex flex-col justify-center space-y-6">
             <div className="text-center space-y-2">
               <h3 className="text-4xl font-bold font-display">8.2M</h3>
               <p className="text-muted-foreground uppercase text-xs font-bold tracking-widest">Total Fact-checks Performed</p>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border text-center">
                   <p className="text-2xl font-bold">2.1s</p>
                   <p className="text-[10px] text-muted-foreground uppercase font-bold">Avg Analysis Speed</p>
                </div>
                <div className="p-4 rounded-xl border border-border text-center">
                   <p className="text-2xl font-bold">99.8%</p>
                   <p className="text-[10px] text-muted-foreground uppercase font-bold">System Uptime</p>
                </div>
             </div>
             <Button className="w-full bg-brand hover:bg-brand-hover rounded-full h-12 font-bold">Export Intelligence Report</Button>
           </Card>
        </div>
      </div>
    </MainLayout>
  );
}
