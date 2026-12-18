import { useEffect, useReducer, useState, type FormEvent } from 'react';
import { formatDue, isOverdue, parseTask } from './parseTask';
import { filterTasks, loadTasks, remainingCount, saveTasks, tasksReducer, type Filter, type TaskDetails } from './tasks';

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
    const { title, ...details } = parseTask(draft);
    dispatch({ type: 'add', title, details });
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
          placeholder="Try: Call mum tomorrow 6pm #family !high"
          autoComplete="off"
        />
        <button type="submit">Add</button>
      </form>
      <QuickAddPreview draft={draft} />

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
              <div className="task-body">
                <label htmlFor={`task-${task.id}`}>{task.title}</label>
                <TaskChips details={task} done={task.done} />
              </div>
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

/** Shows what the quick-add parser understood before the task is added. */
function QuickAddPreview({ draft }: { draft: string }) {
  if (!draft.trim()) return null;
  const { title, ...details } = parseTask(draft);
  if (!details.due && !details.tags.length && !details.priority) return null;
  return (
    <p className="preview" aria-live="polite">
      <span className="preview-label">Will add:</span> <strong>{title}</strong>
      <TaskChips details={details} />
    </p>
  );
}

function TaskChips({ details, done = false }: { details: TaskDetails; done?: boolean }) {
  const { due, tags = [], priority } = details;
  if (!due && !tags.length && !priority) return null;
  return (
    <span className="chips">
      {priority && <span className={`chip priority-${priority}`}>{priority}</span>}
      {due && (
        <span className={!done && isOverdue(due) ? 'chip due overdue' : 'chip due'}>
          <span aria-hidden="true">📅 </span>
          {formatDue(due)}
        </span>
      )}
      {tags.map((tag) => (
        <span key={tag} className="chip tag">
          #{tag}
        </span>
      ))}
    </span>
  );
}
