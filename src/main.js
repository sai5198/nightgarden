import './styles.css';
import { mountNightSky } from './night-sky.js';

const STORAGE_KEY = 'another-planner-v2';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const ICONS = {
  spark:
    '<path d="M12 2.8c.7 5.2 3.9 8.5 9.2 9.2-5.3.7-8.5 4-9.2 9.2-.7-5.2-3.9-8.5-9.2-9.2 5.3-.7 8.5-4 9.2-9.2Z" fill="currentColor" stroke="none"/><path d="M19 2.5v3M17.5 4h3" stroke-width="1.4"/>',
  today:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  week: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  year: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  map: '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M10.9 7 6.4 15.9M13.1 7l4.5 8.9"/>',
  notes:
    '<path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M15 3v4h4M9 12h6M9 16h5"/>',
  droplet:
    '<path d="M12 3.2c3.2 3.6 6 6.8 6 10.2a6 6 0 0 1-12 0c0-3.4 2.8-6.6 6-10.2Z"/>',
  moon: '<path d="M20 14.2A8.4 8.4 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  habits:
    '<path d="M20 11a8 8 0 0 0-14.7-3.6L4 9M4 4v5h5M4 13a8 8 0 0 0 14.7 3.6L20 15M20 20v-5h-5"/>',
  sprout:
    '<path d="M12 21v-8M12 13c0-4 2.5-7 7-7 0 4.2-2.6 7-7 7ZM12 16c0-3-2-5.5-5.5-5.5 0 3.3 2 5.5 5.5 5.5Z"/>',
  flame:
    '<path d="M12 3c.8 3.2 5 5 5 9.5a5 5 0 0 1-10 0c0-1.7.7-3 1.7-4.2.2 1.4.9 2.3 1.8 2.7C10.2 8.3 10.6 5.4 12 3Z"/>',
  lists:
    '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.2 1.2L7 4.8M3.5 12l1.2 1.2L7 10.8M3.5 18l1.2 1.2L7 16.8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chevronLeft: '<path d="m14.5 5-7 7 7 7"/>',
  chevronRight: '<path d="m9.5 5 7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M6 12h12"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14"/>',
  upload: '<path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 20h14"/>',
  install:
    '<path d="M12 3v11M8 10l4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  trash:
    '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l.8 12a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8l.8-12M10 11v5M14 11v5"/>',
  pen: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m13.5 7.5 3 3"/>',
  heart:
    '<path d="M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 7.8 4 4 0 0 1 19 10.5C19 15.6 12 20 12 20Z"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18"/>',
  home: '<path d="m3 11 9-7 9 7v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8Z"/><path d="M9 21v-6h6v6"/>',
  compass:
    '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  wallet:
    '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M5 6V5a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v2M16 14.5h2"/>',
  book:
    '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M8 8h7M8 12h5"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const TABS = [
  { id: 'today', label: 'Today', icon: 'today' },
  { id: 'week', label: 'Week', icon: 'week' },
  { id: 'year', label: '2027', icon: 'year' },
  { id: 'maps', label: 'Maps', icon: 'map' },
  { id: 'life', label: 'Life', icon: 'heart' },
  { id: 'notes', label: 'Notes', icon: 'notes' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

const DEFAULT_HABITS = [
  { id: 'move', title: 'Move for 20 minutes' },
  { id: 'read', title: 'Read before bed' },
  { id: 'phone', title: 'Phone down by 10' },
  { id: 'plan', title: 'Plan tomorrow' },
];

const DEFAULT_HABIT_IDS = new Set(DEFAULT_HABITS.map((habit) => habit.id));

const DEFAULT_WATER_GOAL = 8;
const RITUAL_STEPS = ['habits', 'water', 'sleep', 'note', 'tomorrow'];

const DEFAULT_STREAKS = [
  { id: 'no-scroll', title: 'No scrolling in bed', goal: 7 },
  { id: 'no-sugar', title: 'No sugar on weekdays', goal: 30 },
];

const DEFAULT_AGENDA = [
  { time: '09:00', title: 'Deep work', detail: 'Focus block · strategy draft', duration: '2h' },
  { time: '13:00', title: 'Lunch with Sam', detail: 'Café Miel · bring the notebook', duration: '1h' },
  { time: '19:30', title: 'Dinner with friends', detail: 'Nori · table for four', duration: '2h' },
  { time: '21:30', title: 'Wind-down', detail: 'No screens · read before bed', duration: '30m' },
];

const DEFAULT_YEAR_GOALS = [
  { label: 'READ MORE', value: '24', unit: 'books', pace: '2 books a month' },
  { label: 'MOVE MORE', value: '150', unit: 'days', pace: '3 sessions a week' },
  { label: 'SAVE MORE', value: '$6k', unit: '', pace: '$500 a month' },
];

const DEFAULT_MONTHS = [
  { name: 'January', theme: 'Reset and root', text: 'Build the morning routine. Clear the desk. Write the one-page plan.' },
  { name: 'February', theme: 'Go deeper', text: 'Finish the side project. Read two books. Protect quiet Fridays.' },
  { name: 'March', theme: 'Move', text: 'Three long walks a week. Sign up for the spring 10k.' },
  { name: 'April', theme: 'Ship it', text: 'Launch the portfolio. Ask for honest feedback. Iterate once.' },
  { name: 'May', theme: 'Wander', text: 'Take one weekend trip. Leave the laptop at home.' },
  { name: 'June', theme: 'Halfway check', text: 'Review the year. Keep what works and drop what does not.' },
  { name: 'July', theme: 'Slow hours', text: 'Read on the balcony. Cook more. Let afternoons stay open.' },
  { name: 'August', theme: 'Adventure', text: 'Hike the coast. Bring the camera. Say yes to the detour.' },
  { name: 'September', theme: 'Learn', text: 'Start the evening course. One lesson every week.' },
  { name: 'October', theme: 'Build', text: 'Save for the trip. Finish the draft. Ask for help sooner.' },
  { name: 'November', theme: 'Gather', text: 'Host dinner. Send the thank-you notes. Make room for people.' },
  { name: 'December', theme: 'Reflect', text: 'Choose one word for 2028. Rest before the new year.' },
];

const DEFAULT_MAP_BRANCHES = [
  {
    pos: 'tl',
    icon: 'heart',
    tone: 'rose',
    title: 'Health and energy',
    pct: 68,
    goals: ['Sleep seven hours or more', 'Move four days a week', 'One long walk outside'],
  },
  {
    pos: 'tr',
    icon: 'briefcase',
    tone: 'cream',
    title: 'Work and craft',
    pct: 54,
    goals: ['Ship one useful project', 'Write every Friday', 'Learn one new tool'],
  },
  {
    pos: 'bl',
    icon: 'home',
    tone: 'sky',
    title: 'Home and money',
    pct: 41,
    goals: ['Save $500 a month', 'Cook four nights a week', 'Clear the small debts'],
  },
  {
    pos: 'br',
    icon: 'compass',
    tone: 'lav',
    title: 'People and adventure',
    pct: 32,
    goals: ['One trip each season', 'Call family every week', 'Dinner with friends monthly'],
  },
];

const DEFAULT_LISTS = [
  { id: 'list-1', title: 'Renew passport', due: 'This week', done: false },
  { id: 'list-2', title: 'Book flights to Lisbon', due: 'Next month', done: false },
  { id: 'list-3', title: 'Order new contacts', due: 'Tomorrow', done: false },
  { id: 'list-4', title: 'Plan weekend hike', due: 'Saturday', done: false },
];

const SAMPLE_TASKS = [
  { id: 'task-1', title: 'Morning pages', detail: '15 min · no phone', done: false },
  { id: 'task-2', title: 'Deep work', detail: '2h · strategy draft', done: false },
  { id: 'task-3', title: 'Walk', detail: '30 min · get outside', done: false },
  { id: 'task-4', title: 'Dinner with friends', detail: '2h · Nori, 7:30 pm', done: false },
];

const DEFAULT_BUDGET_LIMIT = 1500;
const BUDGET_CATEGORIES = ['Food', 'Home', 'Transport', 'Fun', 'Health', 'Other'];

// Sample expenses. They count in every month until you delete them, so the
// demo budget never drops to $0 when a new month starts.
const DEMO_BUDGET_ITEMS = [
  { id: 'expense-1', title: 'Groceries', amount: 84.2, category: 'Food' },
  { id: 'expense-2', title: 'Train pass', amount: 49, category: 'Transport' },
  { id: 'expense-3', title: 'Movie night', amount: 24, category: 'Fun' },
  { id: 'expense-4', title: 'New notebook', amount: 18.5, category: 'Other' },
];

function isDemoExpense(item) {
  return DEMO_BUDGET_ITEMS.some(
    (demo) =>
      demo.id === item.id &&
      demo.title === item.title &&
      demo.amount === item.amount &&
      demo.category === item.category,
  );
}

const DEFAULT_READING = [
  { id: 'book-1', title: 'The Creative Act', author: 'Rick Rubin', status: 'reading' },
  { id: 'book-2', title: 'Four Thousand Weeks', author: 'Oliver Burkeman', status: 'to-read' },
  { id: 'book-3', title: 'Atomic Habits', author: 'James Clear', status: 'finished' },
];

/* ------------------------------------------------------------------ */
/* Dates                                                               */
/* ------------------------------------------------------------------ */

const pad = (value) => String(value).padStart(2, '0');
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function dayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function monthKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

function appNow(now = new Date()) {
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    now.getHours() - 4,
    now.getMinutes(),
    now.getSeconds(),
    now.getMilliseconds(),
  );
}

function todayKey() {
  return dayKey(appNow());
}

function addDays(date, offset) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
}

function shortDate(date) {
  return `${MONTHS_SHORT[date.getMonth()]} ${date.getDate()}`;
}

function parseDayKey(key) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [year, month, day] = key.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return dayKey(date) === key ? date : null;
}

function dayOfYear(date) {
  const start = Date.UTC(date.getFullYear(), 0, 1);
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((current - start) / 86400000) + 1;
}

function daysInYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
}

function daysUntil(year, month, date, now = appNow()) {
  const target = Date.UTC(year, month, date);
  const current = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - current) / 86400000);
}

function greetingFor(hour) {
  if (hour < 12) return 'Good morning.';
  if (hour < 17) return 'Good afternoon.';
  return 'Good evening.';
}

/* ------------------------------------------------------------------ */
/* State: one record per local calendar day                            */
/* ------------------------------------------------------------------ */

function emptyDay() {
  return { tasks: [], note: '', water: 0, sleep: 0, habits: {}, streaks: {}, closed: false };
}

function defaultNotes(now) {
  return [
    {
      id: 'note-1',
      tag: 'Today',
      text: 'Dinner with friends at Nori, 7:30 pm. Bring the birthday card.',
      date: shortDate(now),
    },
    {
      id: 'note-2',
      tag: 'Idea',
      text: 'A planner that feels like a calm room: dark, quiet, one clear next step.',
      date: shortDate(addDays(now, -1)),
    },
    {
      id: 'note-3',
      tag: 'Weekend',
      text: 'Sunday reset: groceries, laundry, and a walk before the week starts.',
      date: shortDate(addDays(now, -2)),
    },
  ];
}

function defaultBudget(now = appNow()) {
  const month = monthKey(now);
  return {
    limit: DEFAULT_BUDGET_LIMIT,
    items: DEMO_BUDGET_ITEMS.map((demo) => ({ ...demo, month, demo: true })),
  };
}

function defaultReading() {
  return clone(DEFAULT_READING);
}

// First-run demo: sample progress for today plus six days of habit and
// sleep history. Days after this start empty until the user adds to them.
function seedState(now = appNow()) {
  const days = {};
  const sleepHistory = [7.1, 8.2, 7.6, 6.4, 7.8, 6.9];
  const waterHistory = [6, 5, 7, 4, 6, 5];

  for (let offset = 13; offset >= 1; offset -= 1) {
    const day = emptyDay();
    day.streaks['no-sugar'] = true;

    if (offset <= 6) {
      const index = 6 - offset;
      day.habits = { move: true, read: true, phone: true, plan: offset !== 3 };
      day.sleep = sleepHistory[index];
      day.water = waterHistory[index];
      day.streaks['no-scroll'] = true;
    }

    days[dayKey(addDays(now, -offset))] = day;
  }

  days[dayKey(now)] = {
    ...emptyDay(),
    tasks: clone(SAMPLE_TASKS),
    note: 'Today: lunch with Sam, 1 pm.',
    water: 3,
    sleep: 4.5,
  };

  return {
    habits: clone(DEFAULT_HABITS),
    days,
    lists: clone(DEFAULT_LISTS),
    notes: defaultNotes(now),
    agenda: defaultAgenda(),
    streaks: defaultStreaks(),
    yearGoals: defaultYearGoals(),
    months: defaultMonths(),
    mapBranches: defaultMapBranches(),
    waterGoal: DEFAULT_WATER_GOAL,
    effects: 'full',
    budget: defaultBudget(now),
    reading: defaultReading(),
    savedAt: null,
  };
}

function emptyState(now = appNow()) {
  const initial = seedState(now);
  return {
    ...initial,
    habits: [],
    days: {},
    lists: [],
    notes: [],
    agenda: [],
    streaks: [],
    yearGoals: [],
    months: initial.months.map((month) => ({ ...month, theme: '', text: '' })),
    mapBranches: initial.mapBranches.map((branch) => ({ ...branch, pct: 0, goals: [] })),
    budget: { limit: DEFAULT_BUDGET_LIMIT, items: [] },
    reading: [],
    savedAt: null,
  };
}

const clone = (value) => JSON.parse(JSON.stringify(value));

function normalizeHabits(raw) {
  const list = Array.isArray(raw) ? raw : [];
  const habits = [];
  const used = new Set();

  list.forEach((item) => {
    if (!item || typeof item.title !== 'string') return;
    const title = item.title.trim().slice(0, 50);
    if (!title) return;
    let id = typeof item.id === 'string' ? item.id.trim().slice(0, 40) : '';
    if (!id || used.has(id)) id = `habit-${Date.now().toString(36)}-${habits.length}`;
    used.add(id);
    habits.push({ id, title });
  });

  // A saved empty list stays empty. Only missing or bad data gets the starter habits.
  return Array.isArray(raw) ? habits : clone(DEFAULT_HABITS);
}

function uniqueId(used, base) {
  let id = base;
  let n = 1;
  while (used.has(id)) {
    n += 1;
    id = `${base}-${n}`;
  }
  return id;
}

/* ------------------------------------------------------------------ */
/* Editable content: default copies and checks                         */
/* ------------------------------------------------------------------ */

function defaultAgenda() {
  return DEFAULT_AGENDA.map((item, index) => ({ id: `event-${index + 1}`, ...item }));
}

function defaultStreaks() {
  return clone(DEFAULT_STREAKS);
}

function defaultYearGoals() {
  return DEFAULT_YEAR_GOALS.map((goal, index) => ({ id: `goal-${index + 1}`, ...goal }));
}

function defaultMonths() {
  return DEFAULT_MONTHS.map((month, index) => ({ id: `month-${index + 1}`, ...month }));
}

function defaultMapBranches() {
  return DEFAULT_MAP_BRANCHES.map((branch, index) => ({ id: `branch-${index + 1}`, ...branch }));
}

