import { describe, expect, it } from 'vitest';
import { filterTasks, loadTasks, remainingCount, saveTasks, STORAGE_KEY, tasksReducer, type Task } from './tasks';

const task = (id: string, done = false): Task => ({ id, title: `Task ${id}`, done, createdAt: 0 });

describe('tasksReducer', () => {
  it('adds a trimmed task to the top of the list', () => {
    const result = tasksReducer([task('a')], { type: 'add', title: '  Buy milk  ', id: 'b', now: 1 });
    expect(result[0]).toEqual({ id: 'b', title: 'Buy milk', done: false, createdAt: 1 });
    expect(result).toHaveLength(2);
  });

  it('ignores empty titles', () => {
    const state = [task('a')];
    expect(tasksReducer(state, { type: 'add', title: '   ' })).toBe(state);
  });

  it('toggles, removes and clears completed tasks', () => {
    let state = [task('a'), task('b')];
    state = tasksReducer(state, { type: 'toggle', id: 'a' });
    expect(state[0].done).toBe(true);
    state = tasksReducer(state, { type: 'remove', id: 'b' });
    expect(state.map((t) => t.id)).toEqual(['a']);
    state = tasksReducer(state, { type: 'clearDone' });
    expect(state).toEqual([]);
  });
});

describe('filterTasks and remainingCount', () => {
  const tasks = [task('a'), task('b', true), task('c')];

  it('filters by status', () => {
    expect(filterTasks(tasks, 'all')).toHaveLength(3);
    expect(filterTasks(tasks, 'active').map((t) => t.id)).toEqual(['a', 'c']);
    expect(filterTasks(tasks, 'done').map((t) => t.id)).toEqual(['b']);
  });

  it('counts tasks that are not done', () => {
    expect(remainingCount(tasks)).toBe(2);
  });
});

describe('persistence', () => {
  it('round-trips tasks through storage', () => {
    saveTasks([task('a')]);
    expect(loadTasks()).toEqual([task('a')]);
  });

  it('returns an empty list for missing or corrupt data', () => {
    expect(loadTasks()).toEqual([]);
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadTasks()).toEqual([]);
  });
});
