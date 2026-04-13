export type Priority = 'high' | 'medium' | 'low';
export type ColumnId = 'todo' | 'in-progress' | 'done';

export interface Assignee {
  id: string;
  name: string;
  avatar: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  assignee: Assignee;
  columnId: ColumnId;
  createdAt: Date;
}

export interface Column {
  id: ColumnId;
  title: string;
  color: string;
  dotColor: string;
}
