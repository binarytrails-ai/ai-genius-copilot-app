// Task model and pure state helpers. Keep this file free of React so it is easy to test.

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
}

export type Filter = 'all' | 'active' | 'done';

export type TaskAction =
  | { type: 'add'; title: string; id?: string; now?: number }
  | { type: 'toggle'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'clearDone' };

export const STORAGE_KEY = 'genius-todo.tasks';

export function createTask(title: string, id: string = newId(), now: number = Date.now()): Task {
  return { id, title: title.trim(), done: false, createdAt: now };
}

export function tasksReducer(tasks: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'add': {
      const title = action.title.trim();
      if (!title) return tasks;
      return [createTask(title, action.id, action.now), ...tasks];
    }
    case 'toggle':
      return tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'remove':
      return tasks.filter((t) => t.id !== action.id);
    case 'clearDone':
      return tasks.filter((t) => !t.done);
  }
}

export function filterTasks(tasks: Task[], filter: Filter): Task[] {
  if (filter === 'active') return tasks.filter((t) => !t.done);
  if (filter === 'done') return tasks.filter((t) => t.done);
  return tasks;
}

export function remainingCount(tasks: Task[]): number {
  return tasks.filter((t) => !t.done).length;
}

export function loadTasks(storage: Pick<Storage, 'getItem'> = localStorage): Task[] {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Task[]) : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[], storage: Pick<Storage, 'setItem'> = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function newId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
}
