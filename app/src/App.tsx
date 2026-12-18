import { useEffect, useReducer, useState, type FormEvent } from 'react';
import { filterTasks, loadTasks, remainingCount, saveTasks, tasksReducer, type Filter } from './tasks';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
];

export default function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, () => loadTasks());
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => saveTasks(tasks), [tasks]);

  const visible = filterTasks(tasks, filter);
  const left = remainingCount(tasks);
  const hasDone = tasks.some((t) => t.done);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    dispatch({ type: 'add', title: draft });
    setDraft('');
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Genius Todo</h1>
        <p className="tagline">From natural language to real action.</p>
      </header>

      <form className="add-form" onSubmit={handleSubmit}>
        <label htmlFor="new-task" className="visually-hidden">
          New task
        </label>
        <input
          id="new-task"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What needs doing?"
          autoComplete="off"
        />
        <button type="submit">Add</button>
      </form>

      <nav className="filters" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            className={filter === f.value ? 'active' : ''}
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </nav>

      {visible.length === 0 ? (
        <p className="empty">{tasks.length === 0 ? 'Nothing to do yet. Add your first task above.' : 'No tasks match this filter.'}</p>
      ) : (
        <ul className="task-list" aria-label="Tasks">
          {visible.map((task) => (
            <li key={task.id} className={task.done ? 'task done' : 'task'}>
              <input
                type="checkbox"
                id={`task-${task.id}`}
                checked={task.done}
                onChange={() => dispatch({ type: 'toggle', id: task.id })}
              />
              <label htmlFor={`task-${task.id}`}>{task.title}</label>
              <button
                type="button"
                className="delete"
                aria-label={`Delete ${task.title}`}
                onClick={() => dispatch({ type: 'remove', id: task.id })}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <footer className="app-footer">
        <span aria-live="polite">
          {left} {left === 1 ? 'task' : 'tasks'} left
        </span>
        {hasDone && (
          <button type="button" className="link" onClick={() => dispatch({ type: 'clearDone' })}>
            Clear completed
          </button>
        )}
      </footer>
    </main>
  );
}
