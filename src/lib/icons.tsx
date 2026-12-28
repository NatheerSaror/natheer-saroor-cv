import {
  Code2,
  Compass,
  Database,
  Gauge,
  Layers,
  Palette,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const cls = className ?? 'w-5 h-5';
  switch (name) {
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    default:
      return <Layers className={cls} aria-hidden="true" />;
  }
}
