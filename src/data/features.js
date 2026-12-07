import { ShieldCheck, FileText, TrendingUp, Scale, Bot, BarChart3 } from 'lucide-react';

/** Capability modules. `span` controls the bento layout; `visual` picks the mini illustration. */
export const FEATURES = [
  { id: 'analysis', icon: ShieldCheck, span: 'lg:col-span-3 lg:row-span-2', visual: 'gauge', tone: 'dark' },
  { id: 'register', icon: FileText, span: 'lg:col-span-3', visual: 'rows', tone: 'light' },
  { id: 'forecast', icon: TrendingUp, span: 'lg:col-span-3', visual: 'line', tone: 'light' },
  { id: 'scenario', icon: Scale, span: 'lg:col-span-2', visual: null, tone: 'accent' },
  { id: 'assistant', icon: Bot, span: 'lg:col-span-2', visual: null, tone: 'light' },
  { id: 'reports', icon: BarChart3, span: 'lg:col-span-2', visual: null, tone: 'light' },
];
