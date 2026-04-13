import { useCallback } from 'react';
import { COLUMNS } from '@/lib/data';
import { ColumnId } from '@/lib/types';
import { useKanban } from '@/hooks/useKanban';
import { KanbanColumn } from '@/components/KanbanColumn';
import { AddTaskDialog } from '@/components/AddTaskDialog';
import { LayoutDashboard } from 'lucide-react';

export default function Index() {
  const { getTasksByColumn, moveTask, addTask, deleteTask } = useKanban();

  const handleDragStart = useCallback((e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDrop = useCallback(
    (taskId: string, columnId: ColumnId) => {
      moveTask(taskId, columnId);
    },
    [moveTask]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary text-primary-foreground">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground tracking-tight">TaskFlow</h1>
                <p className="text-xs text-muted-foreground -mt-0.5 hidden sm:block">Sprint Board — Q2 2025</p>
              </div>
            </div>
            <AddTaskDialog onAdd={addTask} />
          </div>
        </div>
      </header>

      {/* Board */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={getTasksByColumn(column.id)}
              onDragStart={handleDragStart}
              onDrop={handleDrop}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
