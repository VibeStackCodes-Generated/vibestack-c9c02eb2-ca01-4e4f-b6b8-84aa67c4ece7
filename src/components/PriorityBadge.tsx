import { Priority } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { ArrowUp, ArrowRight, ArrowDown } from 'lucide-react';

const config: Record<Priority, { label: string; className: string; Icon: React.ElementType }> = {
  high: {
    label: 'High',
    className: 'bg-[var(--color-high-bg)] text-[var(--color-high)] border-[var(--color-high)]/20 hover:bg-[var(--color-high-bg)]',
    Icon: ArrowUp,
  },
  medium: {
    label: 'Medium',
    className: 'bg-[var(--color-medium-bg)] text-[var(--color-medium)] border-[var(--color-medium)]/20 hover:bg-[var(--color-medium-bg)]',
    Icon: ArrowRight,
  },
  low: {
    label: 'Low',
    className: 'bg-[var(--color-low-bg)] text-[var(--color-low)] border-[var(--color-low)]/20 hover:bg-[var(--color-low-bg)]',
    Icon: ArrowDown,
  },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { label, className, Icon } = config[priority];
  return (
    <Badge variant="outline" className={`gap-1 text-xs font-medium ${className}`}>
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  );
}
