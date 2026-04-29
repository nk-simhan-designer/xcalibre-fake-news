
import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck, Search, Link as LinkIcon, FileText, AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';

export default function Detector() {
  const [inputType, setInputType] = useState<'text' | 'url'>('text');
  const [content, setContent] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleVerify = async () => {
    if (!content.trim()) return;
    setIsVerifying(true);
    setResult(null);
    
    // Simulate complex analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setResult({
      authenticity: 74,
      bias: 'Center-Right',
      clickbait: 12,
      sourceCredibility: 'High',
      explanation: 'Analysis suggests the core claims are verifiable through major news outlets, though some emotional language is present in the concluding paragraphs.',
      entities: ['Global Trade Organization', 'Economic Forum'],
      riskFactors: [
        { label: 'Unverified Quote', severity: 'low' },
        { label: 'Hyperlinked Authority', severity: 'high' }
      ],
      chartData: [
        { name: 'Factual', value: 74, color: '#1D9BF0' },
        { name: 'Opinion', value: 15, color: '#F27D26' },
        { name: 'Unverifiable', value: 11, color: '#EE4444' }
      ]
    });
    setIsVerifying(false);
  };

  return (
    <MainLayout showRightSidebar={false}>
      <div className="p-4 md:p-8 space-y-8 max-w-4xl mx-auto">
        <header className="space-y-2 text-center pb-8 border-b border-border">
          <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 px-4 mb-2 uppercase font-black tracking-widest text-[10px]">AI Security Lab</Badge>
          <h1 className="text-5xl font-black font-display tracking-tighter">XCalibre Verification Protocol</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Neural linguistic analysis engine. Identify bias, credible sources, and syntactic deception in real-time.</p>
        </header>

        <section className="space-y-6">
          <div className="flex space-x-2 bg-secondary/30 p-1.5 rounded-2xl w-fit mx-auto border border-border">
            <Button 
              variant={inputType === 'text' ? 'secondary' : 'ghost'} 
              className={cn("rounded-xl px-6", inputType === 'text' && "bg-card shadow-lg")}
              onClick={() => setInputType('text')}
            >
              <FileText className="h-4 w-4 mr-2" /> Text Content
            </Button>
            <Button 
              variant={inputType === 'url' ? 'secondary' : 'ghost'} 
              className={cn("rounded-xl px-6", inputType === 'url' && "bg-card shadow-lg")}
              onClick={() => setInputType('url')}
            >
              <LinkIcon className="h-4 w-4 mr-2" /> Article URL
            </Button>
          </div>

          <div className="relative group max-w-3xl mx-auto">
            {inputType === 'text' ? (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste intelligence report or public article for verification..."
                className="w-full bg-card/30 border border-border rounded-3xl p-8 min-h-[250px] text-lg focus:border-primary/50 outline-none transition-all placeholder:text-muted-foreground/50 shadow-inner"
              />
            ) : (
              <div className="relative">
                <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                <Input
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="https://intel-source.xyz/encrypted-report"
                  className="h-20 pl-16 rounded-3xl text-xl bg-card/30 border border-border focus-visible:ring-primary/20"
                />
              </div>
            )}
            
            <Button 
              className="absolute bottom-6 right-6 rounded-full bg-primary hover:opacity-90 h-14 px-10 font-black text-white shadow-xl shadow-primary/20 uppercase tracking-tight transition-all active:scale-95"
              disabled={!content.trim() || isVerifying}
              onClick={handleVerify}
            >
              {isVerifying ? (
                <>
                  <Search className="h-5 w-5 mr-3 animate-spin" /> Analyzing Intelligence...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5 mr-3" /> Initiate Protocol
                </>
              )}
            </Button>
          </div>
        </section>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-32"
            >
              {/* Score Cards */}
              <Card className="p-8 bg-gradient-to-br from-card to-background border-border space-y-6 rounded-3xl overflow-hidden relative group">
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all"></div>
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Confidence Rating</p>
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="relative h-40 w-40">
                    <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/10" />
                      <circle 
                        cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" 
                        strokeDasharray={282}
                        strokeDashoffset={282 - (282 * result.authenticity) / 100}
                        strokeLinecap="round"
                        className="text-primary transition-all duration-1000 shadow-lg"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-5xl font-black tracking-tighter">{result.authenticity}</span>
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Authentic</span>
                    </div>
                  </div>
                  <Badge className="px-4 py-1.5 rounded-full bg-green-500/10 text-green-400 border-green-500/20 text-xs font-bold">
                    <CheckCircle2 className="h-4 w-4 mr-2" /> Verified Accurate
                  </Badge>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-card to-background border-border flex flex-col justify-between rounded-3xl">
                <div className="space-y-6">
                  <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Bias Breakdown</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <p className="text-3xl font-black tracking-tighter">{result.bias}</p>
                      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-1">Spectrum Index</span>
                    </div>
                    <div className="h-3 w-full bg-secondary rounded-full relative overflow-hidden p-0.5">
                       <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-border z-10" />
                       <div className="absolute top-0.5 bottom-0.5 left-[65%] w-10 bg-primary/30 rounded-full -translate-x-1/2 border border-primary/20" />
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground/60 font-black tracking-widest pt-1">
                      <span>LEFTWING</span>
                      <span>NEUTRAL</span>
                      <span>RIGHTWING</span>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-border mt-8">
                   <p className="text-xs text-muted-foreground/80 leading-relaxed font-medium">Primary Entities: <span className="text-foreground">{result.entities.join(', ')}</span></p>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-card to-background border-border space-y-6 rounded-3xl">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Neural Sentiment Map</p>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={result.chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        {result.chartData.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'black', border: '1px solid #333', borderRadius: '12px', fontSize: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center flex-wrap gap-4 pt-2">
                  {result.chartData.map((d: any) => (
                    <div key={d.name} className="flex items-center space-x-2">
                      <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: d.color }} />
                      <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">{d.name}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="md:col-span-3 p-10 bg-card border-border grid grid-cols-1 md:grid-cols-5 gap-12 rounded-3xl overflow-hidden relative">
                <div className="md:col-span-3 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-4xl font-black font-display tracking-tighter">AI Verification Logic</h3>
                    <div className="h-1 w-20 bg-primary/40 rounded-full"></div>
                  </div>
                  <p className="text-xl leading-relaxed text-muted-foreground/90 font-medium">{result.explanation}</p>
                  
                  <div className="flex flex-wrap gap-3 pt-6">
                    {result.riskFactors.map((risk: any, i: number) => (
                      <Badge key={i} variant="outline" className={cn("px-5 py-2.5 text-xs font-bold rounded-xl border-2", 
                        risk.severity === 'high' ? 'bg-destructive/10 border-destructive/20 text-destructive' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                      )}>
                        {risk.severity === 'high' ? <AlertCircle className="h-4 w-4 mr-2" /> : <Info className="h-4 w-4 mr-2" />}
                        {risk.label.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                  <h3 className="text-2xl font-black font-display tracking-tight">Source Corroboration</h3>
                  <div className="space-y-3">
                    {[
                      { source: 'Associated Press', status: 'SYNCHRONIZED', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/5' },
                      { source: 'Reuters Legal', status: 'PARTIAL MATCH', icon: Info, color: 'text-amber-500', bg: 'bg-amber-500/5' },
                      { source: 'Wired Intel', status: 'SYNCHRONIZED', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/5' },
                    ].map((s, i) => (
                      <div key={i} className={cn("flex items-center justify-between p-4 rounded-2xl border border-border group hover:border-primary/30 transition-all cursor-pointer", s.bg)}>
                        <div className="flex items-center space-x-4">
                           <div className="h-10 w-10 rounded-xl bg-background border border-border flex items-center justify-center font-black text-xs group-hover:bg-primary group-hover:text-white transition-colors">{s.source[0]}</div>
                           <span className="font-bold text-sm tracking-tight">{s.source}</span>
                        </div>
                        <div className={cn("flex items-center text-[10px] font-black tracking-widest", s.color)}>
                          <s.icon className="h-3 w-3 mr-2" /> {s.status}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full text-primary font-black uppercase text-xs tracking-widest hover:bg-primary/5">Deep Investigation (12 Sources)</Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {isVerifying && (
          <div className="py-20 text-center space-y-6">
            <div className="relative inline-block">
               <div className="h-24 w-24 border-4 border-brand/20 border-t-brand rounded-full animate-spin" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <ShieldCheck className="h-8 w-8 text-brand animate-pulse" />
               </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-display">Deep Scanning Content</h2>
              <p className="text-muted-foreground animate-pulse">Running neural linguistic analysis & cross-referencing global databases...</p>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
