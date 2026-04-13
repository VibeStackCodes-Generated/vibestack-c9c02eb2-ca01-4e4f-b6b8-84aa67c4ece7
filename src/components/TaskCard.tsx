import { Task } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { PriorityBadge } from './PriorityBadge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { GripVertical, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface TaskCardProps {
  task: Task;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDelete: (taskId: string) => void;
}

export function TaskCard({ task, onDragStart, onDelete }: TaskCardProps) {
  const initials = task.assignee.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        draggable
        onDragStart={(e) => onDragStart(e, task.id)}
        className="group cursor-grab bg-card border border-border/60 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-200 active:cursor-grabbing active:shadow-lg active:scale-[1.02] py-0"
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-2">
            <div className="mt-1 text-muted-foreground/40 group-hover:text-muted-foreground/70 transition-colors">
              <GripVertical className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-sm leading-snug text-foreground">
                  {task.title}
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(task.id);
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                {task.description}
              </p>
              <div className="flex items-center justify-between pt-1">
                <PriorityBadge priority={task.priority} />
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground hidden sm:inline">
                    {task.assignee.name.split(' ')[0]}
                  </span>
                  <Avatar className="h-6 w-6 ring-2 ring-background">
                    <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} loading="lazy" />
                    <AvatarFallback className="text-[10px] font-medium bg-primary/10 text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
