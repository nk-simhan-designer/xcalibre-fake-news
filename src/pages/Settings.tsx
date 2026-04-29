
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/card';
import { Shield, Lock, Bell, Eye, Database, Info, ChevronRight, User, Key } from 'lucide-react';

const SETTINGS_GROUPS = [
  {
    title: 'Identity & Access',
    items: [
      { icon: User, label: 'Credential Information', desc: 'Manage your analyst profile and public identifiers.' },
      { icon: Key, label: 'Authentication Buffer', desc: 'Secure your neural link with multi-factor protocols.' },
    ]
  },
  {
    title: 'Neural Privacy',
    items: [
      { icon: Lock, label: 'Data Isolation', desc: 'Control who can track your verification history.' },
      { icon: Eye, label: 'Visibility Tier', desc: 'Adjust your encryption level for public streams.' },
    ]
  },
  {
    title: 'Alert Protocols',
    items: [
      { icon: Bell, label: 'Intelligence Feed', desc: 'Customise surge detection and mention alerts.' },
      { icon: Shield, label: 'Verification Alerts', desc: 'Get notified when your posts are truth-checked.' },
    ]
  },
  {
    title: 'System Cache',
    items: [
      { icon: Database, label: 'Archive Logs', desc: 'Download your full verifiable interaction history.' },
      { icon: Info, label: 'Protocol Version', desc: 'View current build: XCalibre v1.0.4-stable' },
    ]
  }
];

export default function Settings() {
  return (
    <MainLayout>
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border p-4">
        <h1 className="text-xl font-bold font-display tracking-tight uppercase">Protocol Settings</h1>
      </div>

      <div className="p-4 space-y-8 pb-20">
        {SETTINGS_GROUPS.map((group, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-sm font-black text-muted-foreground uppercase tracking-widest px-2">{group.title}</h2>
            <Card className="overflow-hidden border-border bg-card/30">
              {group.items.map((item, i) => (
                <div 
                  key={i} 
                  className="flex items-center justify-between p-5 hover:bg-secondary/50 cursor-pointer transition-colors border-b last:border-none border-border group"
                >
                  <div className="flex gap-4">
                    <div className="p-2.5 bg-secondary rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold tracking-tight">{item.label}</p>
                      <p className="text-xs text-muted-foreground font-medium">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              ))}
            </Card>
          </section>
        ))}

        <div className="p-8 text-center border-t border-border mt-12">
          <button className="text-destructive font-black uppercase text-xs tracking-widest hover:underline px-6 py-3 bg-destructive/5 rounded-full border border-destructive/10">
            Decommission Account Protocol
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
