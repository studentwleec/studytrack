/* ============================================================
   StudyTrack — data layer, selectors and date utilities
   ============================================================ */

(() => {
  'use strict';

  const STORAGE_KEY = 'studytrack.demo.v1';
  const DAY_MS = 86400000;

  /* ---------- Date utilities ---------- */

  const pad = (n) => String(n).padStart(2, '0');

  const startOfDay = (date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const endOfDay = (date) => {
    const d = new Date(date);
    d.setHours(23, 59, 59, 999);
    return d;
  };

  const addDays = (date, days) => {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  };

  const addMonths = (date, months) => {
    const d = new Date(date);
    d.setMonth(d.getMonth() + months);
    return d;
  };

  const dayDiff = (from, to) => {
    const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
    const b = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
    return Math.round((b - a) / DAY_MS);
  };

  const startOfWeek = (date, weekStart = 1) => {
    const d = startOfDay(date);
    const diff = (d.getDay() - weekStart + 7) % 7;
    return addDays(d, -diff);
  };

  const endOfWeek = (date, weekStart = 1) =>
    endOfDay(addDays(startOfWeek(date, weekStart), 6));

  const isSameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const localISO = (date) => {
    const d = new Date(date);
    return (
      d.getFullYear() +
      '-' +
      pad(d.getMonth() + 1) +
      '-' +
      pad(d.getDate()) +
      'T' +
      pad(d.getHours()) +
      ':' +
      pad(d.getMinutes()) +
      ':' +
      pad(d.getSeconds())
    );
  };

  const dateInputValue = (date) => {
    const d = new Date(date);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };

  const timeInputValue = (date) => {
    const d = new Date(date);
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  };

  const fmtLong = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const fmtShort = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const fmtMonthYear = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const fmtMonthShort = new Intl.DateTimeFormat('en-US', { month: 'short' });

  const fmtTime = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const formatLong = (date) => fmtLong.format(new Date(date));
  const formatShort = (date) => fmtShort.format(new Date(date));
  const formatMonthYear = (date) => fmtMonthYear.format(new Date(date));
  const formatMonthShort = (date) => fmtMonthShort.format(new Date(date));
  const formatTime = (date) => fmtTime.format(new Date(date));
  const formatMonthDay = (date) =>
    new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(
      new Date(date)
    );

  const formatClock = (time) => {
    const [h, m] = String(time).split(':').map(Number);
    const d = new Date();
    d.setHours(h || 0, m || 0, 0, 0);
    return fmtTime.format(d);
  };

  const formatTimeRange = (start, end) =>
    formatClock(start) + ' – ' + formatClock(end);

  const formatDueExact = (value) => {
    const d = new Date(value);
    return formatShort(d) + ' · ' + formatTime(d);
  };

  const relativeDue = (value, now = new Date()) => {
    const due = new Date(value);
    const diff = dayDiff(now, due);
    if (diff < 0) return 'Overdue by ' + Math.abs(diff) + 'd';
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    if (diff <= 6) return 'In ' + diff + ' days';
    return formatMonthDay(due);
  };

  const dueGroup = (value, now = new Date()) => {
    const diff = dayDiff(now, new Date(value));
    if (diff < 0) return 'Overdue';
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    if (diff <= 7) return 'This week';
    return 'Later';
  };

  const greeting = (now = new Date()) => {
    const h = now.getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const weekStartFor = (state) =>
    state.settings.weekStart === 'sunday' ? 0 : 1;

  const weekdayLabels = (weekStart) => {
    const base = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return Array.from({ length: 7 }, (_, i) => base[(weekStart + i) % 7]);
  };

  /* ---------- Seed data ---------- */

  const courseIcons = ['calculator', 'atom', 'globe', 'languages'];

  const taskTypeMeta = {
    assignment: { label: 'Assignment', icon: 'file-text' },
    homework: { label: 'Homework', icon: 'clipboard-list' },
    exam: { label: 'Exam', icon: 'target' },
    reading: { label: 'Reading', icon: 'book-open' },
    project: { label: 'Project', icon: 'sparkles' },
  };

  const priorityMeta = {
    high: { label: 'High', dot: 'high' },
    medium: { label: 'Medium', dot: 'medium' },
    low: { label: 'Low', dot: 'low' },
  };

  const makeTerm = (now) => {
    const year = now.getFullYear();
    const month = now.getMonth();
    if (month >= 7) {
      return {
        name: 'Fall ' + year,
        start: year + '-08-25',
        end: year + '-12-20',
      };
    }
    if (month >= 5) {
      return {
        name: 'Summer ' + year,
        start: year + '-06-01',
        end: year + '-07-31',
      };
    }
    return {
      name: 'Spring ' + year,
      start: year + '-01-10',
      end: year + '-05-15',
    };
  };

  const seedState = () => {
    const now = new Date();
    const weekStart = startOfWeek(now, 1);
    let counter = 0;
    const newId = (prefix) => prefix + '_' + (++counter).toString(36);

    const at = (offset, h = 23, m = 59) => {
      const d = addDays(startOfDay(now), offset);
      d.setHours(h, m, 0, 0);
      return localISO(d);
    };

    const atDate = (date, h = 23, m = 59) => {
      const d = new Date(date);
      d.setHours(h, m, 0, 0);
      return localISO(d);
    };

    const nowMinus = (hours) => localISO(new Date(now.getTime() - hours * 3600000));

    const term = makeTerm(now);

    const courses = [
      {
        id: 'c_calc',
        name: 'Calculus II',
        code: 'MATH 220',
        instructor: 'Dr. Anika Patel',
        icon: 'calculator',
        meetings: [
          { day: 1, start: '09:00', end: '10:15' },
          { day: 3, start: '09:00', end: '10:15' },
          { day: 5, start: '09:00', end: '09:50' },
        ],
        status: 'active',
        createdAt: at(-60, 9, 0),
      },
      {
        id: 'c_phys',
        name: 'Physics: Mechanics',
        code: 'PHYS 201',
        instructor: 'Prof. Daniel Reyes',
        icon: 'atom',
        meetings: [
          { day: 2, start: '11:00', end: '12:15' },
          { day: 4, start: '11:00', end: '12:15' },
          { day: 4, start: '14:00', end: '16:00' },
        ],
        status: 'active',
        createdAt: at(-60, 9, 0),
      },
      {
        id: 'c_hist',
        name: 'World History',
        code: 'HIST 118',
        instructor: 'Dr. Claire Bennett',
        icon: 'globe',
        meetings: [
          { day: 1, start: '13:30', end: '14:45' },
          { day: 3, start: '13:30', end: '14:45' },
        ],
        status: 'active',
        createdAt: at(-60, 9, 0),
      },
      {
        id: 'c_span',
        name: 'Spanish Conversation',
        code: 'SPAN 102',
        instructor: 'Sra. Lucía Moreno',
        icon: 'languages',
        meetings: [
          { day: 2, start: '10:00', end: '11:15' },
          { day: 4, start: '10:00', end: '11:15' },
        ],
        status: 'active',
        createdAt: at(-60, 9, 0),
      },
    ];

    const tasks = [];
    const addTask = (data) => {
      const task = {
        id: newId('t'),
        courseId: null,
        type: 'assignment',
        priority: 'medium',
        status: 'pending',
        notes: '',
        reminder: '1d',
        estimatedMinutes: 60,
        createdAt: at(-3, 9, 0),
        updatedAt: at(-1, 9, 0),
        completedAt: null,
        exam: null,
        ...data,
      };
      task.updatedAt = task.updatedAt || task.createdAt;
      tasks.push(task);
      return task;
    };

    /* Pending tasks */
    addTask({
      title: 'Physics lab report: pendulum motion',
      courseId: 'c_phys',
      type: 'assignment',
      priority: 'high',
      dueAt: at(0),
      createdAt: at(-3, 8, 30),
      updatedAt: at(-1, 18, 0),
      notes:
        'Include uncertainty analysis and a graph of period versus length. Use the lab template from Thursday.',
      estimatedMinutes: 120,
    });
    addTask({
      title: 'Annotate Chapter 7 primary sources',
      courseId: 'c_hist',
      type: 'reading',
      priority: 'high',
      dueAt: at(-1),
      createdAt: at(-5, 10, 0),
      updatedAt: at(-2, 16, 30),
      notes: 'Focus on the industrial reform debates. Two margin notes per source.',
      estimatedMinutes: 75,
    });
    addTask({
      title: 'Calculus problem set 9',
      courseId: 'c_calc',
      type: 'homework',
      priority: 'medium',
      dueAt: at(1),
      createdAt: at(-2, 14, 0),
      updatedAt: at(-1, 11, 0),
      notes: 'Sections 8.3–8.5. Show all integration steps.',
      estimatedMinutes: 90,
    });
    addTask({
      title: 'History essay outline',
      courseId: 'c_hist',
      type: 'assignment',
      priority: 'high',
      dueAt: at(2),
      createdAt: at(-4, 9, 0),
      updatedAt: at(-1, 9, 15),
      notes: 'Thesis, three body paragraphs, and two counterarguments.',
      estimatedMinutes: 60,
    });
    addTask({
      title: 'Spanish oral presentation script',
      courseId: 'c_span',
      type: 'project',
      priority: 'medium',
      dueAt: at(3, 18, 0),
      createdAt: at(-4, 12, 0),
      updatedAt: at(-2, 12, 0),
      notes: 'Five minutes on a cultural tradition. Include three new vocabulary words.',
      estimatedMinutes: 45,
    });
    addTask({
      title: 'Calculus II midterm',
      courseId: 'c_calc',
      type: 'exam',
      priority: 'high',
      dueAt: at(5, 10, 0),
      createdAt: at(-14, 9, 0),
      updatedAt: at(-1, 20, 0),
      notes: 'Bring a scientific calculator and one double-sided formula sheet.',
      estimatedMinutes: 120,
      exam: {
        location: 'Tech Hall 210',
        duration: 90,
        topics: [
          { id: 'tp_1', title: 'Integration by parts', done: true },
          { id: 'tp_2', title: 'Improper integrals', done: false },
          { id: 'tp_3', title: 'Sequences and series', done: false },
          { id: 'tp_4', title: 'Taylor polynomials', done: false },
        ],
      },
    });
    addTask({
      title: 'World History reading: Industrial Revolution',
      courseId: 'c_hist',
      type: 'reading',
      priority: 'low',
      dueAt: at(6),
      createdAt: at(-2, 18, 0),
      updatedAt: at(-2, 18, 0),
      notes: 'Chapter 12, pages 310–348.',
      estimatedMinutes: 50,
    });
    addTask({
      title: 'Physics problem set 6',
      courseId: 'c_phys',
      type: 'homework',
      priority: 'medium',
      dueAt: at(8),
      createdAt: at(-2, 10, 0),
      updatedAt: at(-2, 10, 0),
      notes: 'Rotational dynamics, problems 4–12.',
      estimatedMinutes: 80,
    });
    addTask({
      title: 'Spanish vocabulary review',
      courseId: 'c_span',
      type: 'homework',
      priority: 'low',
      dueAt: at(9, 9, 0),
      createdAt: at(-1, 8, 0),
      updatedAt: at(-1, 8, 0),
      notes: 'Units 4–5 on the shared flashcard deck.',
      estimatedMinutes: 30,
    });
    addTask({
      title: 'Physics midterm study guide',
      courseId: 'c_phys',
      type: 'assignment',
      priority: 'high',
      dueAt: at(4),
      createdAt: at(-3, 15, 0),
      updatedAt: at(-1, 15, 0),
      notes: 'One page of formulas and three worked examples.',
      estimatedMinutes: 90,
    });
    addTask({
      title: 'Review Calculus lecture notes',
      courseId: 'c_calc',
      type: 'reading',
      priority: 'low',
      dueAt: at(10),
      createdAt: at(-1, 19, 0),
      updatedAt: at(-1, 19, 0),
      notes: 'Sections 8.1–8.4, highlight unclear proofs.',
      estimatedMinutes: 40,
    });
    addTask({
      title: 'Group project proposal: oral history',
      courseId: 'c_hist',
      type: 'project',
      priority: 'medium',
      dueAt: at(12),
      createdAt: at(-1, 17, 0),
      updatedAt: at(-1, 17, 0),
      notes: 'Agree on interview subject and split the research questions.',
      estimatedMinutes: 60,
    });
    addTask({
      title: 'Spanish journal entry',
      courseId: 'c_span',
      type: 'homework',
      priority: 'low',
      dueAt: at(7),
      createdAt: at(-2, 9, 0),
      updatedAt: at(-2, 9, 0),
      notes: 'At least 150 words about the week.',
      estimatedMinutes: 25,
    });
    addTask({
      title: 'Physics pre-lab reading',
      courseId: 'c_phys',
      type: 'reading',
      priority: 'medium',
      dueAt: at(-2),
      createdAt: at(-6, 9, 0),
      updatedAt: at(-2, 8, 0),
      notes: 'Read the pendulum experiment handout before Thursday lab.',
      estimatedMinutes: 30,
    });

    /* Completed tasks — current week, past days */
    const completedTitles = [
      ['Calculus problem set 8', 'c_calc', 'homework', 'medium'],
      ['Spanish listening practice', 'c_span', 'homework', 'low'],
      ['Physics pre-lab quiz', 'c_phys', 'homework', 'medium'],
      ['History discussion post', 'c_hist', 'assignment', 'medium'],
      ['Vocabulary flashcards', 'c_span', 'reading', 'low'],
      ['Lecture notes review', 'c_calc', 'reading', 'low'],
      ['Lab data cleanup', 'c_phys', 'assignment', 'medium'],
      ['Essay source scan', 'c_hist', 'reading', 'low'],
    ];

    let poolIndex = 0;
    for (let i = 0; i < 7; i++) {
      const day = addDays(weekStart, i);
      if (startOfDay(day) > startOfDay(now)) break;
      const count = i === 0 ? 2 : 1;
      for (let j = 0; j < count; j++) {
        const item = completedTitles[poolIndex % completedTitles.length];
        poolIndex++;
        const completedDate = isSameDay(day, now)
          ? new Date(now.getTime() - (j + 1) * 3600000)
          : (() => {
              const d = new Date(day);
              d.setHours(9 + j * 3, 15, 0, 0);
              return d;
            })();
        const dueDate = new Date(day);
        dueDate.setHours(23, 59, 0, 0);
        addTask({
          title: item[0],
          courseId: item[1],
          type: item[2],
          priority: item[3],
          status: 'completed',
          dueAt: localISO(dueDate),
          createdAt: atDate(addDays(day, -3), 9, 0),
          updatedAt: localISO(completedDate),
          completedAt: localISO(completedDate),
          notes: '',
          estimatedMinutes: 45,
        });
      }
    }

    /* Completed tasks — previous weeks */
    for (let i = 0; i < 9; i++) {
      const item = completedTitles[(poolIndex + i) % completedTitles.length];
      const day = addDays(weekStart, i < 5 ? -7 + i : -14 + (i - 5));
      const d = new Date(day);
      d.setHours(10 + (i % 4), 20, 0, 0);
      const dueDate = new Date(day);
      dueDate.setHours(23, 59, 0, 0);
      addTask({
        title: item[0],
        courseId: item[1],
        type: item[2],
        priority: item[3],
        status: 'completed',
        dueAt: localISO(dueDate),
        createdAt: atDate(addDays(day, -4), 9, 0),
        updatedAt: localISO(d),
        completedAt: localISO(d),
        notes: '',
        estimatedMinutes: 45,
      });
    }

    const user = {
      firstName: 'Maya',
      lastName: 'Chen',
      name: 'Maya Chen',
      initials: 'MC',
      email: 'maya.chen@northwestern.edu',
      institution: 'Northwestern University',
      level: 'University',
    };

    return {
      version: 1,
      user,
      term,
      courses,
      tasks,
      settings: {
        theme: 'system',
        defaultReminder: '1d',
        weekStart: 'monday',
        focusMinutes: 25,
        notifications: {
          dueSoon: true,
          overdue: true,
          weeklySummary: true,
          email: false,
        },
      },
      notificationsRead: [],
      meta: {
        seededAt: new Date().toISOString(),
      },
    };
  };

  /* ---------- Storage ---------- */

  const defaultSettings = {
    theme: 'system',
    defaultReminder: '1d',
    weekStart: 'monday',
    focusMinutes: 25,
    notifications: {
      dueSoon: true,
      overdue: true,
      weeklySummary: true,
      email: false,
    },
  };

  const normalizeState = (state) => {
    const s = state || {};
    s.user = Object.assign(
      {
        firstName: 'Maya',
        lastName: 'Chen',
        name: 'Maya Chen',
        initials: 'MC',
        email: 'maya.chen@northwestern.edu',
        institution: 'Northwestern University',
        level: 'University',
      },
      s.user || {}
    );
    s.settings = Object.assign({}, defaultSettings, s.settings || {});
    s.settings.notifications = Object.assign(
      {},
      defaultSettings.notifications,
      (s.settings && s.settings.notifications) || {}
    );
    s.courses = Array.isArray(s.courses) ? s.courses : [];
    s.tasks = Array.isArray(s.tasks) ? s.tasks : [];
    s.notificationsRead = Array.isArray(s.notificationsRead)
      ? s.notificationsRead
      : [];
    s.term = s.term || makeTerm(new Date());
    return s;
  };

  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = seedState();
        saveState(seeded);
        return seeded;
      }
      return normalizeState(JSON.parse(raw));
    } catch (error) {
      console.warn('StudyTrack could not load saved data. Starting fresh.', error);
      const seeded = seedState();
      saveState(seeded);
      return seeded;
    }
  };

  const saveState = (state) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('StudyTrack could not save data.', error);
    }
  };

  const resetState = () => {
    const seeded = seedState();
    saveState(seeded);
    return seeded;
  };

  /* ---------- Selectors ---------- */

  const courseById = (state, id) =>
    state.courses.find((course) => course.id === id) || null;

  const taskById = (state, id) =>
    state.tasks.find((task) => task.id === id) || null;

  const isOverdue = (task, now = new Date()) =>
    task.status === 'pending' && new Date(task.dueAt).getTime() < now.getTime();

  const taskStatus = (task, now = new Date()) => {
    if (task.status === 'completed') return 'completed';
    return isOverdue(task, now) ? 'overdue' : 'pending';
  };

  const pendingTasks = (state) =>
    state.tasks.filter((task) => task.status === 'pending');

  const completedTasks = (state) =>
    state.tasks.filter((task) => task.status === 'completed');

  const sortByDue = (a, b) => new Date(a.dueAt) - new Date(b.dueAt);

  const getStats = (state, now = new Date()) => {
    const pending = pendingTasks(state);
    const ws = weekStartFor(state);
    const weekStart = startOfWeek(now, ws);
    const weekEnd = endOfWeek(now, ws);
    const dueThisWeek = pending.filter((task) => {
      const due = new Date(task.dueAt);
      return due >= weekStart && due <= weekEnd;
    });
    const completedThisWeek = completedTasks(state).filter((task) => {
      if (!task.completedAt) return false;
      const completed = new Date(task.completedAt);
      return completed >= weekStart && completed <= weekEnd;
    }).length;
    return {
      active: pending.length,
      dueThisWeek: dueThisWeek.length,
      completed: completedTasks(state).length,
      overdue: pending.filter((task) => isOverdue(task, now)).length,
      completedThisWeek,
      weekStart,
      weekEnd,
    };
  };

  const getCompletedOnDay = (tasks, day) =>
    tasks.filter(
      (task) => task.completedAt && isSameDay(new Date(task.completedAt), day)
    ).length;

  const getWeeklyData = (state, now = new Date()) => {
    const ws = weekStartFor(state);
    const start = startOfWeek(now, ws);
    const labels = weekdayLabels(ws);
    const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
    const values = days.map((day) => getCompletedOnDay(state.tasks, day));
    const completed = values.reduce((sum, n) => sum + n, 0);
    const pendingDue = pendingTasks(state).filter((task) => {
      const due = new Date(task.dueAt);
      return due >= start && due <= endOfWeek(now, ws);
    }).length;
    const total = completed + pendingDue;
    return {
      start,
      days,
      labels,
      values,
      completed,
      total,
      percent: total ? Math.round((completed / total) * 100) : 0,
      streak: getStreak(state.tasks, now),
      todayIndex: dayDiff(start, now),
    };
  };

  const getStreak = (tasks, now = new Date()) => {
    const dates = new Set(
      tasks
        .filter((task) => task.completedAt)
        .map((task) => dateInputValue(new Date(task.completedAt)))
    );
    let cursor = startOfDay(now);
    if (!dates.has(dateInputValue(cursor))) {
      cursor = addDays(cursor, -1);
    }
    let count = 0;
    while (dates.has(dateInputValue(cursor)) && count < 365) {
      count += 1;
      cursor = addDays(cursor, -1);
    }
    return count;
  };

  const getCourseStats = (state, courseId, now = new Date()) => {
    const tasks = state.tasks.filter((task) => task.courseId === courseId);
    const completed = tasks.filter((task) => task.status === 'completed').length;
    const pending = tasks.filter((task) => task.status === 'pending');
    const overdue = pending.filter((task) => isOverdue(task, now)).length;
    const nextTask = pending.sort(sortByDue)[0] || null;
    return {
      total: tasks.length,
      completed,
      pending: pending.length,
      overdue,
      nextTask,
      progress: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
    };
  };

  const getUpcomingDeadlines = (state, limit = 5, now = new Date()) =>
    pendingTasks(state)
      .slice()
      .sort(sortByDue)
      .slice(0, limit);

  const getRecentTasks = (state, limit = 5) =>
    state.tasks
      .slice()
      .sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt) -
          new Date(a.updatedAt || a.createdAt)
      )
      .slice(0, limit);

  const getTaskCounts = (state, now = new Date()) => {
    const pending = pendingTasks(state);
    const today = startOfDay(now);
    return {
      today: pending.filter((task) => {
        const due = startOfDay(new Date(task.dueAt));
        return due.getTime() <= today.getTime();
      }).length,
      upcoming: pending.filter((task) => {
        const due = new Date(task.dueAt);
        const todayEnd = endOfDay(now);
        return due > todayEnd && due <= endOfDay(addDays(todayEnd, 7));
      }).length,
      all: pending.length,
      completed: completedTasks(state).length,
      exams: state.tasks.filter((task) => task.type === 'exam').length,
      overdue: pending.filter((task) => isOverdue(task, now)).length,
    };
  };

  const getMeetingSlots = (course) =>
    (course.meetings || [])
      .slice()
      .sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));

  const getMeetingsForDate = (state, date) => {
    const day = new Date(date).getDay();
    return state.courses
      .filter((course) => course.status === 'active')
      .flatMap((course) =>
        getMeetingSlots(course)
          .filter((meeting) => Number(meeting.day) === day)
          .map((meeting) => ({ course, meeting }))
      )
      .sort((a, b) => a.meeting.start.localeCompare(b.meeting.start));
  };

  const getCourseWorkload = (state, now = new Date()) =>
    state.courses
      .filter((course) => course.status === 'active')
      .map((course) => {
        const stats = getCourseStats(state, course.id, now);
        return {
          course,
          pending: stats.pending,
          completed: stats.completed,
          total: stats.total,
          progress: stats.progress,
          overdue: stats.overdue,
        };
      })
      .sort((a, b) => b.pending - a.pending || b.total - a.total);

  const getRangeChart = (state, range = 'week', now = new Date()) => {
    const ws = weekStartFor(state);
    if (range === 'month') {
      const currentStart = startOfWeek(now, ws);
      const buckets = [];
      for (let i = 3; i >= 0; i--) {
        const start = addDays(currentStart, -7 * i);
        const end = endOfDay(addDays(start, 6));
        const value = state.tasks.filter((task) => {
          if (!task.completedAt) return false;
          const d = new Date(task.completedAt);
          return d >= start && d <= end;
        }).length;
        buckets.push({
          label: formatMonthDay(start),
          value,
          caption: 'Week of ' + formatMonthDay(start),
        });
      }
      return { labels: buckets.map((b) => b.label), values: buckets.map((b) => b.value), caption: 'Last 4 weeks' };
    }
    if (range === 'term') {
      const start = new Date(state.term.start + 'T00:00:00');
      const buckets = [];
      let cursor = new Date(start.getFullYear(), start.getMonth(), 1);
      const endMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      let guard = 0;
      while (cursor <= endMonth && guard < 12) {
        const monthStart = new Date(cursor);
        const monthEnd = endOfDay(addMonths(cursor, 1) - 1);
        const value = state.tasks.filter((task) => {
          if (!task.completedAt) return false;
          const d = new Date(task.completedAt);
          return d >= monthStart && d <= monthEnd;
        }).length;
        buckets.push({
          label: formatMonthShort(monthStart),
          value,
          caption: formatMonthYear(monthStart),
        });
        cursor = addMonths(cursor, 1);
        guard += 1;
      }
      if (!buckets.length) {
        buckets.push({
          label: formatMonthShort(now),
          value: getCompletedOnDay(state.tasks, now),
          caption: formatMonthYear(now),
        });
      }
      return {
        labels: buckets.map((b) => b.label),
        values: buckets.map((b) => b.value),
        caption: 'Since ' + formatMonthShort(start),
      };
    }
    const weekly = getWeeklyData(state, now);
    return {
      labels: weekly.labels,
      values: weekly.values,
      caption: 'This week',
    };
  };

  const getProgressStats = (state, range = 'week', now = new Date()) => {
    const all = state.tasks;
    const completed = all.filter((task) => task.status === 'completed');
    const pending = all.filter((task) => task.status === 'pending');
    const onTime = completed.filter(
      (task) =>
        task.completedAt &&
        new Date(task.completedAt).getTime() <= new Date(task.dueAt).getTime()
    ).length;
    const total = all.length;
    const completionRate = total ? Math.round((completed.length / total) * 100) : 0;
    const onTimeRate = completed.length
      ? Math.round((onTime / completed.length) * 100)
      : 0;
    const overdue = pending.filter((task) => isOverdue(task, now)).length;
    const streak = getStreak(all, now);

    const byWeekday = {};
    completed.forEach((task) => {
      if (!task.completedAt) return;
      const key = new Date(task.completedAt).getDay();
      byWeekday[key] = (byWeekday[key] || 0) + 1;
    });
    const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let bestDay = '—';
    let bestCount = 0;
    Object.entries(byWeekday).forEach(([day, count]) => {
      if (count > bestCount) {
        bestCount = count;
        bestDay = weekdayNames[Number(day)];
      }
    });

    const workload = getCourseWorkload(state, now);
    const attention = workload
      .slice()
      .sort((a, b) => b.overdue - a.overdue || b.pending - a.pending)[0];

    return {
      completed: completed.length,
      pending: pending.length,
      overdue,
      completionRate,
      onTimeRate,
      streak,
      bestDay,
      bestCount,
      attention: attention && (attention.overdue > 0 || attention.pending > 0)
        ? attention
        : null,
      workload,
      chart: getRangeChart(state, range, now),
    };
  };

  const getNotifications = (state, now = new Date()) => {
    const items = [];
    const pending = pendingTasks(state).sort(sortByDue);

    pending.forEach((task) => {
      if (!isOverdue(task, now)) return;
      const course = courseById(state, task.courseId);
      items.push({
        id: 'overdue:' + task.id,
        type: 'overdue',
        tone: 'danger',
        icon: 'triangle-alert',
        title: 'Overdue: ' + task.title,
        description:
          (course ? course.code : 'No course') +
          ' · ' +
          relativeDue(task.dueAt, now),
        taskId: task.id,
      });
    });

    pending.forEach((task) => {
      if (isOverdue(task, now)) return;
      const diff = dayDiff(now, new Date(task.dueAt));
      if (diff < 0 || diff > 1) return;
      const course = courseById(state, task.courseId);
      items.push({
        id: 'due:' + task.id,
        type: 'due',
        tone: 'warning',
        icon: 'clock',
        title: task.title,
        description:
          (course ? course.code : 'No course') +
          ' · ' +
          (diff === 0 ? 'Due today' : 'Due tomorrow'),
        taskId: task.id,
      });
    });

    state.tasks
      .filter((task) => task.type === 'exam' && task.status === 'pending')
      .forEach((task) => {
        const diff = dayDiff(now, new Date(task.dueAt));
        if (diff < 0 || diff > 7) return;
        items.push({
          id: 'exam:' + task.id,
          type: 'exam',
          tone: 'lavender',
          icon: 'target',
          title: 'Exam coming up: ' + task.title,
          description:
            relativeDue(task.dueAt, now) +
            (task.exam && task.exam.location ? ' · ' + task.exam.location : ''),
          taskId: task.id,
        });
      });

    if (state.settings.notifications.weeklySummary) {
      const weekly = getWeeklyData(state, now);
      if (weekly.completed > 0) {
        items.push({
          id: 'summary:' + dateInputValue(now),
          type: 'summary',
          tone: 'success',
          icon: 'sparkles',
          title: 'Your week so far',
          description:
            weekly.completed +
            ' task' +
            (weekly.completed === 1 ? '' : 's') +
            ' completed · ' +
            weekly.percent +
            '% of this week’s workload',
          route: '#/progress?range=week',
        });
      }
    }

    const order = { danger: 0, warning: 1, lavender: 2, success: 3 };
    return items.sort((a, b) => order[a.tone] - order[b.tone]).slice(0, 8);
  };

  const unreadNotifications = (state, now = new Date()) =>
    getNotifications(state, now).filter(
      (item) => !state.notificationsRead.includes(item.id)
    );

  const search = (state, query) => {
    const q = query.trim().toLowerCase();
    if (!q) return { tasks: [], courses: [] };
    return {
      tasks: state.tasks
        .filter(
          (task) =>
            task.title.toLowerCase().includes(q) ||
            (task.notes || '').toLowerCase().includes(q) ||
            (courseById(state, task.courseId)?.name || '').toLowerCase().includes(q)
        )
        .slice(0, 6),
      courses: state.courses
        .filter(
          (course) =>
            course.name.toLowerCase().includes(q) ||
            course.code.toLowerCase().includes(q) ||
            course.instructor.toLowerCase().includes(q)
        )
        .slice(0, 4),
    };
  };

  const uid = (prefix = 'id') =>
    prefix +
    '_' +
    Date.now().toString(36) +
    '_' +
    Math.random().toString(36).slice(2, 7);

  window.STData = {
    STORAGE_KEY,
    DateUtil: {
      startOfDay,
      endOfDay,
      addDays,
      addMonths,
      dayDiff,
      startOfWeek,
      endOfWeek,
      isSameDay,
      localISO,
      dateInputValue,
      timeInputValue,
      formatLong,
      formatShort,
      formatMonthYear,
      formatMonthShort,
      formatTime,
      formatMonthDay,
      formatClock,
      formatTimeRange,
      formatDueExact,
      relativeDue,
      dueGroup,
      greeting,
      weekdayLabels,
      weekStartFor,
    },
    taskTypeMeta,
    priorityMeta,
    courseIcons,
    seedState,
    loadState,
    saveState,
    resetState,
    courseById,
    taskById,
    isOverdue,
    taskStatus,
    pendingTasks,
    completedTasks,
    getStats,
    getWeeklyData,
    getStreak,
    getCourseStats,
    getUpcomingDeadlines,
    getRecentTasks,
    getTaskCounts,
    getMeetingSlots,
    getMeetingsForDate,
    getCourseWorkload,
    getRangeChart,
    getProgressStats,
    getNotifications,
    unreadNotifications,
    search,
    uid,
  };
})();
