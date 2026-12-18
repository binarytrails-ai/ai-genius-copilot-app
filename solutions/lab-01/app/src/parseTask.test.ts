import { describe, expect, it } from 'vitest';
import { formatDue, isOverdue, parseTask } from './parseTask';

// Thursday 17 December 2026, 09:00 local time
const NOW = new Date(2026, 11, 17, 9, 0);

describe('parseTask', () => {
  it('parses the example from the issue', () => {
    expect(parseTask('Call mum tomorrow 6pm #family !high', NOW)).toEqual({
      title: 'Call mum',
      due: '2026-12-18T18:00',
      tags: ['family'],
      priority: 'high',
    });
  });

  it('keeps plain text as the title', () => {
    expect(parseTask('Buy milk', NOW)).toEqual({ title: 'Buy milk', tags: [] });
  });

  it.each([
    ['Pay rent today', '2026-12-17'],
    ['Pay rent tomorrow', '2026-12-18'],
    ['Pay rent in 3 days', '2026-12-20'],
    ['Pay rent on monday', '2026-12-21'],
    ['Pay rent fri', '2026-12-18'],
    ['Pay rent next thursday', '2026-12-24'],
  ])('understands the date in "%s"', (input, due) => {
    expect(parseTask(input, NOW)).toMatchObject({ title: 'Pay rent', due });
  });

  it.each([
    ['Standup at 9:30am', '2026-12-17T09:30'],
    ['Standup 12am', '2026-12-17T00:00'],
    ['Standup 12pm', '2026-12-17T12:00'],
    ['Standup 18:45', '2026-12-17T18:45'],
    ['Standup tonight', '2026-12-17T20:00'],
  ])('understands the time in "%s"', (input, due) => {
    expect(parseTask(input, NOW)).toMatchObject({ title: 'Standup', due });
  });

  it('collects several tags, lower-cased and without duplicates', () => {
    expect(parseTask('Plan trip #Travel #family #travel', NOW).tags).toEqual(['travel', 'family']);
  });

  it.each([
    ['!high', 'high'],
    ['!h', 'high'],
    ['!med', 'medium'],
    ['!LOW', 'low'],
  ])('maps %s to %s priority', (token, priority) => {
    expect(parseTask(`Fix bug ${token}`, NOW).priority).toBe(priority);
  });

  it('leaves unknown tokens and invalid times in the title', () => {
    expect(parseTask('Read chapter 13pm !urgent', NOW)).toEqual({ title: 'Read chapter 13pm !urgent', tags: [] });
  });

  it('does not treat words that merely contain a keyword as dates', () => {
    expect(parseTask('Todays notes', NOW)).toEqual({ title: 'Todays notes', tags: [] });
  });

  it('falls back to the raw input when only metadata was typed', () => {
    expect(parseTask('#home', NOW).title).toBe('#home');
  });
});

describe('formatDue', () => {
  it('uses relative labels for nearby days', () => {
    expect(formatDue('2026-12-17T18:00', NOW)).toBe('Today 18:00');
    expect(formatDue('2026-12-18', NOW)).toBe('Tomorrow');
    expect(formatDue('2026-12-16', NOW)).toBe('Yesterday');
  });

  it('shows weekday and date further out', () => {
    expect(formatDue('2026-12-25', NOW)).toBe('Fri 25 Dec');
  });
});

describe('isOverdue', () => {
  it('compares dates and times with now', () => {
    expect(isOverdue('2026-12-16', NOW)).toBe(true);
    expect(isOverdue('2026-12-17', NOW)).toBe(false);
    expect(isOverdue('2026-12-17T08:00', NOW)).toBe(true);
    expect(isOverdue('2026-12-17T10:00', NOW)).toBe(false);
  });
});
