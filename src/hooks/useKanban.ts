import { useState, useCallback } from 'react';
import { Task, ColumnId, Priority, Assignee } from '@/lib/types';
import { INITIAL_TASKS } from '@/lib/data';

export function useKanban() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const getTasksByColumn = useCallback(
    (columnId: ColumnId) => tasks.filter((t) => t.columnId === columnId),
    [tasks]
  );

  const moveTask = useCallback((taskId: string, targetColumnId: ColumnId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, columnId: targetColumnId } : t))
    );
  }, []);

  const addTask = useCallback(
    (data: { title: string; description: string; priority: Priority; assignee: Assignee }) => {
      const newTask: Task = {
        id: `task-${Date.now()}`,
        title: data.title,
        description: data.description,
        priority: data.priority,
        assignee: data.assignee,
        columnId: 'todo',
        createdAt: new Date(),
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    []
  );

  const deleteTask = useCallback((taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  return { tasks, getTasksByColumn, moveTask, addTask, deleteTask };
}
