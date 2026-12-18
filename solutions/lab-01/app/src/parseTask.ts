// Natural-language quick add: turns "Call mum tomorrow 6pm #family !high"
// into { title: 'Call mum', due: '2026-12-18T18:00', tags: ['family'], priority: 'high' }.

export type Priority = 'high' | 'medium' | 'low';

export interface ParsedTask {
  title: string;
  /** Local date `YYYY-MM-DD`, or date and time `YYYY-MM-DDTHH:MM`. */
  due?: string;
  tags: string[];
  priority?: Priority;
}

const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const WEEKDAY_SHORT = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const PRIORITIES: Record<string, Priority> = { high: 'high', h: 'high', medium: 'medium', med: 'medium', m: 'medium', low: 'low', l: 'low' };

export function parseTask(input: string, now: Date = new Date()): ParsedTask {
  const tags: string[] = [];
  let priority: Priority | undefined;
  let date: Date | undefined;
  let time: { h: number; m: number } | undefined;

  let text = ` ${input} `;

  // #tags
  text = text.replace(/\s#([\p{L}\p{N}_-]+)(?=\s)/gu, (_, tag: string) => {
    const t = tag.toLowerCase();
    if (!tags.includes(t)) tags.push(t);
    return ' ';
  });

  // !priority
  text = text.replace(/\s!(high|medium|med|low|h|m|l)(?=\s)/gi, (_, p: string) => {
    priority = PRIORITIES[p.toLowerCase()];
    return ' ';
  });

  // in N days
  text = text.replace(/\sin\s+(\d{1,3})\s+days?(?=\s)/i, (_, n: string) => {
    date = addDays(startOfDay(now), Number(n));
    return ' ';
  });

  // today / tonight / tomorrow
  if (!date) {
    text = text.replace(/\s(today|tonight|tomorrow|tmrw)(?=\s)/i, (_, word: string) => {
      const w = word.toLowerCase();
      date = addDays(startOfDay(now), w === 'tomorrow' || w === 'tmrw' ? 1 : 0);
      if (w === 'tonight' && !time) time = { h: 20, m: 0 };
      return ' ';
    });
  }

  // (on|next) weekday — always the next occurrence after today
  if (!date) {
    const names = [...WEEKDAYS, ...WEEKDAY_SHORT].join('|');
    text = text.replace(new RegExp(`\\s(?:(?:on|next)\\s+)?(${names})(?=\\s)`, 'i'), (_, day: string) => {
      const d = day.toLowerCase();
      const target = WEEKDAYS.indexOf(d) >= 0 ? WEEKDAYS.indexOf(d) : WEEKDAY_SHORT.indexOf(d);
      let diff = (target - now.getDay() + 7) % 7;
      if (diff === 0) diff = 7;
      date = addDays(startOfDay(now), diff);
      return ' ';
    });
  }

  // (at) 6pm / 6:30pm / 18:00
  text = text.replace(/\s(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s?(am|pm)(?=\s)|\s(?:at\s+)?([01]?\d|2[0-3]):([0-5]\d)(?=\s)/i,
    (match, h12: string, m12: string, ampm: string, h24: string, m24: string) => {
      if (ampm) {
        const h = Number(h12);
        const m = Number(m12 ?? 0);
        if (h < 1 || h > 12 || m > 59) return match;
        time = { h: (h % 12) + (ampm.toLowerCase() === 'pm' ? 12 : 0), m };
      } else {
        time = { h: Number(h24), m: Number(m24) };
      }
      return ' ';
    });

  if (time && !date) date = startOfDay(now);

  const title = text.replace(/\s+/g, ' ').trim();
  return {
    title: title || input.trim(),
    due: date ? toDue(date, time) : undefined,
    tags,
    priority,
  };
}

/** Human-friendly label for a due value, relative to `now`: "Today 18:00", "Tomorrow", "Fri 25 Dec". */
export function formatDue(due: string, now: Date = new Date()): string {
  const [datePart, timePart] = due.split('T');
  const [y, mo, d] = datePart.split('-').map(Number);
  const dueDay = new Date(y, mo - 1, d);
  const days = Math.round((dueDay.getTime() - startOfDay(now).getTime()) / 86_400_000);
  const day =
    days === 0 ? 'Today'
    : days === 1 ? 'Tomorrow'
    : days === -1 ? 'Yesterday'
    : dueDay.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  return timePart ? `${day} ${timePart}` : day;
}

/** True when the due date (and time, if set) is before `now`. */
export function isOverdue(due: string, now: Date = new Date()): boolean {
  const [datePart, timePart] = due.split('T');
  const [y, mo, d] = datePart.split('-').map(Number);
  if (timePart) {
    const [h, m] = timePart.split(':').map(Number);
    return new Date(y, mo - 1, d, h, m) < now;
  }
  return new Date(y, mo - 1, d) < startOfDay(now);
}

function toDue(date: Date, time?: { h: number; m: number }): string {
  const iso = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return time ? `${iso}T${pad(time.h)}:${pad(time.m)}` : iso;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}
