
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ShieldCheck, ArrowRight, User, Globe } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Auth() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />

      <Card className="w-full max-w-md border-border bg-card/30 backdrop-blur-3xl shadow-2xl relative z-10 p-10 space-y-8 rounded-[2rem]">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 transform rotate-12">
            <ShieldCheck className="h-10 w-10 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-bold font-display tracking-tighter">
              {mode === 'login' ? 'XCalibre Protocol' : 'Join the Network'}
            </h1>
            <p className="text-muted-foreground font-medium">
              {mode === 'login' 
                ? 'Authenticate to access global intel.' 
                : 'Initialize your analyst credentials.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <Input placeholder="Full Name" className="h-14 bg-secondary/50 rounded-2xl border-border px-6 text-lg" />
          )}
          <Input type="email" placeholder="Email address" className="h-14 bg-secondary/50 rounded-2xl border-border px-6 text-lg" />
          <Input type="password" placeholder="Password" className="h-14 bg-secondary/50 rounded-2xl border-border px-6 text-lg" />
          <Button type="submit" className="w-full h-14 rounded-2xl bg-primary hover:opacity-90 text-white text-lg font-black uppercase tracking-widest shadow-xl shadow-primary/20">
            {mode === 'login' ? 'Authorize' : 'Initialize'}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
            <span className="bg-card px-4 text-muted-foreground">Neural Link</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="h-14 rounded-2xl border-border hover:bg-secondary/50 font-bold group">
            <Globe className="mr-2 h-5 w-5 group-hover:text-primary transition-colors" /> Google
          </Button>
          <Button variant="outline" className="h-14 rounded-2xl border-border hover:bg-secondary/50 font-bold group">
            <User className="mr-2 h-5 w-5 group-hover:text-primary transition-colors" /> GitHub
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground font-medium">
          {mode === 'login' ? (
            <>
              New to the protocol?{' '}
              <button onClick={() => setMode('signup')} className="text-primary font-bold hover:underline tracking-tight">Access Invite</button>
            </>
          ) : (
            <>
              Already authorized?{' '}
              <button onClick={() => setMode('login')} className="text-primary font-bold hover:underline tracking-tight">Log in</button>
            </>
          )}
        </p>

        <div className="text-center">
           <Link to="/forgot-password" size="sm" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Forgot your authentication key?
           </Link>
        </div>
      </Card>
    </div>
  );
}
