import { useState } from 'react';
import { Column, Task, ColumnId } from '@/lib/types';
import { TaskCard } from './TaskCard';
import { AnimatePresence } from 'framer-motion';

interface KanbanColumnProps {
  column: Column;
  tasks: Task[];
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDrop: (taskId: string, columnId: ColumnId) => void;
  onDelete: (taskId: string) => void;
}

export function KanbanColumn({ column, tasks, onDragStart, onDrop, onDelete }: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onDrop(taskId, column.id);
    }
  };

  return (
    <div
      className={`flex flex-col rounded-xl transition-all duration-200 ${
        isDragOver
          ? 'ring-2 ring-primary/30 bg-primary/5'
          : column.color
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center gap-3 px-4 pt-4 pb-2">
        <div className={`h-2.5 w-2.5 rounded-full ${column.dotColor}`} />
        <h2 className="font-semibold text-sm text-foreground">{column.title}</h2>
        <span className="ml-auto text-xs font-medium text-muted-foreground bg-background/80 rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>
      <div className="flex-1 p-3 space-y-3 min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDragStart={onDragStart}
              onDelete={onDelete}
            />
          ))}
        </AnimatePresence>
        {tasks.length === 0 && (
          <div className={`flex items-center justify-center h-32 rounded-lg border-2 border-dashed transition-colors ${
            isDragOver ? 'border-primary/40 bg-primary/5' : 'border-border/50'
          }`}>
            <p className="text-xs text-muted-foreground">Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
}