function cleanText(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function cleanId(item, used, base) {
  let id = typeof item?.id === 'string' ? item.id.trim().slice(0, 40) : '';
  if (!id || used.has(id)) id = uniqueId(used, base);
  used.add(id);
  return id;
}

function normalizeAgenda(raw, strict) {
  if (raw === undefined) return defaultAgenda();
  if (!Array.isArray(raw)) return strict ? null : defaultAgenda();
  const list = [];
  const used = new Set();
  for (let index = 0; index < raw.length && list.length < 12; index += 1) {
    const item = raw[index];
    const title = cleanText(item?.title, 60);
    if (!item || typeof item !== 'object' || Array.isArray(item) || !title) {
      if (strict) return null;
      continue;
    }
    const rawTime = cleanText(item.time, 5);
    list.push({
      id: cleanId(item, used, `event-${index + 1}`),
      time: /^([01]\d|2[0-3]):[0-5]\d$/.test(rawTime) ? rawTime : '09:00',
      title,
      detail: cleanText(item.detail, 80),
      duration: cleanText(item.duration, 12),
    });
  }
  return list;
}

function normalizeStreaks(raw, strict) {
  if (raw === undefined) return defaultStreaks();
  if (!Array.isArray(raw)) return strict ? null : defaultStreaks();
  const list = [];
  const used = new Set();
  for (let index = 0; index < raw.length && list.length < 8; index += 1) {
    const item = raw[index];
    const title = cleanText(item?.title, 50);
    if (!item || typeof item !== 'object' || Array.isArray(item) || !title) {
      if (strict) return null;
      continue;
    }
    const rawGoal = item.goal === '' || item.goal === null ? NaN : Number(item.goal);
    list.push({
      id: cleanId(item, used, `streak-${index + 1}`),
      title,
      goal: Number.isFinite(rawGoal) ? clamp(Math.round(rawGoal), 1, 365) : 7,
    });
  }
  return list;
}

function normalizeYearGoals(raw, strict) {
  if (raw === undefined) return defaultYearGoals();
  if (!Array.isArray(raw)) return strict ? null : defaultYearGoals();
  const list = [];
  const used = new Set();
  for (let index = 0; index < raw.length && list.length < 6; index += 1) {
    const item = raw[index];
    const label = cleanText(item?.label, 24);
    const value = cleanText(item?.value, 12);
    if (!item || typeof item !== 'object' || Array.isArray(item) || !label || !value) {
      if (strict) return null;
      continue;
    }
    list.push({
      id: cleanId(item, used, `goal-${index + 1}`),
      label,
      value,
      unit: cleanText(item.unit, 16),
      pace: cleanText(item.pace, 40),
    });
  }
  return list;
}

function normalizeMonths(raw, strict) {
  if (raw === undefined) return defaultMonths();
  if (!Array.isArray(raw)) return strict ? null : defaultMonths();
  const defaults = defaultMonths();
  const list = [];
  for (let index = 0; index < raw.length && list.length < 12; index += 1) {
    const item = raw[index];
    const name = cleanText(item?.name, 20);
    if (!item || typeof item !== 'object' || Array.isArray(item) || !name) {
      if (strict) return null;
      list.push(defaults[list.length]);
      continue;
    }
    list.push({
      id: `month-${index + 1}`,
      name,
      theme: cleanText(item.theme, 30),
      text: cleanText(item.text, 160),
    });
  }
  if (list.length !== 12) {
    if (strict) return null;
    while (list.length < 12) list.push(defaults[list.length]);
  }
  return list;
}

function normalizeMapBranches(raw, strict) {
  if (raw === undefined) return defaultMapBranches();
  if (!Array.isArray(raw)) return strict ? null : defaultMapBranches();
  const defaults = defaultMapBranches();
  const list = [];
  for (let index = 0; index < 4; index += 1) {
    const base = defaults[index];
    const item = raw[index];
    if (item === undefined) {
      if (strict) return null;
      list.push(base);
      continue;
    }
    const title = cleanText(item?.title, 40);
    if (!item || typeof item !== 'object' || Array.isArray(item) || !title) {
      if (strict) return null;
      list.push(base);
      continue;
    }
    const rawPct = item.pct === '' || item.pct === null ? NaN : Number(item.pct);
    list.push({
      id: base.id,
      pos: base.pos,
      icon: base.icon,
      tone: base.tone,
      title,
      pct: Number.isFinite(rawPct) ? clamp(Math.round(rawPct), 0, 100) : 0,
      goals: Array.isArray(item.goals) ? item.goals.map((goal) => cleanText(goal, 60)).filter(Boolean).slice(0, 4) : [],
    });
  }
  return list;
}

function normalizeWaterGoal(raw, strict) {
  if (raw === undefined) return DEFAULT_WATER_GOAL;
  if (raw === null || raw === '') return strict ? null : DEFAULT_WATER_GOAL;
  const value = Number(raw);
  if (!Number.isFinite(value)) return strict ? null : DEFAULT_WATER_GOAL;
  return clamp(Math.round(value), 1, 16);
}

// Backup files must have clean list items. Saved data skips bad items instead.
function normalizeLists(raw, strict) {
  const lists = [];
  const used = new Set();

  for (let index = 0; index < raw.length; index += 1) {
    const item = raw[index];
    const valid = item && typeof item === 'object' && !Array.isArray(item) && typeof item.title === 'string' && item.title.trim();
    if (!valid) {
      if (strict) return null;
      continue;
    }
    let id = typeof item.id === 'string' ? item.id.trim().slice(0, 40) : '';
    if (!id || used.has(id)) id = uniqueId(used, `list-item-${index + 1}`);
    used.add(id);
    lists.push({
      id,
      title: item.title.trim().slice(0, 80),
      due: typeof item.due === 'string' ? item.due.trim().slice(0, 30) : '',
      done: Boolean(item.done),
    });
  }

  return lists;
}

// Backup files must have clean note items. Saved data skips bad items instead.
function normalizeNotes(raw, strict) {
  const notes = [];
  const used = new Set();

  for (let index = 0; index < raw.length; index += 1) {
    const item = raw[index];
    const valid = item && typeof item === 'object' && !Array.isArray(item) && typeof item.text === 'string' && item.text.trim();
    if (!valid) {
      if (strict) return null;
      continue;
    }
    let id = typeof item.id === 'string' ? item.id.trim().slice(0, 40) : '';
    if (!id || used.has(id)) id = uniqueId(used, `note-item-${index + 1}`);
    used.add(id);
    notes.push({
      id,
      tag: typeof item.tag === 'string' && item.tag.trim() ? item.tag.trim().slice(0, 20) : 'Note',
      text: item.text.trim().slice(0, 400),
      date: typeof item.date === 'string' ? item.date.trim().slice(0, 20) : '',
    });
  }

  return notes;
}

// Budget: monthly limit and spending lines for a month (YYYY-MM).
function normalizeBudget(raw, strict) {
  if (raw === undefined) return defaultBudget();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return strict ? null : defaultBudget();

  let limit = DEFAULT_BUDGET_LIMIT;
  if (raw.limit !== undefined) {
    const value = Number(raw.limit);
    if (!Number.isFinite(value) || value <= 0) {
      if (strict) return null;
    } else {
      limit = clamp(Math.round(value), 1, 10000000);
    }
  }

  if (raw.items !== undefined && !Array.isArray(raw.items)) return strict ? null : { limit, items: [] };
  const source = Array.isArray(raw.items) ? raw.items : [];
  const items = [];
  const used = new Set();

  for (let index = 0; index < source.length; index += 1) {
    const item = source[index];
    const amount = Number(item?.amount);
    const valid =
      item &&
      typeof item === 'object' &&
      !Array.isArray(item) &&
      typeof item.title === 'string' &&
      item.title.trim() &&
      Number.isFinite(amount) &&
      amount > 0;
    if (!valid) {
      if (strict) return null;
      continue;
    }
    let id = typeof item.id === 'string' ? item.id.trim().slice(0, 40) : '';
    if (!id || used.has(id)) id = uniqueId(used, `expense-${index + 1}`);
    used.add(id);
    const expense = {
      id,
      title: item.title.trim().slice(0, 50),
      amount: clamp(Math.round(amount * 100) / 100, 0.01, 10000000),
      category: BUDGET_CATEGORIES.includes(item.category) ? item.category : 'Other',
      month: typeof item.month === 'string' && /^\d{4}-\d{2}$/.test(item.month) ? item.month : monthKey(appNow()),
    };
    // Old saved data has no demo flag: mark the sample lines once by content.
    if (item.demo === true || isDemoExpense(expense)) {
      expense.demo = true;
      expense.month = monthKey(appNow());
    }
    items.push(expense);
  }

  return { limit, items };
}

// Reading list: title, optional author, and one of three statuses.
function normalizeReading(raw, strict) {
  if (raw === undefined) return defaultReading();
  if (!Array.isArray(raw)) return strict ? null : defaultReading();
  const books = [];
  const used = new Set();

  for (let index = 0; index < raw.length; index += 1) {
    const item = raw[index];
    const valid =
      item && typeof item === 'object' && !Array.isArray(item) && typeof item.title === 'string' && item.title.trim();
    if (!valid) {
      if (strict) return null;
      continue;
    }
    let id = typeof item.id === 'string' ? item.id.trim().slice(0, 40) : '';
    if (!id || used.has(id)) id = uniqueId(used, `book-${index + 1}`);
    used.add(id);
    books.push({
      id,
      title: item.title.trim().slice(0, 80),
      author: typeof item.author === 'string' ? item.author.trim().slice(0, 50) : '',
      status: item.status === 'reading' || item.status === 'finished' ? item.status : 'to-read',
    });
  }

  return books;
}

// Checks the shape shared by saved data and backup files.
function normalizeState(raw, { strict = false } = {}) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  if (!raw.days || typeof raw.days !== 'object' || Array.isArray(raw.days)) return null;
  if (!Array.isArray(raw.lists) || !Array.isArray(raw.notes)) return null;

  const lists = normalizeLists(raw.lists, strict);
  const notes = normalizeNotes(raw.notes, strict);
  if (!lists || !notes) return null;

  const agenda = normalizeAgenda(raw.agenda, strict);
  const streaks = normalizeStreaks(raw.streaks, strict);
  const yearGoals = normalizeYearGoals(raw.yearGoals, strict);
  const months = normalizeMonths(raw.months, strict);
  const mapBranches = normalizeMapBranches(raw.mapBranches, strict);
  const waterGoal = normalizeWaterGoal(raw.waterGoal, strict);
  const budget = normalizeBudget(raw.budget, strict);
  const reading = normalizeReading(raw.reading, strict);
  if (!agenda || !streaks || !yearGoals || !months || !mapBranches || waterGoal === null || !budget || !reading) return null;

  return {
    habits: normalizeHabits(raw.habits),
    days: raw.days,
    lists,
    notes,
    agenda,
    streaks,
    yearGoals,
    months,
    mapBranches,
    waterGoal,
    effects: raw.effects === 'calm' ? 'calm' : 'full',
    budget,
    reading,
    savedAt: typeof raw.savedAt === 'string' ? raw.savedAt : null,
  };
}

function loadState() {
  try {
    const saved = normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    if (saved) {
      if (!saved.savedAt) {
        saved.savedAt = new Date().toISOString();
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        } catch {
          // Keep the loaded data even when storage is read-only.
        }
      }
      return saved;
    }
  } catch {
    // Use the starting demo when saved data is missing or unreadable.
  }
  return seedState();
}

let state = loadState();
const ui = {
  view: 'today',
  addingTask: false,
  addingHabit: false,
  editingHabit: null,
  settingsEdit: null,
  noteDraft: '',
  selectedDay: todayKey(),
  deletedTask: null,
  ritualActive: false,
  ritualStep: 0,
  ritualFinished: false,
};
let renderedDay = '';
let storageOk = true;
let taskUndoTimer = null;

function waterGoalValue() {
  return clamp(Math.round(Number(state.waterGoal) || DEFAULT_WATER_GOAL), 1, 16);
}

function saveState() {
  const stamp = new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, savedAt: stamp }));
    state.savedAt = stamp;
    storageOk = true;
  } catch {
    // The planner still works for this session when storage is blocked.
    storageOk = false;
  }
}

function clearTaskUndo() {
  if (taskUndoTimer !== null) window.clearTimeout(taskUndoTimer);
  taskUndoTimer = null;
  ui.deletedTask = null;
}

function saveStatusText() {
  if (!storageOk) return 'Could not save in this browser. Export a backup.';
  if (!state.savedAt) return 'Not saved yet. Changes save automatically.';
  const saved = new Date(state.savedAt);
  if (Number.isNaN(saved.getTime())) return 'Not saved yet. Changes save automatically.';
  const time = saved.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' });
  const when = dayKey(appNow(saved)) === todayKey() ? 'today' : shortDate(saved);
  return `Last saved ${when} at ${time}`;
}

function updateSaveStatus() {
  const el = app.querySelector('[data-save-status]');
  if (!el) return;
  el.textContent = saveStatusText();
  el.classList.toggle('is-warn', !storageOk);
}

// Reads a day with safe defaults. Returns a fresh object, so callers can
// edit it without touching the saved state until they store it back.
function readDay(key) {
  const raw = state.days?.[key];
  if (!raw || typeof raw !== 'object') return emptyDay();

  const day = emptyDay();

  if (Array.isArray(raw.tasks)) {
    day.tasks = raw.tasks
      .filter((task) => task && typeof task.title === 'string')
      .map((task, index) => ({
        id: String(task.id || `task-${key}-${index}`),
        title: task.title.slice(0, 80),
        detail: typeof task.detail === 'string' ? task.detail.slice(0, 80) : '',
        done: Boolean(task.done),
      }));
  }

  if (typeof raw.note === 'string') day.note = raw.note.slice(0, 120);
  if (Number.isFinite(raw.water)) day.water = clamp(Math.round(raw.water), 0, 16);
  if (Number.isFinite(raw.sleep)) day.sleep = clamp(Math.round(raw.sleep * 2) / 2, 0, 12);
  day.closed = Boolean(raw.closed);

  for (const habit of state.habits) day.habits[habit.id] = Boolean(raw.habits?.[habit.id]);
  for (const streak of state.streaks) day.streaks[streak.id] = Boolean(raw.streaks?.[streak.id]);

  return day;
}

function getSelectedDay() {
  const today = todayKey();
  const key = parseDayKey(ui.selectedDay) && ui.selectedDay <= today ? ui.selectedDay : today;
  return { key, date: parseDayKey(key), isToday: key === today, today };
}

function editSelectedDay() {
  const { key } = getSelectedDay();
  const day = readDay(key);
  state.days[key] = day;
  return day;
}

function shiftSelectedDay(amount) {
  const selected = getSelectedDay();
  const key = dayKey(addDays(selected.date, amount));
  ui.selectedDay = key > selected.today ? selected.today : key;
  ui.addingTask = false;
  ui.addingHabit = false;
  ui.editingHabit = null;
  ui.settingsEdit = null;
  render({ focus: 'auto' });
}

function setSelectedDay(value) {
  const today = todayKey();
  const parsed = parseDayKey(value);
  if (parsed) ui.selectedDay = value > today ? today : value;
  ui.addingTask = false;
  ui.addingHabit = false;
  ui.editingHabit = null;
  ui.settingsEdit = null;
  render({ focus: parsed ? '[data-input="date-select"]' : null });
}

function recentDays(count = 7, now = appNow()) {
  return Array.from({ length: count }, (_, index) => {
    const date = addDays(now, index - (count - 1));
    const key = dayKey(date);
    return { date, key, day: readDay(key) };
  });
}

function hasStreak(key, id) {
  return Boolean(state.days[key]?.streaks?.[id]);
}

function currentStreak(id, now = appNow()) {
  const loggedToday = hasStreak(dayKey(now), id);
  let offset = loggedToday ? 0 : 1;
  let count = 0;

  while (hasStreak(dayKey(addDays(now, -offset)), id)) {
    count += 1;
    offset += 1;
  }

  return count;
}

