import {
  Bot,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  TrendingUp,
  Workflow,
  type LucideProps,
} from "lucide-react";

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  Layout,
  Server,
  Database,
  Bot,
  Smartphone,
  Cloud,
  Code2,
  Sparkles,
  Workflow,
  TrendingUp,
  Terminal,
};

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] || Code2;
  return <Icon className={className} />;
}