function currentHabitStreak(id, now = appNow()) {
  const loggedToday = Boolean(state.days?.[dayKey(now)]?.habits?.[id]);
  let offset = loggedToday ? 0 : 1;
  let count = 0;

  while (state.days?.[dayKey(addDays(now, -offset))]?.habits?.[id]) {
    count += 1;
    offset += 1;
  }

  return count;
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const app = document.getElementById('app');
const nightSky = mountNightSky(
  document.getElementById('sky-canvas'),
  document.getElementById('sky-moon-label'),
  document.getElementById('pollen-layer'),
);
let cardRevealObserver = null;
let lastRitualProgress = null;

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

function motionIsReduced() {
  return state.effects === 'calm' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function captureCounterValues() {
  const values = new Map();
  app.querySelectorAll('[data-counter-key]').forEach((element) => {
    const value = Number(element.dataset.counterValue);
    if (Number.isFinite(value)) values.set(element.dataset.counterKey, value);
  });
  return values;
}

function animateChangedCounters(previous) {
  if (motionIsReduced()) return;

  app.querySelectorAll('[data-counter-key]').forEach((element) => {
    const from = previous.get(element.dataset.counterKey);
    const to = Number(element.dataset.counterValue);
    if (!Number.isFinite(from) || !Number.isFinite(to) || from === to) return;

    const decimals = Number(element.dataset.counterDecimals) || 0;
    const suffix = element.dataset.counterSuffix || '';
    const start = performance.now();
    const update = (now) => {
      if (!element.isConnected) return;
      const progress = Math.min(1, (now - start) / 420);
      const eased = 1 - (1 - progress) ** 3;
      const value = from + (to - from) * eased;
      element.textContent = `${value.toFixed(decimals)}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(update);
      else element.textContent = `${to.toFixed(decimals)}${suffix}`;
    };
    window.requestAnimationFrame(update);
  });
}

function revealCards(entering) {
  if (cardRevealObserver) {
    cardRevealObserver.disconnect();
    cardRevealObserver = null;
  }
  if (!entering) return;

  const cards = [...app.querySelectorAll('.view .card')];
  if (motionIsReduced()) {
    cards.forEach((card) => card.classList.add('is-revealed'));
    return;
  }
  if (!('IntersectionObserver' in window)) {
    cards.forEach((card) => card.classList.add('is-revealed'));
    return;
  }

  cardRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      entry.target.classList.remove('will-reveal');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -5% 0px', threshold: 0.04 });

  cards.forEach((card) => {
    card.classList.add('will-reveal');
    cardRevealObserver.observe(card);
  });
}

function animateRitualProgress() {
  if (!ui.ritualActive || ui.ritualFinished) {
    lastRitualProgress = null;
    return;
  }

  const progress = clamp(ui.ritualStep / RITUAL_STEPS.length, 0, 1);
  const circle = app.querySelector('.ritual-moon-fill');
  const previous = lastRitualProgress;
  lastRitualProgress = progress;
  if (!circle || previous === null || previous === progress || motionIsReduced()) return;

  const circumference = 2 * Math.PI * 25;
  circle.animate(
    [
      { strokeDashoffset: circumference * (1 - previous) },
      { strokeDashoffset: circumference * (1 - progress) },
    ],
    { duration: 520, easing: 'cubic-bezier(0.22, 0.8, 0.28, 1)' },
  );
}

function formatHours(hours) {
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1);
}

function iconChip(name, tone = '') {
  return `<span class="icon-chip${tone ? ` icon-chip--${tone}` : ''}">${icon(name)}</span>`;
}

function cardHead(iconName, title, id, meta, tone = '') {
  return `<div class="card-head">
    <div class="card-title">
      ${iconChip(iconName, tone)}
      <h2 id="${id}">${title}</h2>
    </div>
    ${meta}
  </div>`;
}

function pageIntro(eyebrow, title, text, aside = '') {
  return `<header class="page-intro">
    <div class="page-intro-copy">
      <span class="eyebrow">${icon('spark')} ${eyebrow}</span>
      <h1>${title}</h1>
      <p>${text}</p>
    </div>
    ${aside}
  </header>`;
}

function statCard(iconName, label, value, unit, note, tone = 'lav') {
  return `<article class="card stat-card">
    <div class="stat-top">
      <span class="stat-label">${label}</span>
      ${iconChip(iconName, tone)}
    </div>
    <div class="stat-value"><strong>${value}</strong>${unit ? `<span>${unit}</span>` : ''}</div>
    <p class="stat-note">${note}</p>
  </article>`;
}

/* ------------------------------------------------------------------ */
/* Shell                                                               */
/* ------------------------------------------------------------------ */

function renderTopbar() {
  return `<header class="topbar">
    <div class="brand-wrap">
      <button class="brand" type="button" data-action="set-view" data-view="today" aria-label="Nightgarden, open Today">
        <span class="brand-mark" aria-hidden="true">${icon('spark')}</span>
        <span class="brand-name">NIGHT<span>GARDEN</span></span>
      </button>
      <span class="brand-tagline">No account. No cloud. Your data stays here.</span>
    </div>
    <nav class="tabs" role="tablist" aria-label="Planner sections">
      ${TABS.map((tab) => {
        const active = ui.view === tab.id;
        return `<button class="tab${active ? ' is-active' : ''}" type="button" role="tab" id="tab-${tab.id}" aria-selected="${active}" aria-controls="main" data-action="set-view" data-view="${tab.id}">
          ${icon(tab.icon)}<span>${tab.label}</span>
        </button>`;
      }).join('')}
    </nav>
  </header>`;
}

function renderFooter() {
  return `<footer class="footer">
    <div class="footer-left">
      <span class="footer-brand">${icon('spark')} Nightgarden</span>
      <span class="save-status${storageOk ? '' : ' is-warn'}" data-save-status aria-live="polite">${saveStatusText()}</span>
    </div>
    <div class="footer-actions">
      <button class="footer-btn" type="button" data-action="export-backup">${icon('download')} Export backup</button>
      <button class="footer-btn" type="button" data-action="import-backup">${icon('upload')} Import backup</button>
      <button class="footer-btn footer-btn--install" type="button" data-action="install-app" hidden>${icon('install')} Install app</button>
      <input type="file" accept="application/json,.json" data-input="import-file" hidden>
      <button class="text-btn" type="button" data-action="start-empty">Start empty</button>
      <button class="text-btn" type="button" data-action="reset-demo">Reset demo</button>
    </div>
  </footer>`;
}

/* ------------------------------------------------------------------ */
/* Installable app                                                     */
/* ------------------------------------------------------------------ */

let installPrompt = null;

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function updateInstallButton() {
  const button = app.querySelector('[data-action="install-app"]');
  if (!button) return;
  button.hidden = !installPrompt || isStandalone();
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  updateInstallButton();
});

window.addEventListener('appinstalled', () => {
  installPrompt = null;
  updateInstallButton();
});

function renderView() {
  switch (ui.view) {
    case 'week':
      return renderWeek();
    case 'year':
      return renderYear();
    case 'maps':
      return renderMaps();
    case 'life':
      return renderLife();
    case 'notes':
      return renderNotes();
    case 'settings':
      return renderSettings();
    default:
      return renderToday();
  }
}

let lastRenderKey = '';

function render({ focus = 'auto', enter = false } = {}) {
  const previousCounters = captureCounterValues();
  let selector = null;

  if (focus === 'auto') {
    const active = document.activeElement;
    const action = active?.dataset?.action;
    if (action && app.contains(active)) {
      selector = `[data-action="${action}"]${active.dataset.id ? `[data-id="${CSS.escape(active.dataset.id)}"]` : ''}`;
    }
  } else if (typeof focus === 'string') {
    selector = focus;
  }

  const viewKey = `${ui.view}|${ui.selectedDay}`;
  const entering = enter || viewKey !== lastRenderKey;
  lastRenderKey = viewKey;

  app.innerHTML = `
    <div class="app-shell">
      ${renderTopbar()}
      <main class="shell${entering ? ' shell--enter' : ''}" id="main" role="tabpanel" aria-labelledby="tab-${ui.view}">
        ${renderView()}
      </main>
      ${renderFooter()}
    </div>
    ${renderRitualFlow()}
  `;

  nightSky.update(getSelectedDay().date, state.effects);
  document.documentElement.classList.toggle('effects-calm', state.effects === 'calm');
  document.body.classList.toggle('ritual-open', ui.ritualActive);
  renderedDay = todayKey();
  updateInstallButton();

  if (entering) {
    app.querySelectorAll('.view .card').forEach((card, index) => {
      card.style.setProperty('--enter-delay', `${Math.min(index * 45, 360)}ms`);
    });
  }
  revealCards(entering);
  animateChangedCounters(previousCounters);
  animateRitualProgress();

  if (selector) {
    const el = app.querySelector(selector);
    if (el && !el.disabled) el.focus({ preventScroll: true });
  }
}

function saveAndRender(options) {
  saveState();
  render(options);
}

function pulseSelector(selector, className = 'is-pulsing') {
  const element = app.querySelector(selector);
  if (!element) return;
  element.classList.add(className);
  if (className === 'is-growing') {
    window.setTimeout(() => element.classList.remove(className), 1100);
  }
}

function pulseHabitRow(id) {
  const check = app.querySelector(`[data-action="toggle-habit"][data-id="${CSS.escape(id)}"]`);
  check?.closest('.habit-row')?.classList.add('is-pulsing');
}

function exportBackup() {
  const payload = {
    app: 'another-planner',
    version: 2,
    exportedAt: new Date().toISOString(),
    data: state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `nightgarden-backup-${todayKey()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function importBackup(file) {
  let parsed;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    return 'invalid';
  }
  if (parsed?.app !== 'another-planner' || parsed?.version !== 2) return 'invalid';
  const imported = normalizeState(parsed?.data, { strict: true });
  if (!imported) return 'invalid';
  if (!window.confirm('Replace all planner data with this backup?')) return 'cancelled';

  const previousState = state;
  const previousUi = { ...ui };

  // Show the backup first. Save nothing until the new data renders cleanly.
  try {
    state = imported;
    ui.selectedDay = todayKey();
    ui.addingTask = false;
    ui.addingHabit = false;
    ui.editingHabit = null;
    ui.settingsEdit = null;
    ui.noteDraft = '';
    render({ focus: null, enter: true });
  } catch {
    state = previousState;
    Object.assign(ui, previousUi);
    try {
      render({ focus: null });
    } catch {
      // Keep the current data in memory even when the screen cannot redraw.
    }
    return 'failed';
  }

  saveState();
  updateSaveStatus();
  return 'imported';
}

/* ------------------------------------------------------------------ */
/* Today                                                               */
/* ------------------------------------------------------------------ */

function renderToday() {
  const now = new Date();
  const selected = getSelectedDay();
  const day = readDay(selected.key);
  const week = recentDays(7, selected.date);

  return `<div class="view">
    <div class="hero-row">
      ${renderHero(now, selected, day)}
      ${renderAgenda(selected)}
    </div>
    ${renderMorningLetter(day, selected)}
    ${renderGarden(day, selected)}
    ${renderRitual(day, selected)}
    <div class="dashboard">
      <div class="col-left">
        ${renderPlan(day, selected)}
        ${renderLists()}
      </div>
      <div class="col-right">
        <div class="vitals-grid">${renderWater(day)}${renderSleep(day, week, selected)}</div>
        ${renderHabits(day, week, selected)}
        ${renderStreaks(day, selected)}
      </div>
    </div>
  </div>`;
}

function renderHero(now, selected, day) {
  const date = selected.date;
  const year = date.getFullYear();
  const dayNumber = dayOfYear(date);
  const yearLength = daysInYear(year);
  const progress = dayNumber / yearLength;
  const radius = 33;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  const month = MONTHS_SHORT[date.getMonth()].toUpperCase();
  const dateNumber = String(date.getDate());
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
  const tasks = day.tasks;
  const open = tasks.filter((task) => !task.done).length;

  let sub;
  if (selected.isToday) {
    sub =
      tasks.length === 0
        ? 'Nothing on your list yet. Add one small thing to begin.'
        : open === 0
          ? 'Everything is checked off. Enjoy the rest of your day.'
          : `${open} thing${open === 1 ? '' : 's'} left on your list. Start small, finish strong.`;
  } else {
    sub =
      tasks.length === 0
        ? 'No tasks were saved for this day.'
        : open === 0
          ? 'Everything on this day is checked off.'
          : `${open} of ${tasks.length} task${tasks.length === 1 ? '' : 's'} still open on this day.`;
  }

  return `<section class="card hero-card" aria-labelledby="greeting">
    <div class="hero-top">
      <div class="date-lockup" aria-label="${month} ${dateNumber}, ${year}">
        <span class="date-month">${month}</span>
        <span class="date-day">${dateNumber}</span>
      </div>
      <div class="year-ring" role="img" aria-label="Day ${dayNumber} of ${yearLength}">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#f0ebc5"></stop>
              <stop offset="1" stop-color="#9c97ff"></stop>
            </linearGradient>
          </defs>
          <circle class="ring-track" cx="40" cy="40" r="${radius}"></circle>
          <circle class="ring-value" cx="40" cy="40" r="${radius}" stroke="url(#ringGrad)" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle>
        </svg>
        <div class="ring-copy"><strong data-counter-key="day-of-year" data-counter-value="${dayNumber}">${dayNumber}</strong><span>OF ${yearLength}</span></div>
      </div>
    </div>
    <div class="hero-copy">
      <div class="hero-meta-row">
        <p class="hero-kicker">${weekday} · ${month} ${dateNumber}, ${year}</p>
        <div class="day-nav" role="group" aria-label="Day navigation">
          <button class="day-step" type="button" data-action="prev-day" aria-label="Open the previous day" title="Previous day">${icon('chevronLeft')}</button>
          <label class="day-field">
            <span class="sr-only">Open a day</span>
            <input type="date" data-input="date-select" value="${selected.key}" max="${selected.today}">
          </label>
          <button class="day-step" type="button" data-action="next-day" aria-label="Open the next day" title="Next day" ${selected.isToday ? 'disabled' : ''}>${icon('chevronRight')}</button>
          <button class="day-today" type="button" data-action="go-today" ${selected.isToday ? 'disabled' : ''}>Today</button>
        </div>
      </div>
      <h1 id="greeting">${selected.isToday ? greetingFor(now.getHours()) : 'A look back.'}</h1>
      <p class="hero-sub">${sub}</p>
      <div class="hero-privacy"><span class="privacy-line">${icon('lock')} No account. No cloud. Your data stays here.</span></div>
    </div>
    <div class="hero-foot">
      <div class="hero-progress" aria-hidden="true"><span style="width:${(progress * 100).toFixed(1)}%"></span></div>
      <div class="hero-foot-row"><span>Day ${dayNumber} of ${yearLength}</span><span>${yearLength - dayNumber} days left in ${year}</span></div>
    </div>
  </section>`;
}

function tomorrowKey() {
  return dayKey(addDays(appNow(), 1));
}

function tomorrowFirstTask() {
  const task = readDay(tomorrowKey()).tasks[0];
  return task && task.title ? task : null;
}

// The night ritual: tick habits, log water and sleep, write one line and
// set tomorrow's first task. Shown for today (editable) and past days (read only).
function renderMorningLetter(day, selected) {
  if (!selected.isToday) return '';
  const yesterday = readDay(dayKey(addDays(selected.date, -1)));
  const line = yesterday.note.trim();
  const firstTask = day.tasks[0];
  if (!line && !firstTask) return '';

  return `<section class="morning-letter card" aria-labelledby="morning-letter-title">
    <div class="morning-letter-mark" aria-hidden="true">${icon('spark')}</div>
    <div class="morning-letter-copy">
      <p class="card-eyebrow">A NOTE FROM LAST NIGHT</p>
      <h2 id="morning-letter-title">Good morning.</h2>
      ${line ? `<p class="morning-letter-line">“${esc(line)}”</p>` : ''}
      ${firstTask ? `<p class="morning-letter-task"><span>First, gently:</span> ${esc(firstTask.title)}</p>` : ''}
    </div>
  </section>`;
}

function renderRitual(day, selected) {
  const habits = state.habits;
  const doneToday = habits.filter((habit) => day.habits[habit.id]).length;
  const habitsDone = habits.length > 0 && doneToday === habits.length;
  const goal = waterGoalValue();
  const steps = [habitsDone, day.water >= goal, day.sleep > 0, day.note.trim().length > 0];
  if (selected.isToday) steps.push(Boolean(tomorrowFirstTask()));
  const doneCount = steps.filter(Boolean).length;
  const total = steps.length;
  const status = day.closed ? 'Day closed. Sleep well.' : `${doneCount} of ${total} steps complete`;

  return `<section class="card ritual-card${day.closed ? ' is-complete' : ''}" aria-labelledby="ritual-title">
    ${cardHead('moon', selected.isToday ? 'CLOSE THE DAY' : 'NIGHT RITUAL', 'ritual-title', `<span class="card-meta">${status}</span>`, 'lav')}
    <p class="ritual-lede">Set the day down gently. One small step at a time.</p>
    ${selected.isToday
      ? `<button class="ritual-launch" type="button" data-action="start-ritual" data-ritual-autofocus>
          <span class="ritual-launch-moon" aria-hidden="true">${icon('moon')}</span>
          <span><strong>${day.closed ? 'Revisit your ritual' : 'Close the day'}</strong><small>Five quiet steps, at your pace</small></span>
          <span class="ritual-launch-arrow" aria-hidden="true">${icon('chevronRight')}</span>
        </button>`
      : '<p class="ritual-foot">A look back at this night.</p>'}
  </section>`;
}

function renderRitualFlow() {
  if (!ui.ritualActive) return '';
  const selected = getSelectedDay();
  if (!selected.isToday) return '';
  const day = readDay(selected.key);
  const goal = waterGoalValue();

  if (ui.ritualFinished) {
    const flowers = state.habits
      .map((habit, index) => `<svg class="ritual-finale-flower" style="--flower-delay:${index * 130}ms;--petal:${GARDEN_PETALS[index % GARDEN_PETALS.length]}" viewBox="0 0 64 84" aria-hidden="true">${gardenPlant(true)}</svg>`)
      .join('');
    const circumference = 2 * Math.PI * 25;
    return `<div class="ritual-overlay">
      <section class="ritual-dialog ritual-finale" role="dialog" aria-modal="true" aria-labelledby="ritual-finale-title">
        <div class="ritual-finale-progress" aria-label="All five ritual steps complete">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <circle class="ritual-moon-track" cx="32" cy="32" r="25"></circle>
            <circle class="ritual-moon-fill" cx="32" cy="32" r="25" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="0"></circle>
          </svg>
        </div>
        <div class="ritual-finale-garden" aria-hidden="true">${flowers}</div>
        <div class="ritual-firefly-crescent" aria-hidden="true">${Array.from({ length: 11 }, (_, i) => `<span style="left:${12 + i * 7.5}%;top:${Math.round(18 + Math.pow((i - 5) / 5, 2) * 46)}px;animation-delay:${i * 70}ms"></span>`).join('')}</div>
        <p class="card-eyebrow">THE DAY IS YOURS NOW</p>
        <h1 id="ritual-finale-title">Sleep well.</h1>
        <p>You showed up for yourself. Let the night hold the rest.</p>
        <button class="ritual-next" type="button" data-action="exit-ritual" data-ritual-autofocus>Done for tonight</button>
      </section>
    </div>`;
  }

  const stepIndex = clamp(ui.ritualStep, 0, RITUAL_STEPS.length - 1);
  const step = RITUAL_STEPS[stepIndex];
  const progress = stepIndex / RITUAL_STEPS.length;
  const circumference = 2 * Math.PI * 25;
  const tomorrow = tomorrowFirstTask();
  const doneToday = state.habits.filter((habit) => day.habits[habit.id]).length;
  const body = {
    habits: `<p class="ritual-screen-hint">Notice what you did, however small.</p>
      ${state.habits.length
        ? `<div class="ritual-habits">${state.habits.map((habit) => {
            const done = Boolean(day.habits[habit.id]);
            return `<button class="ritual-habit${done ? ' is-done' : ''}" type="button" data-action="toggle-habit" data-id="${esc(habit.id)}" aria-pressed="${done}" data-ritual-autofocus>
              <span class="ritual-tick" aria-hidden="true">${done ? icon('check') : ''}</span><span>${esc(habit.title)}</span>
            </button>`;
          }).join('')}</div>`
        : '<p class="ritual-screen-hint">Your garden is waiting. Add a habit in Settings whenever you are ready.</p>'}
      <p class="ritual-screen-state">${doneToday} of ${state.habits.length} habits tended</p>`,
    water: `<p class="ritual-screen-hint">A glass of water is a soft landing.</p>
      <div class="ritual-control" role="group" aria-label="Log water">
        <button class="ritual-step-btn" type="button" data-action="water-minus" aria-label="Remove one glass of water"${day.water <= 0 ? ' disabled' : ''}>${icon('minus')}</button>
        <span class="ritual-value">${day.water}<small>/${goal} glasses</small></span>
        <button class="ritual-step-btn ritual-step-btn--accent" type="button" data-action="water-plus" aria-label="Add one glass of water"${day.water >= goal ? ' disabled' : ''}>${icon('plus')}</button>
      </div>`,
    sleep: `<p class="ritual-screen-hint">Record how long you slept last night.</p>
      <div class="ritual-control" role="group" aria-label="Log sleep">
        <button class="ritual-step-btn" type="button" data-action="sleep-minus" aria-label="Reduce sleep by 30 minutes"${day.sleep <= 0 ? ' disabled' : ''}>${icon('minus')}</button>
        <span class="ritual-value">${day.sleep > 0 ? `${formatHours(day.sleep)}<small>hours</small>` : '<small>Not logged</small>'}</span>
        <button class="ritual-step-btn ritual-step-btn--accent" type="button" data-action="sleep-plus" aria-label="Add 30 minutes of sleep"${day.sleep >= 12 ? ' disabled' : ''}>${icon('plus')}</button>
      </div>`,
    note: `<label class="ritual-screen-label" for="ritual-line-input">What do you want to remember?</label>
      <div class="ritual-line"><input id="ritual-line-input" data-input="ritual-line" data-ritual-autofocus type="text" maxlength="120" value="${esc(day.note)}" placeholder="One line about today..."></div>`,
    tomorrow: `<label class="ritual-screen-label" for="ritual-tomorrow-input">What is one kind first step for tomorrow?</label>
      <form class="ritual-tomorrow" data-form="ritual-tomorrow" autocomplete="off">
        <input id="ritual-tomorrow-input" name="title" data-input="tomorrow-first" data-ritual-autofocus type="text" maxlength="60" value="${esc(tomorrow?.title ?? '')}" placeholder="First task for tomorrow...">
        <button class="mini-add-btn" type="submit">Save</button>
      </form>`,
  }[step];
  const titles = {
    habits: 'Tend your garden',
    water: 'A little water',
    sleep: 'Make room for rest',
    note: 'Keep one line',
    tomorrow: 'Leave a light for morning',
  };

  return `<div class="ritual-overlay">
    <section class="ritual-dialog" role="dialog" aria-modal="true" aria-labelledby="ritual-flow-title">
      <header class="ritual-dialog-head">
        <div class="ritual-progress">
          <svg viewBox="0 0 64 64" role="img" aria-label="Ritual progress: ${stepIndex} of ${RITUAL_STEPS.length} steps">
            <circle class="ritual-moon-track" cx="32" cy="32" r="25"></circle>
            <circle class="ritual-moon-fill" cx="32" cy="32" r="25" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${(circumference * (1 - progress)).toFixed(2)}"></circle>
            <path d="M39 10a22 22 0 1 0 15 35A24 24 0 0 1 39 10Z" fill="currentColor"></path>
          </svg>
          <span>STEP ${stepIndex + 1} OF ${RITUAL_STEPS.length}</span>
        </div>
        <button class="ritual-exit" type="button" data-action="exit-ritual" aria-label="Exit night ritual">${icon('x')}<span>Exit</span></button>
      </header>
      <div class="ritual-dialog-body" data-ritual-step="${step}">
        <p class="card-eyebrow">CLOSE THE DAY</p>
        <h1 id="ritual-flow-title">${titles[step]}</h1>
        ${body}
      </div>
      <footer class="ritual-dialog-foot">
        <button class="ritual-back" type="button" data-action="ritual-back"${stepIndex === 0 ? ' disabled' : ''}>${icon('chevronLeft')} Back</button>
        <button class="ritual-skip" type="button" data-action="ritual-skip">Skip</button>
        <button class="ritual-next" type="button" data-action="ritual-next" data-ritual-autofocus>${stepIndex === RITUAL_STEPS.length - 1 ? 'Close the day' : 'Continue'}${stepIndex === RITUAL_STEPS.length - 1 ? '' : icon('chevronRight')}</button>
      </footer>
    </section>
  </div>`;
}

function renderAgenda(selected) {
  const events = [...state.agenda].sort((a, b) => a.time.localeCompare(b.time));
  const now = new Date();
  const currentTime = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const nextEventIndex = selected.isToday ? events.findIndex((item) => item.time >= currentTime) : -1;
  const count = `${events.length} event${events.length === 1 ? '' : 's'}`;

  return `<section class="card agenda-card" aria-labelledby="agenda-title">
    ${cardHead('clock', selected.isToday ? 'UP NEXT' : 'DAILY RHYTHM', 'agenda-title', `<span class="card-meta">${count}</span>`)}
    ${
      events.length
        ? `<ul class="agenda-list">
      ${events
        .map(
          (item, i) => `<li class="agenda-row${i === nextEventIndex ? ' is-next' : ''}">
          <span class="agenda-time">${esc(item.time)}</span>
          <span class="agenda-rail" aria-hidden="true"><span class="agenda-dot"></span></span>
          <span class="agenda-copy"><strong>${esc(item.title)}</strong>${item.detail ? `<small>${esc(item.detail)}</small>` : ''}</span>
          ${i === nextEventIndex ? '<span class="agenda-tag">Next</span>' : item.duration ? `<span class="agenda-dur">${esc(item.duration)}</span>` : ''}
        </li>`,
        )
        .join('')}
    </ul>`
        : '<p class="empty-line">No events yet. Add your own in Settings.</p>'
    }
  </section>`;
}

function renderPlan(day, selected) {
  const tasks = day.tasks;
  const done = tasks.filter((task) => task.done).length;
  const planTitle = selected.isToday ? "TODAY'S PLAN" : `PLAN FOR ${shortDate(selected.date).toUpperCase()}`;

  return `<section class="card plan-card" aria-labelledby="plan-title">
    ${cardHead('today', planTitle, 'plan-title', `<span class="card-meta" aria-live="polite">${done} of ${tasks.length}</span>`)}
    <div class="task-list">
      ${
        tasks.length
          ? tasks
              .map(
                (task) => `<div class="task-row${task.done ? ' is-done' : ''}">
                  <span class="task-bullet" aria-hidden="true"></span>
                  <button class="task-toggle" type="button" data-action="toggle-task" data-id="${esc(task.id)}" aria-pressed="${task.done}">
                    <span class="task-copy">
                      <span class="task-title">${esc(task.title)}</span>
                      ${task.detail ? `<span class="task-detail">${esc(task.detail)}</span>` : ''}
                    </span>
                    <span class="check-circle" aria-hidden="true">${task.done ? icon('check') : ''}</span>
                  </button>
                  <button class="task-delete" type="button" data-action="delete-task" data-id="${esc(task.id)}" aria-label="Delete task: ${esc(task.title)}" title="Delete task">${icon('trash')}</button>
                </div>`,
              )
              .join('')
          : '<p class="empty-line">Nothing planned yet. Add the first thing.</p>'
      }
    </div>
    ${
      ui.addingTask
        ? `<form class="task-add" data-form="task" autocomplete="off">
            <span class="task-bullet" aria-hidden="true"></span>
            <input class="task-add-input" data-autofocus name="title" type="text" maxlength="60" placeholder="What needs doing?" aria-label="New task title">
            <button class="mini-add-btn" type="submit">Add</button>
            <button class="icon-btn" type="button" data-action="cancel-add-task" aria-label="Cancel adding a task">${icon('x')}</button>
          </form>`
        : `<button class="task-add-trigger" type="button" data-action="start-add-task">${icon('plus')}<span>Add a task</span></button>`
    }
    ${
      ui.deletedTask?.key === selected.key
        ? `<div class="task-undo" role="status">Task deleted.<button type="button" data-action="undo-delete-task">Undo</button></div>`
        : ''
    }
    <label class="daily-note">
      <span class="daily-note-icon" aria-hidden="true">${icon('pen')}</span>
      <span class="sr-only">${selected.isToday ? 'Note for today' : `Note for ${shortDate(selected.date)}`}</span>
      <input type="text" maxlength="120" data-input="daily-note" value="${esc(day.note)}" placeholder="${selected.isToday ? 'Add a note for today...' : 'Add a note for this day...'}">
    </label>
  </section>`;
}

function renderLists() {
  const open = state.lists.filter((item) => !item.done).length;
  const nextIndex = state.lists.findIndex((item) => !item.done);

  return `<section class="card list-card" aria-labelledby="lists-title">
    ${cardHead('lists', 'LIFE ADMIN', 'lists-title', `<span class="card-meta" aria-live="polite">${open} open</span>`)}
    <div class="list-rows">
      ${state.lists
        .map(
          (item, i) => `<div class="list-row${i === nextIndex ? ' is-next' : ''}${item.done ? ' is-done' : ''}">
            <button class="list-check" type="button" data-action="toggle-list" data-id="${esc(item.id)}" aria-pressed="${Boolean(item.done)}" aria-label="${item.done ? 'Reopen' : 'Complete'}: ${esc(item.title)}">${item.done ? icon('check') : ''}</button>
            <span class="list-title">${esc(item.title)}</span>
            <span class="list-tag">${esc(item.due)}</span>
          </div>`,
        )
        .join('')}
    </div>
  </section>`;
}

function renderWater(day) {
  const water = day.water;
  const goal = waterGoalValue();
  const meta = water >= goal ? 'Goal hit' : `${goal - water} to go`;
  const fill = Math.min(100, (water / goal) * 100);
  const elapsed = performance.now() / 1000;

  return `<section class="card vital-card water-card" aria-labelledby="water-title">
    ${cardHead('droplet', 'WATER', 'water-title', `<span class="card-meta" aria-live="polite">${meta}</span>`, 'lav')}
    <div class="water-body">
      <div class="glass${water === 0 ? ' is-empty' : ''}" role="img" aria-label="${water} of ${goal} glasses of water">
        <span class="glass-straw" aria-hidden="true"></span>
        <span class="glass-fill" style="height:${fill.toFixed(1)}%;--shine-delay:${-(elapsed % 3.2).toFixed(2)}s" aria-hidden="true">
          ${water > 0 ? Array.from({ length: 3 }, (_, index) => `<span class="water-bubble" style="left:${24 + index * 24}%;animation-delay:${-((elapsed + index * 0.63) % 2.8).toFixed(2)}s"></span>`).join('') : ''}
        </span>
      </div>
      <div class="water-info">
        <div class="metric"><span class="metric-num" data-counter-key="water" data-counter-value="${water}">${water}</span><span class="metric-den">/${goal}</span></div>
        <div class="water-drops" aria-hidden="true">
          ${Array.from({ length: goal }, (_, i) => `<span class="water-drop${i < water ? ' is-on' : ''}"></span>`).join('')}
        </div>
        <div class="water-controls">
          <button class="round-btn" type="button" data-action="water-minus" aria-label="Remove one glass of water"${water <= 0 ? ' disabled' : ''}>${icon('minus')}</button>
          <button class="round-btn round-btn--accent" type="button" data-action="water-plus" aria-label="Add one glass of water"${water >= goal ? ' disabled' : ''}>${icon('plus')}</button>
        </div>
      </div>
    </div>
  </section>`;
}

function renderSleep(day, week, selected) {
  const logged = day.sleep > 0;
  const sleepShort = logged && day.sleep < 6;
  const hours = logged ? formatHours(day.sleep) : '—';
  const sleepLabel = logged
    ? `Sleep over the seven days ending ${shortDate(selected.date)}. Last night: ${hours} hours.`
    : `Sleep over the seven days ending ${shortDate(selected.date)}. No sleep logged for ${selected.isToday ? 'today' : 'this day'} yet.`;

  return `<section class="card vital-card sleep-card${sleepShort ? ' is-short' : ''}" aria-labelledby="sleep-title">
    ${cardHead(
      'moon',
      'SLEEP',
      'sleep-title',
      `<div class="sleep-tools">
        <span class="card-meta">${logged ? 'Logged' : 'No entry'}</span>
        <div class="mini-stepper">
          <button type="button" data-action="sleep-minus" aria-label="Reduce sleep by 30 minutes" title="Less sleep"${day.sleep <= 0 ? ' disabled' : ''}>${icon('minus')}</button>
          <button type="button" data-action="sleep-plus" aria-label="Add 30 minutes of sleep" title="More sleep"${day.sleep >= 12 ? ' disabled' : ''}>${icon('plus')}</button>
        </div>
      </div>`,
      'lav',
    )}
    <div class="sleep-body">
      <div class="sleep-metric-line">
        <div class="metric"><span class="metric-num"${logged ? ` data-counter-key="sleep" data-counter-value="${day.sleep}" data-counter-decimals="${Number.isInteger(day.sleep) ? 0 : 1}"` : ''}>${hours}</span>${logged ? '<span class="metric-den">h</span>' : ''}</div>
        <span class="sleep-moon${sleepShort ? ' is-dim' : ''}" role="img" aria-label="${sleepShort ? 'Dim moon for a short night' : logged ? 'Moon for a restful night' : 'Moon, no sleep recorded'}">${icon('moon')}</span>
      </div>
      <div class="sleep-chart" role="img" aria-label="${sleepLabel}">
        ${week
          .map(({ date, day: entry }, i) => {
            const night = entry.sleep;
            const name = WEEKDAYS_SHORT[date.getDay()];
            const height = night > 0 ? Math.max(6, Math.min(100, (night / 9) * 100)) : 0;
            return `<div class="sleep-col" title="${name}: ${night > 0 ? `${formatHours(night)}h` : 'No entry'}">
              <div class="sleep-bar-track">${height > 0 ? `<span class="sleep-bar${i === 6 ? ' is-today' : ''}" style="height:${height.toFixed(1)}%;--sleep-i:${i}"></span>` : ''}</div>
              <span class="sleep-day" aria-hidden="true">${name.charAt(0)}</span>
            </div>`;
          })
          .join('')}
      </div>
    </div>
  </section>`;
}

function renderHabits(day, week, selected) {
  const habits = state.habits;
  const histories = habits.map((habit) => week.map(({ day: entry }) => Boolean(entry.habits[habit.id])));
  const doneSlots = histories.reduce((sum, history) => sum + history.filter(Boolean).length, 0);
  const totalSlots = habits.length * 7;
  const pct = totalSlots ? Math.round((doneSlots / totalSlots) * 100) : 0;
  const doneToday = habits.filter((habit) => day.habits[habit.id]).length;

  return `<section class="card habits-card" aria-labelledby="habits-title">
    ${cardHead(
      'habits',
      'HABITS',
      'habits-title',
      `<span class="card-meta stat-meta"><strong data-counter-key="habit-percent" data-counter-value="${pct}" data-counter-suffix="%">${pct}%</strong><span>last 7 days</span></span>`,
      'lav',
    )}
    <div class="habit-rows">
      ${habits
        .map((habit, index) => {
          if (ui.editingHabit === habit.id) {
            return `<form class="habit-add-form habit-edit-form" data-form="habit-edit" data-id="${esc(habit.id)}" autocomplete="off">
            <input class="habit-add-input" data-autofocus name="title" type="text" maxlength="50" value="${esc(habit.title)}" placeholder="Habit name..." aria-label="Rename habit">
            <button class="mini-add-btn" type="submit">Save</button>
            <button class="icon-btn" type="button" data-action="cancel-edit-habit" data-id="${esc(habit.id)}" aria-label="Cancel renaming this habit">${icon('x')}</button>
          </form>`;
          }
          const history = histories[index];
          const done = history[6];
          const count = history.filter(Boolean).length;
          const custom = !DEFAULT_HABIT_IDS.has(habit.id);
          return `<div class="habit-row${done ? ' is-done' : ''}">
          <span class="habit-check" aria-hidden="true">${done ? icon('check') : ''}</span>
          <span class="habit-title">${esc(habit.title)}</span>
          ${
            custom
              ? `<span class="habit-tools">
            <button class="habit-tool" type="button" data-action="edit-habit" data-id="${esc(habit.id)}" aria-label="Rename habit: ${esc(habit.title)}" title="Rename habit">${icon('pen')}</button>
            <button class="habit-tool habit-tool--danger" type="button" data-action="delete-habit" data-id="${esc(habit.id)}" aria-label="Delete habit: ${esc(habit.title)}" title="Delete habit">${icon('trash')}</button>
          </span>`
              : ''
          }
          <span class="habit-dots" role="img" aria-label="${count} of 7 days done">
            ${history.map((value, i) => `<span class="habit-dot${value ? ' is-filled' : ''}${i === 6 ? ' is-today' : ''}"></span>`).join('')}
          </span>
        </div>`;
        })
        .join('')}
    </div>
    ${
      ui.addingHabit
        ? `<form class="habit-add-form" data-form="habit" autocomplete="off">
            <input class="habit-add-input" data-autofocus name="title" type="text" maxlength="50" placeholder="Name a small habit..." aria-label="New habit name">
            <button class="mini-add-btn" type="submit">Add</button>
            <button class="icon-btn" type="button" data-action="cancel-add-habit" aria-label="Cancel adding a habit">${icon('x')}</button>
          </form>`
        : `<button class="habit-add-trigger" type="button" data-action="start-add-habit">${icon('plus')}<span>Add habit</span></button>`
    }
    <p class="habit-foot">${doneToday} of ${habits.length} done ${selected.isToday ? 'today' : 'that day'} <span aria-hidden="true">·</span> one circle is one day</p>
  </section>`;
}

const GARDEN_PETALS = ['#aaa7ff', '#f0ebc5', '#f2b8c6', '#9fd6e6', '#c9b6ff', '#f4cfa0'];

// One plant per habit, with height based on its current streak.
function gardenPlant(bloom, growth = 1) {
  const petals = [0, 60, 120, 180, 240, 300]
    .map((deg) => `<ellipse cx="32" cy="16" rx="4.6" ry="8" transform="rotate(${deg} 32 26)"/>`)
    .join('');

  return `<ellipse class="garden-mound" cx="32" cy="81" rx="11" ry="2.4"/>
    <g class="garden-sway">
    <g class="garden-grow" transform="translate(0 81) scale(1 ${growth.toFixed(2)}) translate(0 -81)">
      <path class="garden-stem" d="${bloom ? 'M32 81C30 66 33 50 32 34' : 'M32 81C31 74 32 68 32 62'}"/>
      ${
        bloom
          ? `<path class="garden-leaf" d="M32 66C21 63 14 56 12 46C21 48 28 54 32 62Z"/>
        <path class="garden-leaf" d="M32 56C43 53 50 46 52 36C43 38 36 44 32 52Z"/>
        <g class="garden-bloom">${petals}<circle cx="32" cy="26" r="4.8"/></g>`
          : `<path class="garden-leaf" d="M32 70C25 68 20 63 19 57C26 58 30 62 32 67Z"/>
        <path class="garden-leaf" d="M32 66C39 64 44 59 45 53C38 54 34 58 32 63Z"/>`
      }
    </g>
    </g>`;
}

function renderGarden(day, selected) {
  const habits = state.habits;
  const total = habits.length;
  const bloomed = habits.filter((habit) => day.habits[habit.id]).length;
  const full = total > 0 && bloomed === total;
  const note =
    total === 0
      ? 'Add a habit to plant your first seed.'
      : full
        ? 'All in bloom. Beautiful work.'
        : 'Tap a plant to check or uncheck its habit.';
  const elapsed = performance.now() / 1000;

  return `<section class="card garden-card${full ? ' is-full' : ''}" aria-labelledby="garden-title">
    ${cardHead(
      'sprout',
      'YOUR GARDEN',
      'garden-title',
      `<span class="card-meta stat-meta garden-meta"><strong><span data-counter-key="garden-bloom" data-counter-value="${bloomed}">${bloomed}</span>/${total}</strong><span>in bloom</span></span>`,
      'lav',
    )}
    <div class="garden-bed">
      <div class="garden-fireflies" aria-hidden="true">${Array.from({ length: Math.min(bloomed * 2, 8) }, (_, index) => `<span style="--firefly-i:${index};--firefly-delay:${-((elapsed + index * 0.41) % 4.8).toFixed(2)}s"></span>`).join('')}</div>
      ${
        total === 0
          ? `<p class="garden-empty">${icon('sprout')}<span>Your garden is waiting for its first habit.</span></p>`
          : `<div class="garden-plants">
          ${habits
            .map((habit, index) => {
              const bloom = Boolean(day.habits[habit.id]);
              const streak = currentHabitStreak(habit.id, selected.date);
              const growth = clamp(0.72 + Math.min(streak, 12) * 0.045, 0.72, 1.26);
              return `<button class="garden-plant${bloom ? ' is-bloom' : ''}" type="button" data-action="toggle-habit" data-id="${esc(habit.id)}" data-garden-id="${esc(habit.id)}" style="--petal:${GARDEN_PETALS[index % GARDEN_PETALS.length]};--plant-i:${index};--growth:${growth.toFixed(2)};--sway-delay:${-((elapsed + index * 0.37) % 5.8).toFixed(2)}s;--bloom-delay:${-((elapsed + index * 0.26) % 4.2).toFixed(2)}s" aria-pressed="${bloom}" aria-label="${bloom ? 'In bloom, mark as not done' : 'Not in bloom, mark as done'}: ${esc(habit.title)}, ${streak} ${streak === 1 ? 'day' : 'days'} in a row" title="${esc(habit.title)}">
            <svg class="garden-svg" viewBox="0 0 64 92" aria-hidden="true">${gardenPlant(bloom, growth)}</svg>
            <span class="garden-name">${esc(habit.title)}<small>${streak} ${streak === 1 ? 'day' : 'days'} in a row</small></span>
          </button>`;
            })
            .join('')}
        </div>`
      }
    </div>
    <p class="garden-foot">${note}</p>
  </section>`;
}

function renderStreaks(day, selected) {
  const dayLabel = selected.isToday ? 'today' : shortDate(selected.date);

  return `<section class="card streaks-card" aria-labelledby="streaks-title">
    ${cardHead('flame', 'STREAKS', 'streaks-title', '<span class="card-meta">days in a row</span>', 'lav')}
    <div class="streak-rows">
      ${state.streaks.length === 0 ? '<p class="empty-line">No streaks yet. Add your own in Settings.</p>' : ''}
      ${state.streaks.map((streak) => {
        const days = currentStreak(streak.id, selected.date);
        const logged = Boolean(day.streaks[streak.id]);
        const remaining = Math.max(0, streak.goal - days);
        const pct = Math.min(100, (days / streak.goal) * 100);
        const goalText =
          remaining === 0
            ? 'Goal reached — keep it going'
            : `${remaining} ${remaining === 1 ? 'day' : 'days'} to go for ${streak.goal}`;

        return `<div class="streak-row">
          <div class="streak-count">
            <span class="streak-num" data-counter-key="streak-${esc(streak.id)}" data-counter-value="${days}">${days}</span>
            <span class="streak-unit">${days === 1 ? 'day' : 'days'}</span>
          </div>
          <div class="streak-info">
            <div class="streak-title">${esc(streak.title)}</div>
            <div class="streak-goal">${goalText}</div>
            <div class="streak-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${streak.goal}" aria-valuenow="${Math.min(days, streak.goal)}" aria-label="${esc(streak.title)} streak">
              <span style="width:${pct.toFixed(1)}%"></span>
            </div>
          </div>
          <button class="pill-btn${logged ? ' is-logged' : ''}" type="button" data-action="log-streak" data-id="${esc(streak.id)}" aria-label="${logged ? `Streak logged for ${dayLabel}` : `Log this streak for ${dayLabel}`}" ${logged ? 'disabled' : ''}>
            ${logged ? `${icon('check')}<span>Logged</span>` : selected.isToday ? 'Log today' : 'Log day'}
          </button>
        </div>`;
      }).join('')}
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ */
/* Week                                                                */
/* ------------------------------------------------------------------ */

function renderWeek() {
  const now = appNow();
  const week = recentDays(7, now);
  const today = week[6].day;
  const habits = state.habits;
  const totalSlots = habits.length * 7;
  const habitCounts = week.map(({ day }) => habits.filter((habit) => day.habits[habit.id]).length);
  const checkins = habitCounts.reduce((sum, count) => sum + count, 0);
  const rate = totalSlots ? Math.round((checkins / totalSlots) * 100) : 0;
  const sleepNights = week.map(({ day }) => day.sleep).filter((hours) => hours > 0);
  const avgSleep = sleepNights.length
    ? sleepNights.reduce((sum, hours) => sum + hours, 0) / sleepNights.length
    : 0;
  const openTasks = today.tasks.filter((task) => !task.done).length;
  const openLists = state.lists.filter((item) => !item.done).length;
  const bestCount = Math.max(...habitCounts);
  const best = week[habitCounts.indexOf(bestCount)];
  const first = week[0].date;
  const last = week[6].date;
  const range =
    first.getMonth() === last.getMonth()
      ? `${shortDate(first)} – ${last.getDate()}`
      : `${shortDate(first)} – ${shortDate(last)}`;
  const insight =
    checkins === 0
      ? 'No habit check-ins in the last seven days yet. Pick one small habit for today and start there.'
      : `Your strongest day was ${WEEKDAYS_SHORT[best.date.getDay()]} (${shortDate(best.date)}) with ${bestCount} of ${habits.length} habits done. Small wins add up. Pick one habit to protect tomorrow and let the rest follow.`;

  return `<div class="view">
    ${pageIntro(
      'LAST 7 DAYS · YOUR RHYTHM',
      'A steady week.',
      'A look at your last seven days, with today counted as it unfolds.',
      `<div class="intro-badge">${icon('week')} ${range}</div>`,
    )}
    <div class="stats-grid">
      ${statCard('habits', 'HABIT CHECK-INS', checkins, `/ ${totalSlots}`, 'last 7 days')}
      ${statCard('flame', 'HABIT RATE', `${rate}%`, '', 'across all habit slots', 'cream')}
      ${statCard(
        'moon',
        'SLEEP AVERAGE',
        sleepNights.length ? avgSleep.toFixed(1) : '—',
        sleepNights.length ? 'h' : '',
        sleepNights.length
          ? `${sleepNights.length} night${sleepNights.length === 1 ? '' : 's'} logged`
          : 'no sleep logged yet',
        'sky',
      )}
      ${statCard(
        'lists',
        'STILL OPEN',
        openTasks + openLists,
        '',
        `${openTasks} task${openTasks === 1 ? '' : 's'} today · ${openLists} list item${openLists === 1 ? '' : 's'}`,
        'rose',
      )}
    </div>
    <section class="card week-board" aria-labelledby="week-board-title">
      ${cardHead('week', '7-DAY RHYTHM', 'week-board-title', `<span class="card-meta">${rate}% overall</span>`, 'lav')}
      <div class="week-grid">
        ${week
          .map(({ date, day }, i) => {
            const count = habitCounts[i];
            const pct = habits.length ? Math.round((count / habits.length) * 100) : 0;
            const isToday = i === 6;
            const name = WEEKDAYS_SHORT[date.getDay()];
            return `<div class="week-day${isToday ? ' is-today' : ''}">
              <div class="week-day-head"><span class="week-day-name">${name}</span><span class="week-day-date">${shortDate(date)}</span></div>
              <div class="week-ring" style="--p:${(pct * 3.6).toFixed(1)}deg" role="img" aria-label="${count} of ${habits.length} habits on ${name}">
                <span aria-hidden="true">${count}</span>
              </div>
              <div class="week-pips" aria-hidden="true">
                ${habits.map((habit) => `<span class="week-pip${day.habits[habit.id] ? ' is-on' : ''}"></span>`).join('')}
              </div>
              <div class="week-day-note">${count} of ${habits.length} habits</div>
              ${isToday ? '<span class="week-now">Today</span>' : ''}
            </div>`;
          })
          .join('')}
      </div>
    </section>
    <section class="card week-insight" aria-label="Weekly insight">
      ${iconChip('spark', 'lav')}
      <div>
        <h2>PROTECT THE NIGHT BEFORE</h2>
        <p>${insight}</p>
      </div>
    </section>
  </div>`;
}

/* ------------------------------------------------------------------ */
/* Year 2027                                                           */
/* ------------------------------------------------------------------ */

function renderYear() {
  const days = daysUntil(2027, 0, 1);
  const aside =
    days > 0
      ? `<div class="intro-badge">${icon('spark')} Starts in ${days} day${days === 1 ? '' : 's'}</div>`
      : '';

  return `<div class="view">
    ${pageIntro(
      'THE YEAR AHEAD',
      'A year with room to breathe.',
      'Three themes, twelve small chapters. Choose the direction now and adjust the pace as you go.',
      aside,
    )}
    <section class="card year-hero" aria-label="2027 themes">
      <div class="year-lockup">
        <span class="year-kicker">THE BIG PICTURE</span>
        <span class="year-number" aria-label="Year 2027">2027</span>
        <p class="year-tagline">Plan less. Live more deliberately. Let the months be chapters, not a race.</p>
      </div>
      <div class="year-goals">
        ${state.yearGoals.map(
          (goal) => `<article class="year-goal">
            <span class="year-goal-label">${esc(goal.label)}</span>
            <div class="year-goal-value">${esc(goal.value)}${goal.unit ? `<span>${esc(goal.unit)}</span>` : ''}</div>
            <p class="year-goal-pace">${esc(goal.pace)}</p>
          </article>`,
        ).join('')}
      </div>
    </section>
    <section aria-labelledby="months-title">
      <div class="months-head">
        <h2 id="months-title">TWELVE CHAPTERS</h2>
        <span>January – December 2027</span>
      </div>
      <div class="months-grid">
        ${state.months.map(
          (month, i) => `<article class="month-card${i === 0 ? ' is-first' : ''}">
            <div class="month-top">
              <span class="month-name">${esc(month.name)}</span>
              <span class="month-num">${pad(i + 1)}</span>
            </div>
            <h3 class="month-theme">${esc(month.theme)}</h3>
            <p>${esc(month.text)}</p>
          </article>`,
        ).join('')}
      </div>
    </section>
  </div>`;
}

/* ------------------------------------------------------------------ */
/* Maps                                                                */
/* ------------------------------------------------------------------ */

function renderMaps() {
  const branches = state.mapBranches;
  const goalCount = branches.reduce((sum, branch) => sum + branch.goals.length, 0);
  const summary = `${branches.length} branches · ${goalCount} goals`;

  return `<div class="view">
    ${pageIntro(
      'GOAL MAP',
      'Where you are headed.',
      'Four branches from one intention. Small goals on each branch keep the big picture close.',
      `<div class="intro-badge">${icon('map')} ${summary}</div>`,
    )}
    <section class="card map-board" aria-label="2027 goal map">
      <svg class="map-lines" viewBox="0 0 1200 560" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 392 126 C 466 126 462 236 520 252"></path>
        <path d="M 808 126 C 734 126 738 236 680 252"></path>
        <path d="M 392 434 C 466 434 462 324 520 308"></path>
        <path d="M 808 434 C 734 434 738 324 680 308"></path>
        <circle cx="392" cy="126" r="4"></circle>
        <circle cx="808" cy="126" r="4"></circle>
        <circle cx="392" cy="434" r="4"></circle>
        <circle cx="808" cy="434" r="4"></circle>
      </svg>
      <div class="map-center">
        <span class="map-center-icon" aria-hidden="true">${icon('spark')}</span>
        <span class="map-center-kicker">NORTH STAR</span>
        <strong>A calmer, stronger year.</strong>
        <span class="map-center-meta">${summary}</span>
      </div>
      ${branches.map(
        (branch) => `<article class="map-branch map-branch--${branch.pos}">
          <div class="map-branch-head">
            ${iconChip(branch.icon, branch.tone)}
            <h2>${esc(branch.title)}</h2>
            <span class="map-pct">${branch.pct}%</span>
          </div>
          <div class="map-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${branch.pct}" aria-label="${esc(branch.title)} progress">
            <span style="width:${branch.pct}%"></span>
          </div>
          <ul class="map-goals">
            ${branch.goals.map((goal) => `<li>${esc(goal)}</li>`).join('')}
          </ul>
        </article>`,
      ).join('')}
    </section>
  </div>`;
}

/* ------------------------------------------------------------------ */
/* Notes                                                               */
/* ------------------------------------------------------------------ */

function renderNotes() {
  return `<div class="view">
    ${pageIntro(
      'NOTES',
      'Loose thoughts, kept close.',
      'A quiet place for ideas, reminders and things you do not want to lose.',
      `<div class="intro-badge">${icon('notes')} ${state.notes.length} saved</div>`,
    )}
    <div class="notes-layout">
      <section class="card note-composer" aria-labelledby="note-composer-title">
        ${cardHead('pen', 'NEW NOTE', 'note-composer-title', '<span class="card-meta">quick capture</span>')}
        <form class="note-form" data-form="note">
          <label class="sr-only" for="note-text">New note</label>
          <textarea id="note-text" name="text" rows="6" maxlength="400" placeholder="Write it down..." data-input="note-draft">${esc(ui.noteDraft)}</textarea>
          <div class="note-form-foot">
            <span>Stored in this browser</span>
            <button class="primary-btn" type="submit">${icon('plus')} Save note</button>
          </div>
        </form>
      </section>
      <div class="notes-grid" aria-live="polite">
        ${
          state.notes.length
            ? state.notes
                .map(
                  (note) => `<article class="card note-card">
                    <div class="note-top">
                      <span class="tag-pill">${esc(note.tag)}</span>
                      <button class="icon-btn" type="button" data-action="delete-note" data-id="${esc(note.id)}" aria-label="Delete note">${icon('trash')}</button>
                    </div>
                    <p>${esc(note.text)}</p>
                    <span class="note-date">${esc(note.date)}</span>
                  </article>`,
                )
                .join('')
            : '<p class="notes-empty">No notes yet. Write the first one on the left.</p>'
        }
      </div>
    </div>
  </div>`;
}

/* ------------------------------------------------------------------ */
/* Life view: budget and reading list                                  */
/* ------------------------------------------------------------------ */

function formatMoney(value) {
  const rounded = Math.round(value * 100) / 100;
  return `$${rounded.toLocaleString('en-US', {
    minimumFractionDigits: rounded % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function budgetLimitValue() {
  const value = Number(state.budget?.limit);
  return Number.isFinite(value) && value > 0 ? clamp(Math.round(value), 1, 10000000) : DEFAULT_BUDGET_LIMIT;
}

function renderBudget() {
  const now = appNow();
  const month = monthKey(now);
  const monthName = now.toLocaleDateString('en-US', { month: 'long' });
  const limit = budgetLimitValue();
  const items = state.budget.items.filter((item) => item.demo === true || item.month === month);
  const spent = items.reduce((sum, item) => sum + item.amount, 0);
  const left = limit - spent;
  const over = left < 0;
  const pct = Math.min(100, (spent / limit) * 100);
  const meta = over ? `Over by ${formatMoney(-left)}` : `${formatMoney(left)} left`;

  return `<section class="card budget-card${over ? ' is-over' : ''}" aria-labelledby="budget-title">
    ${cardHead('wallet', 'BUDGET', 'budget-title', `<span class="card-meta" aria-live="polite">${monthName} ${now.getFullYear()}</span>`, 'lav')}
    <div class="budget-top">
      <div class="metric"><span class="metric-num budget-spent">${formatMoney(spent)}</span><span class="metric-den">/ ${formatMoney(limit)}</span></div>
      <span class="budget-left${over ? ' is-over' : ''}">${meta}</span>
    </div>
    <div class="budget-bar" role="img" aria-label="${formatMoney(spent)} spent of ${formatMoney(limit)} this month"><span style="width:${pct.toFixed(1)}%"></span></div>
    <label class="budget-limit">
      <span>Monthly budget</span>
      <input class="settings-input budget-limit-input" type="number" name="budgetLimit" min="1" max="1000000" step="50" value="${limit}" data-input="budget-limit" aria-label="Monthly budget in dollars">
    </label>
    <form class="life-add-form budget-add-form" data-form="expense" autocomplete="off">
      <input class="habit-add-input" name="title" type="text" maxlength="50" placeholder="What did you spend on?" aria-label="Expense name" required>
      <input class="habit-add-input budget-amount-input" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0.00" aria-label="Amount in dollars" required>
      <select class="budget-category" name="category" aria-label="Category">${BUDGET_CATEGORIES.map((category) => `<option value="${category}">${category}</option>`).join('')}</select>
      <button class="mini-add-btn" type="submit">Add</button>
    </form>
    <div class="budget-list" aria-live="polite">
      ${
        items.length
          ? items
              .map(
                (item) => `<div class="budget-row">
                  <span class="budget-row-main"><span class="budget-row-title">${esc(item.title)}</span><span class="tag-pill">${esc(item.category)}</span></span>
                  <span class="budget-row-amount">${formatMoney(item.amount)}</span>
                  <button class="icon-btn" type="button" data-action="delete-expense" data-id="${esc(item.id)}" aria-label="Delete expense ${esc(item.title)}">${icon('trash')}</button>
                </div>`,
              )
              .join('')
          : '<p class="life-empty">No spending logged this month. Add the first one above.</p>'
      }
    </div>
  </section>`;
}

function renderReading() {
  const books = state.reading;
  const finished = books.filter((book) => book.status === 'finished').length;

  return `<section class="card reading-card" aria-labelledby="reading-title">
    ${cardHead('book', 'READING LIST', 'reading-title', `<span class="card-meta" aria-live="polite">${finished} of ${books.length} read</span>`, 'cream')}
    <form class="life-add-form reading-add-form" data-form="book" autocomplete="off">
      <input class="habit-add-input" name="title" type="text" maxlength="80" placeholder="Book title..." aria-label="Book title" required>
      <input class="habit-add-input" name="author" type="text" maxlength="50" placeholder="Author (optional)" aria-label="Author">
      <button class="mini-add-btn" type="submit">Add</button>
    </form>
    <div class="reading-list" aria-live="polite">
      ${
        books.length
          ? books
              .map((book) => {
                const status = book.status;
                const label = status === 'finished' ? 'Finished' : status === 'reading' ? 'Reading' : 'To read';
                return `<div class="reading-row${status === 'finished' ? ' is-done' : ''}">
                  <button class="list-check" type="button" data-action="toggle-book" data-id="${esc(book.id)}" aria-pressed="${status === 'finished'}" aria-label="${status === 'finished' ? 'Mark as not read' : 'Mark as finished'}: ${esc(book.title)}">${status === 'finished' ? icon('check') : ''}</button>
                  <span class="reading-main">
                    <span class="reading-title">${esc(book.title)}</span>
                    ${book.author ? `<span class="reading-author">${esc(book.author)}</span>` : ''}
                  </span>
                  <button class="reading-status reading-status--${status}" type="button" data-action="cycle-book" data-id="${esc(book.id)}" aria-label="Change status of ${esc(book.title)}. Now ${label}"${status === 'finished' ? ' disabled' : ''}>${label}</button>
                  <button class="icon-btn" type="button" data-action="delete-book" data-id="${esc(book.id)}" aria-label="Delete book ${esc(book.title)}">${icon('trash')}</button>
                </div>`;
              })
              .join('')
          : '<p class="life-empty">No books yet. Add the one you are reading now.</p>'
      }
    </div>
  </section>`;
}

function booksReadLabel() {
  const count = state.reading.filter((book) => book.status === 'finished').length;
  return `${count} ${count === 1 ? 'book' : 'books'} read`;
}

function renderLife() {
  return `<div class="view">
    ${pageIntro(
      'LIFE',
      'Money and pages, kept simple.',
      'One calm place for the month\u2019s budget and your reading list. Everything stays in this browser.',
      `<div class="intro-badge">${icon('book')} ${booksReadLabel()}</div>`,
    )}
    <div class="life-layout">
      ${renderBudget()}
      ${renderReading()}
    </div>
  </div>`;
}

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

const SETTINGS_LIMITS = { habit: 12, agenda: 12, streak: 8, yearGoal: 6, month: 12, branch: 4, list: 40 };
const SETTINGS_KEYS = {
  habit: 'habits',
  agenda: 'agenda',
  streak: 'streaks',
  note: 'notes',
  yearGoal: 'yearGoals',
  month: 'months',
  branch: 'mapBranches',
  list: 'lists',
};
const SETTINGS_PREFIX = {
  habit: 'habit',
  agenda: 'event',
  streak: 'streak',
  note: 'note',
  yearGoal: 'goal',
  month: 'month',
  branch: 'branch',
  list: 'list',
};

function settingsEditing(kind, id = null) {
  return Boolean(ui.settingsEdit && ui.settingsEdit.kind === kind && ui.settingsEdit.id === id);
}

function settingsInput(label, name, value, options = {}) {
  const { type = 'text', max = 60, min = 0, maxNum = 100, placeholder = '', auto = false, wide = false } = options;
  const sizeAttrs = type === 'number' ? ` min="${min}" max="${maxNum}" step="1"` : ` maxlength="${max}"`;
  return `<label class="settings-field${wide ? ' settings-field--wide' : ''}">
    <span>${label}</span>
    <input class="settings-input" type="${type}" name="${name}" value="${esc(value)}"${sizeAttrs} placeholder="${esc(placeholder)}"${auto ? ' data-autofocus' : ''}>
  </label>`;
}

function settingsArea(label, name, value, options = {}) {
  const { max = 200, rows = 3, placeholder = '', auto = false } = options;
  return `<label class="settings-field settings-field--wide">
    <span>${label}</span>
    <textarea class="settings-input settings-area" name="${name}" rows="${rows}" maxlength="${max}" placeholder="${esc(placeholder)}"${auto ? ' data-autofocus' : ''}>${esc(value)}</textarea>
  </label>`;
}

function settingsForm(kind, id, inputs, submitLabel) {
  return `<form class="settings-form" data-form="settings-${kind}-${id ? 'edit' : 'add'}"${id ? ` data-id="${esc(id)}"` : ''} autocomplete="off">
    <div class="settings-fields">${inputs}</div>
    <div class="settings-form-actions">
      <button class="mini-add-btn" type="submit">${submitLabel}</button>
      <button class="icon-btn" type="button" data-action="settings-cancel" aria-label="Cancel" title="Cancel">${icon('x')}</button>
    </div>
  </form>`;
}

function settingsTools(kind, id, label, canDelete = true) {
  return `<span class="habit-tools">
    <button class="habit-tool" type="button" data-action="settings-edit" data-kind="${kind}" data-id="${esc(id)}" aria-label="Edit ${esc(label)}" title="Edit">${icon('pen')}</button>
    ${
      canDelete
        ? `<button class="habit-tool habit-tool--danger" type="button" data-action="settings-delete" data-kind="${kind}" data-id="${esc(id)}" aria-label="Delete ${esc(label)}" title="Delete">${icon('trash')}</button>`
        : ''
    }
  </span>`;
}

function settingsAddButton(kind, label, reachedLimit) {
  if (reachedLimit) return '';
  return `<button class="habit-add-trigger" type="button" data-action="settings-add" data-kind="${kind}">${icon('plus')}<span>${esc(label)}</span></button>`;
}

function settingsRow(main, tools) {
  return `<div class="settings-row">
    <span class="settings-row-main">${main}</span>
    ${tools}
  </div>`;
}

function settingsCard(iconName, title, meta, body) {
  const id = `settings-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return `<section class="card settings-card" aria-labelledby="${id}">
    ${cardHead(iconName, title, id, `<span class="card-meta">${meta}</span>`)}
    ${body}
  </section>`;
}

function renderSettings() {
  const goal = waterGoalValue();
  const habits = state.habits;
  const agenda = state.agenda;
  const streaks = state.streaks;
  const notes = state.notes;
  const goals = state.yearGoals;
  const months = state.months;
  const branches = state.mapBranches;
  const lists = state.lists;

  const effectsBody = `<div class="effects-setting">
    <p class="settings-hint">Choose how the night garden moves. Your system’s reduced-motion preference always takes priority.</p>
    <div class="effects-options" role="group" aria-label="Animation effects">
      <button class="effects-option${state.effects === 'full' ? ' is-selected' : ''}" type="button" data-action="set-effects" data-effects="full" aria-pressed="${state.effects === 'full'}">Full</button>
      <button class="effects-option${state.effects === 'calm' ? ' is-selected' : ''}" type="button" data-action="set-effects" data-effects="calm" aria-pressed="${state.effects === 'calm'}">Calm</button>
    </div>
  </div>`;

  const waterBody = `<div class="settings-water">
    <label class="settings-field settings-field--num">
      <span>Glasses per day</span>
      <input class="settings-input" type="number" name="waterGoal" min="1" max="16" step="1" value="${goal}" data-input="water-goal" aria-label="Water goal in glasses">
    </label>
    <p class="settings-hint">The Water card on Today uses this goal. Pick a number from 1 to 16.</p>
  </div>`;

  const habitsBody = `
    ${habits.length ? `<div class="settings-list">${habits.map((habit, index) =>
      settingsEditing('habit', habit.id)
        ? settingsForm('habit', habit.id,
            settingsInput('Habit name', 'title', habit.title, { max: 50, auto: true, placeholder: 'For example: Drink water' }),
            'Save habit')
        : settingsRow(
            `<strong>${esc(habit.title)}</strong><small>${DEFAULT_HABIT_IDS.has(habit.id) ? 'Starter habit' : 'Your habit'} · plant ${index + 1} in the garden</small>`,
            settingsTools('habit', habit.id, habit.title),
          ),
    ).join('')}</div>` : '<p class="settings-empty">No habits yet. Add one to plant your garden.</p>'}
    ${settingsEditing('habit', null) ? settingsForm('habit', null,
      settingsInput('Habit name', 'title', '', { max: 50, auto: true, placeholder: 'For example: Drink water' }),
      'Add habit') : settingsAddButton('habit', 'Add habit', habits.length >= SETTINGS_LIMITS.habit)}
  `;

  const notesBody = `
    ${notes.length ? `<div class="settings-list">${notes.map((note) =>
      settingsEditing('note', note.id)
        ? settingsForm('note', note.id,
            settingsInput('Tag', 'tag', note.tag, { max: 20, auto: true, placeholder: 'Idea' }),
            'Save tag')
        : settingsRow(
            `<span class="tag-pill">${esc(note.tag)}</span><small>${esc(note.text)}</small>`,
            settingsTools('note', note.id, `tag of "${note.text.slice(0, 24)}"`, false),
          ),
    ).join('')}</div>` : '<p class="settings-empty">No notes yet. Write one in the Notes tab, then edit its tag here.</p>'}
  `;

  const agendaBody = `
    ${agenda.length ? `<div class="settings-list">${agenda.map((item) =>
      settingsEditing('agenda', item.id)
        ? settingsForm('agenda', item.id,
            settingsInput('Time', 'time', item.time, { type: 'time', auto: true }) +
            settingsInput('Title', 'title', item.title, { max: 60, placeholder: 'Event name' }) +
            settingsInput('Detail', 'detail', item.detail, { max: 80, placeholder: 'Place or note', wide: true }) +
            settingsInput('Duration', 'duration', item.duration, { max: 12, placeholder: '1h' }),
            'Save event')
        : settingsRow(
            `<strong>${esc(item.time)} · ${esc(item.title)}</strong><small>${esc([item.detail, item.duration].filter(Boolean).join(' · '))}</small>`,
            settingsTools('agenda', item.id, item.title),
          ),
    ).join('')}</div>` : '<p class="settings-empty">No events yet. Add your first event to fill Up Next.</p>'}
    ${settingsEditing('agenda', null) ? settingsForm('agenda', null,
      settingsInput('Time', 'time', '09:00', { type: 'time', auto: true }) +
      settingsInput('Title', 'title', '', { max: 60, placeholder: 'Event name' }) +
      settingsInput('Detail', 'detail', '', { max: 80, placeholder: 'Place or note', wide: true }) +
      settingsInput('Duration', 'duration', '', { max: 12, placeholder: '1h' }),
      'Add event') : settingsAddButton('agenda', 'Add event', agenda.length >= SETTINGS_LIMITS.agenda)}
  `;

  const streaksBody = `
    ${streaks.length ? `<div class="settings-list">${streaks.map((streak) =>
      settingsEditing('streak', streak.id)
        ? settingsForm('streak', streak.id,
            settingsInput('Streak name', 'title', streak.title, { max: 50, auto: true, placeholder: 'For example: Walk every day' }) +
            settingsInput('Goal in days', 'goal', streak.goal, { type: 'number', min: 1, maxNum: 365 }),
            'Save streak')
        : settingsRow(
            `<strong>${esc(streak.title)}</strong><small>Goal: ${streak.goal} ${streak.goal === 1 ? 'day' : 'days'}</small>`,
            settingsTools('streak', streak.id, streak.title),
          ),
    ).join('')}</div>` : '<p class="settings-empty">No streaks yet. Add one to track a run of days.</p>'}
    ${settingsEditing('streak', null) ? settingsForm('streak', null,
      settingsInput('Streak name', 'title', '', { max: 50, auto: true, placeholder: 'For example: Walk every day' }) +
      settingsInput('Goal in days', 'goal', '7', { type: 'number', min: 1, maxNum: 365 }),
      'Add streak') : settingsAddButton('streak', 'Add streak', streaks.length >= SETTINGS_LIMITS.streak)}
  `;

  const listsBody = `
    ${lists.length ? `<div class="settings-list">${lists.map((item) =>
      settingsEditing('list', item.id)
        ? settingsForm('list', item.id,
            settingsInput('Task', 'title', item.title, { max: 80, auto: true, placeholder: 'What needs doing?' }) +
            settingsInput('Due', 'due', item.due, { max: 30, placeholder: 'This week' }),
            'Save item')
        : settingsRow(
            `<strong>${esc(item.title)}</strong><small>${esc(item.due)}</small>`,
            settingsTools('list', item.id, item.title),
          ),
    ).join('')}</div>` : '<p class="settings-empty">The Life Admin list is empty.</p>'}
    ${settingsEditing('list', null) ? settingsForm('list', null,
      settingsInput('Task', 'title', '', { max: 80, auto: true, placeholder: 'What needs doing?' }) +
      settingsInput('Due', 'due', '', { max: 30, placeholder: 'This week' }),
      'Add item') : settingsAddButton('list', 'Add item', lists.length >= SETTINGS_LIMITS.list)}
  `;

  const goalsBody = `
    ${goals.length ? `<div class="settings-list">${goals.map((goalItem) =>
      settingsEditing('yearGoal', goalItem.id)
        ? settingsForm('yearGoal', goalItem.id,
            settingsInput('Label', 'label', goalItem.label, { max: 24, auto: true, placeholder: 'READ MORE' }) +
            settingsInput('Number or value', 'value', goalItem.value, { max: 12, placeholder: '24' }) +
            settingsInput('Unit', 'unit', goalItem.unit, { max: 16, placeholder: 'books' }) +
            settingsInput('Pace', 'pace', goalItem.pace, { max: 40, placeholder: '2 books a month', wide: true }),
            'Save goal')
        : settingsRow(
            `<strong>${esc(goalItem.label)} · ${esc(goalItem.value)}${goalItem.unit ? ` ${esc(goalItem.unit)}` : ''}</strong><small>${esc(goalItem.pace)}</small>`,
            settingsTools('yearGoal', goalItem.id, goalItem.label),
          ),
    ).join('')}</div>` : '<p class="settings-empty">No year goals yet.</p>'}
    ${settingsEditing('yearGoal', null) ? settingsForm('yearGoal', null,
      settingsInput('Label', 'label', '', { max: 24, auto: true, placeholder: 'READ MORE' }) +
      settingsInput('Number or value', 'value', '', { max: 12, placeholder: '24' }) +
      settingsInput('Unit', 'unit', '', { max: 16, placeholder: 'books' }) +
      settingsInput('Pace', 'pace', '', { max: 40, placeholder: '2 books a month', wide: true }),
      'Add goal') : settingsAddButton('yearGoal', 'Add goal', goals.length >= SETTINGS_LIMITS.yearGoal)}
  `;

  const monthsBody = `<div class="settings-list">${months.map((month) =>
    settingsEditing('month', month.id)
      ? settingsForm('month', month.id,
          settingsInput('Month', 'name', month.name, { max: 20, auto: true }) +
          settingsInput('Theme', 'theme', month.theme, { max: 30, placeholder: 'Reset and root' }) +
          settingsArea('Plan for the month', 'text', month.text, { max: 160, rows: 2 }),
          'Save month')
      : settingsRow(
          `<strong>${esc(month.name)} · ${esc(month.theme)}</strong><small>${esc(month.text)}</small>`,
          settingsTools('month', month.id, month.name, false),
        ),
  ).join('')}</div>`;

  const branchesBody = `<div class="settings-list">${branches.map((branch) =>
    settingsEditing('branch', branch.id)
      ? settingsForm('branch', branch.id,
          settingsInput('Branch name', 'title', branch.title, { max: 40, auto: true }) +
          settingsInput('Progress %', 'pct', branch.pct, { type: 'number', min: 0, maxNum: 100 }) +
          settingsArea('Small goals (one per line, up to 4)', 'goals', branch.goals.join('\n'), { max: 260, rows: 4, placeholder: 'Sleep seven hours or more' }),
          'Save branch')
      : settingsRow(
          `<strong>${esc(branch.title)} · ${branch.pct}%</strong><small>${esc(branch.goals.join(' · ') || 'No small goals yet')}</small>`,
          settingsTools('branch', branch.id, branch.title, false),
        ),
  ).join('')}</div>`;

  return `<div class="view settings-view">
    ${pageIntro(
      'SETTINGS',
      'Make it yours.',
      'Change the sample content or add your own schedule, streaks, goals, months, map branches and lists. Everything saves to this browser.',
      `<div class="intro-badge">${icon('settings')} ${agenda.length} events · ${streaks.length} streaks</div>`,
    )}
    <div class="settings-layout">
      ${settingsCard('spark', 'EFFECTS', state.effects === 'full' ? 'Full motion' : 'Calm motion', effectsBody)}
      ${settingsCard('droplet', 'WATER GOAL', `${goal} glasses`, waterBody)}
      ${settingsCard('habits', 'HABITS', `${habits.length}/${SETTINGS_LIMITS.habit}`, habitsBody)}
      ${settingsCard('clock', 'UP NEXT SCHEDULE', `${agenda.length}/${SETTINGS_LIMITS.agenda}`, agendaBody)}
      ${settingsCard('flame', 'STREAKS', `${streaks.length}/${SETTINGS_LIMITS.streak}`, streaksBody)}
      ${settingsCard('lists', 'LIFE ADMIN', `${lists.length} items`, listsBody)}
      ${settingsCard('notes', 'NOTES TAGS', `${notes.length} notes`, notesBody)}
      ${settingsCard('spark', '2027 GOALS', `${goals.length}/${SETTINGS_LIMITS.yearGoal}`, goalsBody)}
      ${settingsCard('year', '2027 MONTHS', '12 chapters', monthsBody)}
      ${settingsCard('map', 'GOAL MAP BRANCHES', `${branches.length} branches`, branchesBody)}
    </div>
  </div>`;
}

function handleSettingsForm(kind, form) {
  const id = form.dataset.id || null;
  const field = (name) => {
    const el = form.elements.namedItem(name);
    return el && typeof el.value === 'string' ? el.value.trim() : '';
  };
  const focusOn = (name) => form.elements.namedItem(name)?.focus();

  let values;

  if (kind === 'habit') {
    const title = field('title');
    if (!title) return focusOn('title');
    values = { title: title.slice(0, 50) };
  } else if (kind === 'note') {
    values = { tag: (field('tag') || 'Note').slice(0, 20) };
  } else if (kind === 'agenda') {
    const title = field('title');
    if (!title) return focusOn('title');
    const time = field('time');
    values = {
      time: /^([01]\d|2[0-3]):[0-5]\d$/.test(time) ? time : '09:00',
      title: title.slice(0, 60),
      detail: field('detail').slice(0, 80),
      duration: field('duration').slice(0, 12),
    };
  } else if (kind === 'streak') {
    const title = field('title');
    if (!title) return focusOn('title');
    const goal = Number(field('goal'));
    values = {
      title: title.slice(0, 50),
      goal: clamp(field('goal') !== '' && Number.isFinite(goal) ? Math.round(goal) : 7, 1, 365),
    };
  } else if (kind === 'yearGoal') {
    const label = field('label');
    const value = field('value');
    if (!label) return focusOn('label');
    if (!value) return focusOn('value');
    values = {
      label: label.slice(0, 24),
      value: value.slice(0, 12),
      unit: field('unit').slice(0, 16),
      pace: field('pace').slice(0, 40),
    };
  } else if (kind === 'month') {
    const name = field('name');
    if (!name) return focusOn('name');
    values = { name: name.slice(0, 20), theme: field('theme').slice(0, 30), text: field('text').slice(0, 160) };
  } else if (kind === 'branch') {
    const title = field('title');
    if (!title) return focusOn('title');
    const pct = Number(field('pct'));
    values = {
      title: title.slice(0, 40),
      pct: clamp(field('pct') !== '' && Number.isFinite(pct) ? Math.round(pct) : 0, 0, 100),
      goals: field('goals')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 4)
        .map((line) => line.slice(0, 60)),
    };
  } else if (kind === 'list') {
    const title = field('title');
    if (!title) return focusOn('title');
    values = { title: title.slice(0, 80), due: field('due').slice(0, 30) };
  } else {
    return;
  }

  const list = state[SETTINGS_KEYS[kind]];
  let savedId = id;

  if (id) {
    const item = list.find((entry) => entry.id === id);
    if (!item) {
      ui.settingsEdit = null;
      saveAndRender({ focus: null });
      return;
    }
    Object.assign(item, values);
  } else {
    if (list.length >= SETTINGS_LIMITS[kind]) return;
    const used = new Set(list.map((entry) => entry.id));
    savedId = uniqueId(used, `${SETTINGS_PREFIX[kind]}-${Date.now().toString(36)}`);
    list.push({ id: savedId, ...(kind === 'list' ? { done: false } : {}), ...values });
  }

  ui.settingsEdit = null;
  saveAndRender({ focus: `[data-action="settings-edit"][data-kind="${kind}"][data-id="${CSS.escape(savedId)}"]` });
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

function leaveRitual() {
  ui.ritualActive = false;
  ui.ritualFinished = false;
  ui.ritualStep = 0;
  render({ focus: '[data-action="start-ritual"]' });
}

function finishRitual() {
  editSelectedDay().closed = true;
  ui.ritualFinished = true;
  saveAndRender({ focus: '[data-action="exit-ritual"]' });
}

function handleAction(action, id, target) {
  const pollenStart =
    action === 'toggle-habit' && !readDay(getSelectedDay().key).habits[id]
      ? target.getBoundingClientRect()
      : null;

  switch (action) {
    case 'set-effects': {
      const effects = target.dataset.effects;
      if (effects !== 'full' && effects !== 'calm') return;
      if (state.effects === effects) return;
      state.effects = effects;
      saveAndRender({ focus: `[data-action="set-effects"][data-effects="${effects}"]` });
      return;
    }

    case 'start-ritual': {
      const day = readDay(getSelectedDay().key);
      const goal = waterGoalValue();
      const complete = [
        state.habits.length > 0 && state.habits.every((habit) => day.habits[habit.id]),
        day.water >= goal,
        day.sleep > 0,
        day.note.trim().length > 0,
        Boolean(tomorrowFirstTask()),
      ];
      const firstIncomplete = complete.findIndex((done) => !done);
      ui.ritualStep = firstIncomplete < 0 ? 0 : firstIncomplete;
      ui.ritualActive = true;
      ui.ritualFinished = false;
      render({ focus: '[data-ritual-autofocus]' });
      return;
    }

    case 'ritual-back':
      if (ui.ritualStep <= 0) return;
      ui.ritualStep -= 1;
      render({ focus: '[data-ritual-autofocus]' });
      return;

    case 'ritual-skip':
      if (ui.ritualStep >= RITUAL_STEPS.length - 1) {
        finishRitual();
        return;
      }
      ui.ritualStep += 1;
      render({ focus: '[data-ritual-autofocus]' });
      return;

    case 'ritual-next':
      if (ui.ritualStep >= RITUAL_STEPS.length - 1) {
        finishRitual();
        return;
      }
      ui.ritualStep += 1;
      render({ focus: '[data-ritual-autofocus]' });
      return;

    case 'exit-ritual':
      leaveRitual();
      return;

    case 'set-view': {
      const view = target.dataset.view;
      const today = todayKey();
      if (view === 'today') {
        if (ui.view === 'today' && ui.selectedDay === today) return;
        ui.view = 'today';
        ui.selectedDay = today;
      } else {
        if (ui.view === view) return;
        ui.view = view;
      }
      ui.addingTask = false;
      ui.addingHabit = false;
      ui.editingHabit = null;
      ui.settingsEdit = null;
      render({ focus: `#tab-${view}` });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    case 'prev-day':
      shiftSelectedDay(-1);
      return;

    case 'next-day':
      shiftSelectedDay(1);
      return;

    case 'go-today':
      setSelectedDay(todayKey());
      return;

    case 'toggle-task': {
      const task = editSelectedDay().tasks.find((item) => item.id === id);
      if (!task) return;
      task.done = !task.done;
      break;
    }

    case 'delete-task': {
      const { key } = getSelectedDay();
      const day = editSelectedDay();
      const index = day.tasks.findIndex((task) => task.id === id);
      if (index < 0) return;
      clearTaskUndo();
      const deletedTask = { key, task: clone(day.tasks[index]), index };
      ui.deletedTask = deletedTask;
      day.tasks.splice(index, 1);
      taskUndoTimer = window.setTimeout(() => {
        if (ui.deletedTask !== deletedTask) return;
        ui.deletedTask = null;
        taskUndoTimer = null;
        if (ui.view === 'today' && getSelectedDay().key === deletedTask.key) render({ focus: null });
      }, 10000);
      break;
    }

    case 'undo-delete-task': {
      const deletedTask = ui.deletedTask;
      if (!deletedTask) return;
      clearTaskUndo();
      const day = readDay(deletedTask.key);
      if (!day.tasks.some((task) => task.id === deletedTask.task.id)) {
        day.tasks.splice(deletedTask.index, 0, deletedTask.task);
        state.days[deletedTask.key] = day;
      }
      saveAndRender({
        focus: `[data-action="toggle-task"][data-id="${CSS.escape(deletedTask.task.id)}"]`,
      });
      return;
    }

    case 'start-add-task':
      ui.addingTask = true;
      ui.addingHabit = false;
      ui.editingHabit = null;
      render({ focus: '[data-autofocus]' });
      return;

    case 'cancel-add-task':
      ui.addingTask = false;
      render({ focus: '[data-action="start-add-task"]' });
      return;

    case 'start-add-habit':
      ui.addingHabit = true;
      ui.addingTask = false;
      ui.editingHabit = null;
      render({ focus: '[data-autofocus]' });
      return;

    case 'cancel-add-habit':
      ui.addingHabit = false;
      render({ focus: '[data-action="start-add-habit"]' });
      return;

    case 'edit-habit': {
      const habit = state.habits.find((item) => item.id === id);
      if (!habit || DEFAULT_HABIT_IDS.has(habit.id)) return;
      ui.editingHabit = id;
      ui.addingHabit = false;
      ui.addingTask = false;
      render({ focus: '[data-autofocus]' });
      return;
    }

    case 'cancel-edit-habit':
      ui.editingHabit = null;
      render({ focus: `[data-action="edit-habit"][data-id="${CSS.escape(id)}"]` });
      return;

    case 'delete-habit': {
      const habit = state.habits.find((item) => item.id === id);
      if (!habit || DEFAULT_HABIT_IDS.has(habit.id)) return;
      if (!window.confirm(`Delete the habit "${habit.title}"? Its check-ins will be removed.`)) return;
      state.habits = state.habits.filter((item) => item.id !== id);
      for (const day of Object.values(state.days)) {
        if (day && typeof day === 'object' && day.habits && typeof day.habits === 'object') delete day.habits[id];
      }
      if (ui.editingHabit === id) ui.editingHabit = null;
      break;
    }

    case 'water-minus': {
      const day = editSelectedDay();
      if (day.water <= 0) return;
      day.water -= 1;
      break;
    }

    case 'water-plus': {
      const day = editSelectedDay();
      if (day.water >= waterGoalValue()) return;
      day.water += 1;
      break;
    }

    case 'sleep-minus': {
      const day = editSelectedDay();
      if (day.sleep <= 0) return;
      day.sleep = Math.max(0, day.sleep - 0.5);
      break;
    }

    case 'sleep-plus': {
      const day = editSelectedDay();
      if (day.sleep >= 12) return;
      day.sleep = Math.min(12, day.sleep + 0.5);
      break;
    }

    case 'toggle-habit': {
      if (!state.habits.some((habit) => habit.id === id)) return;
      const day = editSelectedDay();
      day.habits[id] = !day.habits[id];
      break;
    }

    case 'toggle-list': {
      const item = state.lists.find((list) => list.id === id);
      if (!item) return;
      item.done = !item.done;
      break;
    }

    case 'log-streak': {
      if (!state.streaks.some((streak) => streak.id === id)) return;
      const day = editSelectedDay();
      if (day.streaks[id]) return;
      day.streaks[id] = true;
      break;
    }

    case 'delete-note':
      state.notes = state.notes.filter((note) => note.id !== id);
      break;

    case 'delete-expense':
      state.budget.items = state.budget.items.filter((item) => item.id !== id);
      break;

    case 'toggle-book': {
      const book = state.reading.find((item) => item.id === id);
      if (!book) return;
      book.status = book.status === 'finished' ? 'to-read' : 'finished';
      break;
    }

    case 'cycle-book': {
      const book = state.reading.find((item) => item.id === id);
      if (!book || book.status === 'finished') return;
      book.status = book.status === 'reading' ? 'to-read' : 'reading';
      break;
    }

    case 'delete-book':
      state.reading = state.reading.filter((book) => book.id !== id);
      break;

    case 'settings-add':
      ui.settingsEdit = { kind: target.dataset.kind, id: null };
      render({ focus: '[data-autofocus]' });
      return;

    case 'settings-edit':
      ui.settingsEdit = { kind: target.dataset.kind, id };
      render({ focus: '[data-autofocus]' });
      return;

    case 'settings-cancel': {
      const kind = ui.settingsEdit?.kind;
      const editId = ui.settingsEdit?.id ?? null;
      ui.settingsEdit = null;
      render({
        focus: editId
          ? `[data-action="settings-edit"][data-kind="${kind}"][data-id="${CSS.escape(editId)}"]`
          : `[data-action="settings-add"][data-kind="${kind}"]`,
      });
      return;
    }

    case 'settings-delete': {
      const kind = target.dataset.kind;
      const key = SETTINGS_KEYS[kind];
      const list = key ? state[key] : null;
      const item = list?.find((entry) => entry.id === id);
      if (!item) return;
      const name = item.title ?? item.label ?? '';
      const message =
        kind === 'streak'
          ? `Delete the streak "${name}"? All its logged days will be removed.`
          : kind === 'habit'
            ? `Delete the habit "${name}"? Its check-ins will be removed.`
            : `Delete "${name}"?`;
      if (!window.confirm(message)) return;
      state[key] = list.filter((entry) => entry.id !== id);
      if (kind === 'streak') {
        for (const day of Object.values(state.days)) {
          if (day && typeof day === 'object' && day.streaks && typeof day.streaks === 'object') delete day.streaks[id];
        }
      }
      if (kind === 'habit') {
        for (const day of Object.values(state.days)) {
          if (day && typeof day === 'object' && day.habits && typeof day.habits === 'object') delete day.habits[id];
        }
        if (ui.editingHabit === id) ui.editingHabit = null;
      }
      if (ui.settingsEdit?.kind === kind && ui.settingsEdit?.id === id) ui.settingsEdit = null;
      break;
    }

    case 'install-app': {
      if (!installPrompt || isStandalone()) return;
      const prompt = installPrompt;
      installPrompt = null;
      updateInstallButton();
      prompt.prompt();
      return;
    }

    case 'export-backup':
      exportBackup();
      return;

    case 'import-backup':
      app.querySelector('[data-input="import-file"]')?.click();
      return;

    case 'reset-demo': {
      if (!window.confirm('Reset all planner data to the starting demo?')) return;
      clearTaskUndo();
      state = seedState(appNow());
      ui.selectedDay = todayKey();
      ui.addingTask = false;
      ui.addingHabit = false;
      ui.editingHabit = null;
      ui.settingsEdit = null;
      ui.noteDraft = '';
      saveAndRender({ focus: null, enter: true });
      return;
    }

    case 'start-empty': {
      if (!window.confirm('Start with an empty garden? This replaces all planner data in this browser.')) return;
      clearTaskUndo();
      state = emptyState(appNow());
      ui.selectedDay = todayKey();
      ui.addingTask = false;
      ui.addingHabit = false;
      ui.editingHabit = null;
      ui.settingsEdit = null;
      ui.noteDraft = '';
      saveAndRender({ focus: null, enter: true });
      return;
    }

    default:
      return;
  }

  saveAndRender();

  if (action === 'toggle-habit') {
    pulseHabitRow(id);
    pulseSelector(`[data-garden-id="${CSS.escape(id)}"]`, 'is-growing');
    const garden = app.querySelector('.garden-bed')?.getBoundingClientRect();
    if (pollenStart && garden) {
      nightSky.emitPollen({
        x: pollenStart.left + pollenStart.width / 2,
        y: pollenStart.top + pollenStart.height / 2,
        targetX: garden.left + garden.width / 2,
        targetY: garden.top + garden.height / 2,
      });
    }
  } else if (action === 'toggle-task') {
    pulseSelector(`[data-action="toggle-task"][data-id="${CSS.escape(id)}"]`);
  } else if (action === 'toggle-list') {
    app.querySelector(`[data-action="toggle-list"][data-id="${CSS.escape(id)}"]`)?.closest('.list-row')?.classList.add('is-pulsing');
  } else if (action === 'log-streak') {
    app.querySelector(`[data-action="log-streak"][data-id="${CSS.escape(id)}"]`)?.closest('.streak-row')?.classList.add('is-pulsing');
  } else if (action === 'water-plus' || action === 'water-minus') {
    pulseSelector('.water-card');
  } else if (action === 'sleep-plus' || action === 'sleep-minus') {
    pulseSelector('.sleep-card');
  }
}

app.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (target) handleAction(target.dataset.action, target.dataset.id, target);
});

app.addEventListener('input', (event) => {
  const el = event.target;
  if (el.matches('[data-input="daily-note"]') || el.matches('[data-input="ritual-line"]')) {
    editSelectedDay().note = el.value;
    saveState();
    updateSaveStatus();
  } else if (el.matches('[data-input="note-draft"]')) {
    ui.noteDraft = el.value;
  }
});

app.addEventListener('change', async (event) => {
  const el = event.target;
  if (el.matches('[data-input="date-select"]')) {
    setSelectedDay(el.value);
    return;
  }
  if (el.matches('[data-input="water-goal"]')) {
    const value = Number(el.value);
    state.waterGoal = clamp(Number.isFinite(value) && el.value !== '' ? Math.round(value) : DEFAULT_WATER_GOAL, 1, 16);
    saveState();
    updateSaveStatus();
    render({ focus: '[data-input="water-goal"]' });
    return;
  }
  if (el.matches('[data-input="budget-limit"]')) {
    const value = Number(el.value);
    state.budget.limit = Number.isFinite(value) && el.value !== '' ? clamp(Math.round(value), 1, 10000000) : DEFAULT_BUDGET_LIMIT;
    saveState();
    updateSaveStatus();
    render({ focus: '[data-input="budget-limit"]' });
    return;
  }
  if (!el.matches('[data-input="import-file"]')) return;

  const file = el.files?.[0];
  if (!file) return;

  const result = await importBackup(file);
  if (result === 'imported') {
    window.alert('Backup restored. All planner data now comes from that file.');
  } else {
    el.value = '';
    if (result === 'invalid') window.alert('That file is not a valid Nightgarden backup.');
    if (result === 'failed') window.alert('Could not show that backup. Your current data was kept.');
  }
});

app.addEventListener('keydown', (event) => {
  if (ui.ritualActive) {
    if (event.key === 'Escape') {
      event.preventDefault();
      leaveRitual();
      return;
    }
    if (event.key === 'Tab') {
      const dialog = app.querySelector('[role="dialog"]');
      const controls = [...dialog.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
      if (controls.length) {
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
  }
  if (event.key !== 'Escape') return;
  if (ui.settingsEdit) {
    const { kind, id } = ui.settingsEdit;
    ui.settingsEdit = null;
    render({
      focus: id
        ? `[data-action="settings-edit"][data-kind="${kind}"][data-id="${CSS.escape(id)}"]`
        : `[data-action="settings-add"][data-kind="${kind}"]`,
    });
  } else if (ui.editingHabit) {
    const id = ui.editingHabit;
    ui.editingHabit = null;
    render({ focus: `[data-action="edit-habit"][data-id="${CSS.escape(id)}"]` });
  } else if (ui.addingHabit) {
    ui.addingHabit = false;
    render({ focus: '[data-action="start-add-habit"]' });
  } else if (ui.addingTask) {
    ui.addingTask = false;
    render({ focus: '[data-action="start-add-task"]' });
  }
});

app.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  const settingsMatch = form.dataset.form?.match(/^settings-(habit|agenda|streak|note|yearGoal|month|branch|list)-(add|edit)$/);
  if (settingsMatch) {
    event.preventDefault();
    handleSettingsForm(settingsMatch[1], form);
    return;
  }

  if (form.dataset.form === 'task') {
    event.preventDefault();
    const input = form.elements.namedItem('title');
    const title = input.value.trim();
    if (!title) {
      input.focus();
      return;
    }
    editSelectedDay().tasks.push({
      id: `task-${Date.now()}`,
      title: title.slice(0, 60),
      detail: '',
      done: false,
    });
    ui.addingTask = false;
    saveAndRender({ focus: '[data-action="start-add-task"]' });
    return;
  }

  if (form.dataset.form === 'habit') {
    event.preventDefault();
    const input = form.elements.namedItem('title');
    const title = input.value.trim();
    if (!title) {
      input.focus();
      return;
    }
    const habit = {
      id: `habit-${Date.now().toString(36)}`,
      title: title.slice(0, 50),
    };
    state.habits.push(habit);
    ui.addingHabit = false;
    saveAndRender({ focus: '[data-action="start-add-habit"]' });
    pulseHabitRow(habit.id);
    return;
  }

  if (form.dataset.form === 'ritual-tomorrow') {
    event.preventDefault();
    const input = form.elements.namedItem('title');
    const title = input.value.trim();
    if (!title) {
      input.focus();
      return;
    }
    const key = tomorrowKey();
    const next = readDay(key);
    if (next.tasks[0]) {
      next.tasks[0].title = title.slice(0, 60);
    } else {
      next.tasks.unshift({ id: `task-${Date.now()}`, title: title.slice(0, 60), detail: '', done: false });
    }
    state.days[key] = next;
    saveAndRender({ focus: '[data-input="tomorrow-first"]' });
    return;
  }

  if (form.dataset.form === 'habit-edit') {
    event.preventDefault();
    const id = form.dataset.id;
    const habit = state.habits.find((item) => item.id === id);
    if (!habit || DEFAULT_HABIT_IDS.has(habit.id)) {
      ui.editingHabit = null;
      saveAndRender({ focus: null });
      return;
    }
    const input = form.elements.namedItem('title');
    const title = input.value.trim();
    if (!title) {
      input.focus();
      return;
    }
    habit.title = title.slice(0, 50);
    ui.editingHabit = null;
    saveAndRender({ focus: `[data-action="edit-habit"][data-id="${CSS.escape(id)}"]` });
    pulseHabitRow(id);
    return;
  }

  if (form.dataset.form === 'expense') {
    event.preventDefault();
    const titleInput = form.elements.namedItem('title');
    const amountInput = form.elements.namedItem('amount');
    const categoryInput = form.elements.namedItem('category');
    const title = titleInput.value.trim();
    const amount = Math.round(Number(amountInput.value) * 100) / 100;
    if (!title) {
      titleInput.focus();
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      amountInput.focus();
      return;
    }
    state.budget.items.unshift({
      id: `expense-${Date.now().toString(36)}`,
      title: title.slice(0, 50),
      amount: clamp(amount, 0.01, 10000000),
      category: BUDGET_CATEGORIES.includes(categoryInput.value) ? categoryInput.value : 'Other',
      month: monthKey(appNow()),
    });
    saveAndRender({ focus: '[data-form="expense"] [name="title"]' });
    return;
  }

  if (form.dataset.form === 'book') {
    event.preventDefault();
    const titleInput = form.elements.namedItem('title');
    const authorInput = form.elements.namedItem('author');
    const title = titleInput.value.trim();
    if (!title) {
      titleInput.focus();
      return;
    }
    state.reading.unshift({
      id: `book-${Date.now().toString(36)}`,
      title: title.slice(0, 80),
      author: authorInput.value.trim().slice(0, 50),
      status: 'to-read',
    });
    saveAndRender({ focus: '[data-form="book"] [name="title"]' });
    return;
  }

  if (form.dataset.form === 'note') {
    event.preventDefault();
    const field = form.elements.namedItem('text');
    const text = field.value.trim();
    if (!text) {
      field.focus();
      return;
    }
    state.notes.unshift({
      id: `note-${Date.now()}`,
      tag: 'Note',
      text: text.slice(0, 400),
      date: shortDate(appNow()),
    });
    ui.noteDraft = '';
    saveAndRender({ focus: null });
  }
});

function refreshAtMidnight() {
  const now = new Date();
  const nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 4);
  if (nextDay <= now) nextDay.setDate(nextDay.getDate() + 1);

  window.setTimeout(() => {
    const today = todayKey();
    if (ui.view === 'today' && renderedDay !== today) {
      if (ui.selectedDay === renderedDay) ui.selectedDay = today;
      ui.addingTask = false;
      ui.addingHabit = false;
      ui.editingHabit = null;
      ui.settingsEdit = null;
      render({ focus: null });
    }
    refreshAtMidnight();
  }, nextDay.getTime() - now.getTime() + 1000);
}

render({ focus: null });
refreshAtMidnight();

// Offline use is registered from the built app only, not in the dev server.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // The app still works online when service workers are not available.
    });
  });
}
