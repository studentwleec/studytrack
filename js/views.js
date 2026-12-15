/* ============================================================
   StudyTrack — views
   ============================================================ */

(() => {
  'use strict';

  const D = window.STData;
  const U = window.UI;
  const { esc, icon } = U;
  const dt = D.DateUtil;

  const courseOf = (state, task) =>
    state.courses.find((course) => course.id === task.courseId) || null;

  const typeMeta = (task) =>
    D.taskTypeMeta[task.type] || D.taskTypeMeta.assignment;

  const priorityBadge = (priority) => {
    const meta = D.priorityMeta[priority] || D.priorityMeta.medium;
    return (
      '<span class="badge badge--' +
      esc(priority) +
      '"><span class="dot dot--' +
      esc(priority) +
      '"></span>' +
      esc(meta.label) +
      '</span>'
    );
  };

  const statusBadge = (task, now = new Date(), includePending = false) => {
    const status = D.taskStatus(task, now);
    if (status === 'completed') {
      return (
        '<span class="badge badge--completed">' +
        icon('circle-check', 12) +
        'Completed</span>'
      );
    }
    if (status === 'overdue') {
      return (
        '<span class="badge badge--overdue">' +
        icon('triangle-alert', 12) +
        'Overdue</span>'
      );
    }
    if (includePending) {
      return (
        '<span class="badge badge--pending">' +
        icon('clock', 12) +
        'Pending</span>'
      );
    }
    return '';
  };

  const courseGlyph = (course, size = 16) =>
    icon(course && course.icon ? course.icon : 'book-open', size);

  const courseTile = (course, size = 'md') => {
    const cls = size === 'lg' ? 'course-tile course-tile--lg' : 'course-tile';
    return (
      '<span class="' +
      cls +
      '" aria-hidden="true">' +
      courseGlyph(course, size === 'lg' ? 22 : 18) +
      '</span>'
    );
  };

  const dateTile = (date, tone = '') => {
    const d = new Date(date);
    const month = new Intl.DateTimeFormat('en-US', { month: 'short' })
      .format(d)
      .toUpperCase();
    return (
      '<span class="date-tile ' +
      (tone ? 'date-tile--' + esc(tone) : '') +
      '"><span class="date-tile__month">' +
      esc(month) +
      '</span><span class="date-tile__day">' +
      d.getDate() +
      '</span></span>'
    );
  };

  const emptyState = ({ iconName = 'inbox', title, description, action = '' }) =>
    '<div class="empty-state">' +
    '<span class="empty-state__icon">' +
    icon(iconName, 24) +
    '</span>' +
    '<h3 class="empty-state__title">' +
    esc(title) +
    '</h3>' +
    '<p class="empty-state__description">' +
    esc(description) +
    '</p>' +
    (action ? '<div class="empty-state__action">' + action + '</div>' : '') +
    '</div>';

  const pageHeader = ({ eyebrow = '', title, subtitle = '', actions = '' }) =>
    '<header class="page-header">' +
    '<div class="page-header__main">' +
    (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + '</p>' : '') +
    '<h1 class="page-title">' +
    esc(title) +
    '</h1>' +
    (subtitle
      ? '<p class="page-subtitle">' + esc(subtitle) + '</p>'
      : '') +
    '</div>' +
    (actions ? '<div class="page-actions">' + actions + '</div>' : '') +
    '</header>';

  const taskRow = (state, task, options = {}) => {
    const { compact = false, now = new Date() } = options;
    const course = courseOf(state, task);
    const completed = task.status === 'completed';
    const overdue = D.isOverdue(task, now);
    const dateLabel = completed
      ? 'Completed ' + dt.formatMonthDay(task.completedAt)
      : dt.relativeDue(task.dueAt, now);
    const type = typeMeta(task);
    const searchText = [
      task.title,
      course ? course.name + ' ' + course.code : '',
      type.label,
      task.notes || '',
    ]
      .join(' ')
      .toLowerCase();

    return (
      '<div class="task-row' +
      (completed ? ' is-completed' : '') +
      (compact ? ' task-row--compact' : '') +
      '" data-task-row data-search="' +
      esc(searchText) +
      '">' +
      '<button class="task-check' +
      (completed ? ' is-checked' : '') +
      '" type="button" role="checkbox" aria-checked="' +
      (completed ? 'true' : 'false') +
      '" aria-label="' +
      esc((completed ? 'Reopen ' : 'Complete ') + task.title) +
      '" data-action="toggle-task" data-id="' +
      esc(task.id) +
      '">' +
      icon('check', 12) +
      '</button>' +
      '<button class="task-row__main" type="button" data-action="open-task" data-id="' +
      esc(task.id) +
      '">' +
      '<span class="task-row__title">' +
      esc(task.title) +
      '</span>' +
      '<span class="task-row__meta">' +
      '<span class="meta-course">' +
      (course ? courseGlyph(course, 14) : icon('book-open', 14)) +
      '<span>' +
      esc(course ? course.code : 'No course') +
      '</span></span>' +
      '<span class="meta-dot">·</span>' +
      '<span>' +
      esc(type.label) +
      '</span>' +
      '<span class="meta-dot">·</span>' +
      '<span title="' +
      esc(dt.formatDueExact(task.dueAt)) +
      '">' +
      esc(dateLabel) +
      '</span>' +
      '</span>' +
      '</button>' +
      '<div class="task-row__side">' +
      (overdue ? statusBadge(task, now) : '') +
      (completed ? '' : priorityBadge(task.priority)) +
      '<button class="icon-btn icon-btn--sm task-row__menu" type="button" aria-label="Task actions" data-action="task-menu" data-id="' +
      esc(task.id) +
      '">' +
      icon('ellipsis', 18) +
      '</button>' +
      '</div>' +
      '</div>'
    );
  };

  const deadlineRow = (state, task, now = new Date()) => {
    const course = courseOf(state, task);
    const overdue = D.isOverdue(task, now);
    return (
      '<button class="deadline-row" type="button" data-action="open-task" data-id="' +
      esc(task.id) +
      '">' +
      dateTile(task.dueAt, overdue ? 'danger' : '') +
      '<span class="deadline-row__body">' +
      '<span class="deadline-row__title">' +
      esc(task.title) +
      '</span>' +
      '<span class="deadline-row__meta">' +
      esc(course ? course.code : 'No course') +
      ' · ' +
      esc(typeMeta(task).label) +
      '</span>' +
      '</span>' +
      '<span class="deadline-row__side">' +
      '<span class="deadline-row__due">' +
      esc(dt.relativeDue(task.dueAt, now)) +
      '</span>' +
      (overdue ? statusBadge(task, now) : '') +
      '</span>' +
      '</button>'
    );
  };

  const statCard = ({ href, tone, iconName, label, value, meta }) =>
    '<a class="stat-card" href="' +
    esc(href) +
    '">' +
    '<span class="stat-card__top">' +
    '<span class="stat-card__icon stat-card__icon--' +
    esc(tone) +
    '">' +
    icon(iconName, 20) +
    '</span>' +
    '<span class="stat-card__arrow">' +
    icon('arrow-up-right', 16) +
    '</span>' +
    '</span>' +
    '<span class="stat-card__value">' +
    esc(value) +
    '</span>' +
    '<span class="stat-card__label">' +
    esc(label) +
    '</span>' +
    '<span class="stat-card__meta">' +
    esc(meta) +
    '</span>' +
    '</a>';

  const barChart = ({
    labels,
    values,
    todayIndex = -1,
    height = 144,
    showValues = false,
    caption = '',
  }) => {
    const max = Math.max.apply(null, values.concat([1]));
    const accessible = labels
      .map((label, index) => label + ': ' + (values[index] || 0))
      .join(', ');
    return (
      '<div class="bar-chart" style="--chart-height:' +
      Number(height) +
      'px" role="img" aria-label="' +
      esc(caption + '. ' + accessible) +
      '">' +
      labels
        .map((label, index) => {
          const value = values[index] || 0;
          const pct = max ? Math.round((value / max) * 100) : 0;
          return (
            '<div class="bar-col' +
            (index === todayIndex ? ' is-today' : '') +
            (value === 0 ? ' is-empty' : '') +
            '" title="' +
            esc(label + ': ' + value) +
            '">' +
            '<div class="bar-col__plot">' +
            (showValues
              ? '<span class="bar-col__value">' + value + '</span>'
              : '') +
            '<div class="bar-col__track">' +
            '<div class="bar-col__fill" style="height:' +
            (value ? Math.max(pct, 4) : 0) +
            '%"></div>' +
            '</div>' +
            '</div>' +
            '<span class="bar-col__label">' +
            esc(label) +
            '</span>' +
            '</div>'
          );
        })
        .join('') +
      '</div>' +
      '<table class="sr-only"><caption>' +
      esc(caption) +
      '</caption><thead><tr><th>Period</th><th>Completed</th></tr></thead><tbody>' +
      labels
        .map(
          (label, index) =>
            '<tr><td>' +
            esc(label) +
            '</td><td>' +
            (values[index] || 0) +
            '</td></tr>'
        )
        .join('') +
      '</tbody></table>'
    );
  };

  const courseCard = (state, course, now = new Date()) => {
    const stats = D.getCourseStats(state, course.id, now);
    const next = stats.nextTask;
    const archived = course.status === 'archived';
    return (
      '<article class="course-card' +
      (archived ? ' is-archived' : '') +
      '">' +
      '<a class="course-card__main" href="#/courses/' +
      esc(course.id) +
      '">' +
      '<span class="course-card__head">' +
      courseTile(course) +
      '<span class="course-card__title-wrap">' +
      '<span class="course-card__title">' +
      esc(course.name) +
      '</span>' +
      '<span class="course-card__code">' +
      esc(course.code) +
      ' · ' +
      esc(course.instructor) +
      '</span>' +
      '</span>' +
      '</span>' +
      '<span class="course-card__meta">' +
      '<span>' +
      stats.pending +
      ' open</span>' +
      '<span class="meta-dot">·</span>' +
      '<span>' +
      stats.completed +
      ' completed</span>' +
      '</span>' +
      '<span class="course-card__next">' +
      icon('calendar-clock', 14) +
      (next
        ? '<span>' +
          (D.isOverdue(next, now)
            ? 'Overdue by ' + Math.abs(dt.dayDiff(now, new Date(next.dueAt))) + 'd'
            : 'Next ' + esc(dt.relativeDue(next.dueAt, now))) +
          '</span>'
        : '<span>No open tasks</span>') +
      '</span>' +
      '<span class="progress-line" aria-label="' +
      stats.progress +
      '% of tasks completed">' +
      '<span class="progress-line__fill" style="width:' +
      stats.progress +
      '%"></span></span>' +
      '<span class="course-card__progress-label">' +
      stats.progress +
      '% complete</span>' +
      '</a>' +
      '<button class="icon-btn icon-btn--sm course-card__menu" type="button" aria-label="Course actions" data-action="course-menu" data-id="' +
      esc(course.id) +
      '">' +
      icon('ellipsis', 18) +
      '</button>' +
      '</article>'
    );
  };

  const examCard = (state, task, now = new Date()) => {
    const course = courseOf(state, task);
    const completed = task.status === 'completed';
    const topics = task.exam && task.exam.topics ? task.exam.topics : [];
    const done = topics.filter((topic) => topic.done).length;
    const percent = topics.length ? Math.round((done / topics.length) * 100) : 0;
    return (
      '<button class="exam-card' +
      (completed ? ' is-completed' : '') +
      '" type="button" data-action="open-task" data-id="' +
      esc(task.id) +
      '">' +
      '<span class="exam-card__top">' +
      '<span class="exam-card__icon">' +
      icon('target', 20) +
      '</span>' +
      '<span class="exam-card__countdown">' +
      esc(dt.relativeDue(task.dueAt, now)) +
      '</span>' +
      '</span>' +
      '<span class="exam-card__title">' +
      esc(task.title) +
      '</span>' +
      '<span class="exam-card__meta">' +
      esc(course ? course.code : 'No course') +
      ' · ' +
      esc(dt.formatDueExact(task.dueAt)) +
      '</span>' +
      '<span class="exam-card__meta">' +
      (task.exam && task.exam.location
        ? icon('map-pin', 14) + esc(task.exam.location)
        : 'Location not set') +
      '</span>' +
      (topics.length
        ? '<span class="exam-card__topics"><span class="progress-line"><span class="progress-line__fill" style="width:' +
          percent +
          '%"></span></span><span class="exam-card__topics-label">' +
          done +
          ' of ' +
          topics.length +
          ' topics reviewed</span></span>'
        : '<span class="exam-card__topics-label">No topic checklist yet</span>') +
      '</button>'
    );
  };

  /* ---------- Overview ---------- */

  const renderOverview = (state) => {
    const now = new Date();
    const stats = D.getStats(state, now);
    const weekly = D.getWeeklyData(state, now);
    const upcoming = D.getUpcomingDeadlines(state, 5, now);
    const recent = D.getRecentTasks(state, 5);
    const firstName = state.user.firstName || state.user.name.split(' ')[0];

    const statCards =
      statCard({
        href: '#/tasks?view=all',
        tone: 'lavender',
        iconName: 'list-checks',
        label: 'Active tasks',
        value: String(stats.active),
        meta:
          stats.overdue > 0
            ? stats.overdue + ' overdue'
            : 'Everything is on track',
      }) +
      statCard({
        href: '#/tasks?view=upcoming',
        tone: 'warning',
        iconName: 'calendar-clock',
        label: 'Due this week',
        value: String(stats.dueThisWeek),
        meta: 'This week',
      }) +
      statCard({
        href: '#/tasks?view=completed',
        tone: 'success',
        iconName: 'circle-check',
        label: 'Completed',
        value: String(stats.completed),
        meta:
          stats.completedThisWeek > 0
            ? '+' + stats.completedThisWeek + ' this week'
            : 'Build your streak',
      }) +
      statCard({
        href: '#/tasks?view=today',
        tone: 'danger',
        iconName: 'triangle-alert',
        label: 'Overdue',
        value: String(stats.overdue),
        meta:
          stats.overdue > 0 ? 'Needs attention' : 'All caught up',
      });

    const deadlines = upcoming.length
      ? upcoming.map((task) => deadlineRow(state, task, now)).join('')
      : emptyState({
          iconName: 'calendar-days',
          title: 'Nothing due this week',
          description:
            'Enjoy the space — or get ahead on next week’s assignments.',
          action:
            '<button class="btn btn--secondary btn--sm" type="button" data-action="new-task">' +
            icon('plus', 16) +
            'Add task</button>',
        });

    const recentHtml = recent.length
      ? recent.map((task) => taskRow(state, task, { compact: true, now })).join('')
      : emptyState({
          iconName: 'inbox',
          title: 'No tasks yet',
          description: 'Add your first assignment to start tracking your week.',
          action:
            '<button class="btn btn--primary btn--sm" type="button" data-action="new-task">' +
            icon('plus', 16) +
            'New task</button>',
        });

    return (
      '<div class="page page--overview">' +
      '<header class="page-header page-header--welcome">' +
      '<div class="page-header__main">' +
      '<p class="eyebrow">' +
      esc(dt.formatLong(now)) +
      '</p>' +
      '<h1 class="page-title">' +
      esc(dt.greeting(now) + ', ' + firstName) +
      '</h1>' +
      '<p class="page-subtitle">Here’s what needs your attention today.</p>' +
      '</div>' +
      '<div class="page-actions">' +
      '<button class="btn btn--secondary" type="button" data-action="new-task" data-type="exam">' +
      icon('target', 16) +
      'Add exam</button>' +
      '<button class="btn btn--primary" type="button" data-action="new-task">' +
      icon('plus', 16) +
      'New task</button>' +
      '</div>' +
      '</header>' +
      '<section class="stat-grid" aria-label="Overview statistics">' +
      statCards +
      '</section>' +
      '<div class="dash-grid">' +
      '<div class="dash-column">' +
      '<section class="card">' +
      '<header class="card__header">' +
      '<div><h2 class="card__title">Upcoming deadlines</h2><p class="card__desc">The next five dates on your calendar.</p></div>' +
      '<a class="text-link" href="#/tasks?view=all">View all' +
      icon('arrow-right', 16) +
      '</a>' +
      '</header>' +
      '<div class="deadline-list">' +
      deadlines +
      '</div>' +
      '</section>' +
      '<section class="card">' +
      '<header class="card__header">' +
      '<div><h2 class="card__title">Recent tasks</h2><p class="card__desc">Recently created or updated.</p></div>' +
      '<a class="text-link" href="#/tasks?view=all">View all' +
      icon('arrow-right', 16) +
      '</a>' +
      '</header>' +
      '<div class="task-list task-list--compact">' +
      recentHtml +
      '</div>' +
      '</section>' +
      '</div>' +
      '<div class="dash-column">' +
      '<section class="card card--progress">' +
      '<header class="card__header">' +
      '<div><h2 class="card__title">Weekly progress</h2><p class="card__desc">' +
      esc(weekly.percent + '% of this week’s workload') +
      '</p></div>' +
      '<a class="icon-btn icon-btn--sm" href="#/progress" aria-label="Open progress">' +
      icon('arrow-up-right', 18) +
      '</a>' +
      '</header>' +
      '<div class="weekly-summary">' +
      '<span class="weekly-summary__value">' +
      weekly.completed +
      ' of ' +
      weekly.total +
      '</span>' +
      '<span class="badge badge--completed">' +
      weekly.percent +
      '%</span>' +
      '</div>' +
      barChart({
        labels: weekly.labels,
        values: weekly.values,
        todayIndex: weekly.todayIndex,
        height: 128,
        caption: 'Tasks completed this week',
      }) +
      '<div class="streak-row">' +
      icon('flame', 16) +
      '<span>' +
      (weekly.streak > 1
        ? weekly.streak + '-day streak'
        : 'Complete a task to start a streak') +
      '</span>' +
      '</div>' +
      '</section>' +
      '<section class="card">' +
      '<header class="card__header">' +
      '<div><h2 class="card__title">Quick actions</h2><p class="card__desc">Capture now, organize later.</p></div>' +
      '</header>' +
      '<div class="quick-actions">' +
      '<button class="quick-action" type="button" data-action="new-task">' +
      icon('plus', 16) +
      '<span>New task</span></button>' +
      '<button class="quick-action" type="button" data-action="new-task" data-type="exam">' +
      icon('target', 16) +
      '<span>Add exam</span></button>' +
      '<a class="quick-action" href="#/calendar">' +
      icon('calendar-days', 16) +
      '<span>Calendar</span></a>' +
      '<button class="quick-action" type="button" data-action="focus-timer">' +
      icon('timer', 16) +
      '<span>Focus timer</span></button>' +
      '</div>' +
      '</section>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  };

  /* ---------- Tasks ---------- */

  const validViews = ['today', 'upcoming', 'all', 'completed', 'exams'];

  const tasksUrl = (params) => {
    const q = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
      if (value && value !== 'all') q.set(key, value);
    });
    const str = q.toString();
    return '#/tasks' + (str ? '?' + str : '');
  };

  const filterTasksForView = (state, view, courseId, priority, now) => {
    let tasks = state.tasks.slice();
    if (view === 'completed') {
      tasks = tasks.filter((task) => task.status === 'completed');
    } else if (view === 'exams') {
      tasks = tasks.filter((task) => task.type === 'exam');
    } else if (view === 'all') {
      tasks = tasks.filter((task) => task.status === 'pending');
    } else if (view === 'upcoming') {
      tasks = tasks.filter((task) => {
        if (task.status !== 'pending') return false;
        const due = new Date(task.dueAt);
        const todayEnd = dt.endOfDay(now);
        const weekEnd = dt.endOfDay(dt.addDays(todayEnd, 7));
        return due > todayEnd && due <= weekEnd;
      });
    } else {
      tasks = tasks.filter((task) => {
        if (task.status !== 'pending') return false;
        return new Date(task.dueAt) <= dt.endOfDay(now);
      });
    }
    if (courseId) tasks = tasks.filter((task) => task.courseId === courseId);
    if (priority) tasks = tasks.filter((task) => task.priority === priority);
    if (view === 'completed') {
      tasks.sort(
        (a, b) =>
          new Date(b.completedAt || b.updatedAt) -
          new Date(a.completedAt || a.updatedAt)
      );
    } else {
      tasks.sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
    }
    return tasks;
  };

  const groupTasks = (tasks, view, now) => {
    if (view === 'completed') {
      return tasks.length ? [{ label: 'Completed', tasks }] : [];
    }
    if (view === 'exams') {
      const upcomingExams = tasks
        .filter((task) => new Date(task.dueAt) >= dt.startOfDay(now))
        .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
      const pastExams = tasks
        .filter((task) => new Date(task.dueAt) < dt.startOfDay(now))
        .sort((a, b) => new Date(b.dueAt) - new Date(a.dueAt));
      return [
        upcomingExams.length ? { label: 'Upcoming exams', tasks: upcomingExams } : null,
        pastExams.length ? { label: 'Past exams', tasks: pastExams } : null,
      ].filter(Boolean);
    }
    const groups = new Map();
    tasks.forEach((task) => {
      const label = dt.dueGroup(task.dueAt, now);
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(task);
    });
    return ['Overdue', 'Today', 'Tomorrow', 'This week', 'Later']
      .filter((label) => groups.has(label))
      .map((label) => ({ label, tasks: groups.get(label) }));
  };

  const renderTasks = (state, route) => {
    const now = new Date();
    const q = route.query;
    const view = validViews.includes(q.get('view')) ? q.get('view') : 'today';
    const courseId = q.get('course') || '';
    const priority = q.get('priority') || '';
    const counts = D.getTaskCounts(state, now);
    const tasks = filterTasksForView(state, view, courseId, priority, now);
    const groups = groupTasks(tasks, view, now);
    const tabs = [
      { id: 'today', label: 'Today', count: counts.today },
      { id: 'upcoming', label: 'Upcoming', count: counts.upcoming },
      { id: 'all', label: 'All', count: counts.all },
      { id: 'completed', label: 'Completed', count: counts.completed },
      { id: 'exams', label: 'Exams', count: counts.exams },
    ];

    const tabHtml = tabs
      .map(
        (tab) =>
          '<a class="tab' +
          (view === tab.id ? ' is-active' : '') +
          '" href="' +
          tasksUrl({ view: tab.id, course: courseId, priority }) +
          '"' +
          (view === tab.id ? ' aria-current="page"' : '') +
          '>' +
          esc(tab.label) +
          '<span class="tab__count">' +
          tab.count +
          '</span></a>'
      )
      .join('');

    const courseOptions =
      '<option value="">All courses</option>' +
      state.courses
        .filter((course) => course.status === 'active')
        .map(
          (course) =>
            '<option value="' +
            esc(course.id) +
            '"' +
            (courseId === course.id ? ' selected' : '') +
            '>' +
            esc(course.code + ' · ' + course.name) +
            '</option>'
        )
        .join('');

    const priorityOptions = ['high', 'medium', 'low']
      .map(
        (value) =>
          '<option value="' +
          value +
          '"' +
          (priority === value ? ' selected' : '') +
          '>' +
          D.priorityMeta[value].label +
          ' priority</option>'
      )
      .join('');

    const groupHtml = groups
      .map(
        (group) =>
          '<section class="task-group" data-task-group>' +
          '<header class="task-group__header"><h2 class="task-group__title">' +
          esc(group.label) +
          '</h2><span class="task-group__count">' +
          group.tasks.length +
          '</span></header>' +
          '<div class="task-list">' +
          group.tasks.map((task) => taskRow(state, task, { now })).join('') +
          '</div>' +
          '</section>'
      )
      .join('');

    const hasFilters = Boolean(courseId || priority);

    const emptyCopy = {
      today: {
        title: 'Today is clear',
        description: 'No tasks are due today. Add something small to keep momentum.',
      },
      upcoming: {
        title: 'The next seven days are open',
        description: 'Add an assignment or exam to plan ahead.',
      },
      all: {
        title: 'No open tasks',
        description: 'Everything is complete. Add a new task when you are ready.',
      },
      completed: {
        title: 'Nothing completed yet',
        description: 'Checked-off tasks will collect here as you make progress.',
      },
      exams: {
        title: 'No exams on the radar',
        description: 'Add an exam to build a topic checklist and reminders.',
      },
    }[view];

    const empty = hasFilters
      ? emptyState({
          iconName: 'filter',
          title: 'No tasks match these filters',
          description: 'Try a different course or priority, or clear the filters.',
          action:
            '<a class="btn btn--secondary btn--sm" href="' +
            tasksUrl({ view }) +
            '">Clear filters</a>',
        })
      : emptyState({
          iconName:
            view === 'completed'
              ? 'circle-check'
              : view === 'exams'
              ? 'target'
              : 'inbox',
          title: emptyCopy.title,
          description: emptyCopy.description,
          action:
            view !== 'completed'
              ? '<button class="btn btn--primary btn--sm" type="button" data-action="new-task"' +
                (view === 'exams' ? ' data-type="exam"' : '') +
                '>' +
                icon('plus', 16) +
                'New task</button>'
              : '',
        });

    return (
      '<div class="page">' +
      pageHeader({
        title: 'Tasks',
        subtitle:
          counts.all +
          ' open · ' +
          counts.completed +
          ' completed · ' +
          counts.overdue +
          ' overdue',
        actions:
          '<button class="btn btn--primary" type="button" data-action="new-task">' +
          icon('plus', 16) +
          'New task</button>',
      }) +
      '<div class="tabs-wrap">' +
      '<nav class="tabs" aria-label="Task views">' +
      tabHtml +
      '</nav>' +
      '</div>' +
      '<div class="toolbar">' +
      '<label class="search-field" aria-label="Search tasks">' +
      icon('search', 18) +
      '<input type="search" placeholder="Search tasks…" data-task-search autocomplete="off">' +
      '</label>' +
      '<div class="toolbar__filters">' +
      '<label class="select-wrap select-wrap--compact"><span class="sr-only">Filter by course</span>' +
      '<select class="select" data-filter="course" aria-label="Filter by course">' +
      courseOptions +
      '</select>' +
      icon('chevron-down', 16) +
      '</label>' +
      '<label class="select-wrap select-wrap--compact"><span class="sr-only">Filter by priority</span>' +
      '<select class="select" data-filter="priority" aria-label="Filter by priority">' +
      '<option value="">All priorities</option>' +
      priorityOptions +
      '</select>' +
      icon('chevron-down', 16) +
      '</label>' +
      (hasFilters
        ? '<a class="text-link text-link--muted" href="' +
          tasksUrl({ view }) +
          '">Clear filters</a>'
        : '') +
      '</div>' +
      '</div>' +
      '<div class="task-results" id="task-results">' +
      '<div class="filter-empty" data-filter-empty hidden>' +
      emptyState({
        iconName: 'search',
        title: 'No matches',
        description: 'Try a different search or clear the filters.',
      }) +
      '</div>' +
      (groups.length ? groupHtml : empty) +
      '</div>' +
      '</div>'
    );
  };

  /* ---------- Calendar ---------- */

  const parseDateParam = (value, fallback = new Date()) => {
    if (!value) return dt.startOfDay(fallback);
    const parsed = new Date(value + 'T12:00:00');
    return isNaN(parsed.getTime()) ? dt.startOfDay(fallback) : dt.startOfDay(parsed);
  };

  const taskChip = (state, task, now) => {
    const completed = task.status === 'completed';
    const overdue = D.isOverdue(task, now);
    const exam = task.type === 'exam';
    const cls = completed
      ? ' is-completed'
      : overdue
      ? ' is-overdue'
      : exam
      ? ' is-exam'
      : '';
    return (
      '<button class="cal-chip' +
      cls +
      '" type="button" data-action="open-task" data-id="' +
      esc(task.id) +
      '" title="' +
      esc(task.title + ' · ' + dt.formatDueExact(task.dueAt)) +
      '">' +
      (exam ? icon('target', 12) : '') +
      '<span>' +
      esc(task.title) +
      '</span>' +
      '</button>'
    );
  };

  const renderCalendar = (state, route) => {
    const now = new Date();
    const q = route.query;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const view = ['month', 'week', 'agenda'].includes(q.get('view'))
      ? q.get('view')
      : isMobile
      ? 'agenda'
      : 'month';
    const anchor = parseDateParam(q.get('date'), now);
    const ws = dt.weekStartFor(state);
    const dateParam = dt.dateInputValue(anchor);
    const viewLink = (value, label) =>
      '<a class="segmented__item' +
      (view === value ? ' is-active' : '') +
      '" href="#/calendar?view=' +
      value +
      '&date=' +
      dateParam +
      '"' +
      (view === value ? ' aria-current="page"' : '') +
      '>' +
      label +
      '</a>';

    let title = dt.formatMonthYear(anchor);
    let previousDate;
    let nextDate;
    if (view === 'month') {
      previousDate = dt.addMonths(anchor, -1);
      nextDate = dt.addMonths(anchor, 1);
      title = dt.formatMonthYear(anchor);
    } else if (view === 'week') {
      const start = dt.startOfWeek(anchor, ws);
      previousDate = dt.addDays(anchor, -7);
      nextDate = dt.addDays(anchor, 7);
      title =
        dt.formatMonthDay(start) +
        ' – ' +
        dt.formatMonthDay(dt.addDays(start, 6)) +
        ', ' +
        dt.addDays(start, 6).getFullYear();
    } else {
      previousDate = dt.addDays(anchor, -14);
      nextDate = dt.addDays(anchor, 14);
      title = 'Agenda · ' + dt.formatMonthDay(anchor);
    }

    const nav =
      '<div class="calendar-nav">' +
      '<a class="icon-btn icon-btn--sm" href="#/calendar?view=' +
      view +
      '&date=' +
      dt.dateInputValue(previousDate) +
      '" aria-label="Previous period">' +
      icon('chevron-left', 18) +
      '</a>' +
      '<h2 class="calendar-title">' +
      esc(title) +
      '</h2>' +
      '<a class="icon-btn icon-btn--sm" href="#/calendar?view=' +
      view +
      '&date=' +
      dt.dateInputValue(nextDate) +
      '" aria-label="Next period">' +
      icon('chevron-right', 18) +
      '</a>' +
      '<a class="btn btn--secondary btn--sm calendar-today" href="#/calendar?view=' +
      view +
      '&date=' +
      dt.dateInputValue(now) +
      '">Today</a>' +
      '</div>';

    let body = '';
    if (view === 'month') {
      const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
      const gridStart = dt.startOfWeek(first, ws);
      const lastOfMonth = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
      const cellCount = Math.ceil((dt.dayDiff(gridStart, lastOfMonth) + 1) / 7) * 7;
      const weekdays = dt.weekdayLabels(ws)
        .map((label) => '<span class="cal-weekday">' + label + '</span>')
        .join('');
      const cells = [];
      for (let i = 0; i < cellCount; i++) {
        const date = dt.addDays(gridStart, i);
        const inMonth = date.getMonth() === anchor.getMonth();
        const isToday = dt.isSameDay(date, now);
        const tasks = state.tasks
          .filter((task) => dt.isSameDay(new Date(task.dueAt), date))
          .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
        const meetings = D.getMeetingsForDate(state, date);
        const shown = tasks.slice(0, 2);
        const more = tasks.length - shown.length;
        const taskCountLabel = tasks.length
          ? '<span class="cal-cell__count" aria-hidden="true" title="' +
            tasks.length +
            ' task' +
            (tasks.length === 1 ? '' : 's') +
            '">' +
            tasks.length +
            '</span>'
          : '';
        cells.push(
          '<div class="cal-cell' +
            (inMonth ? '' : ' is-outside') +
            (isToday ? ' is-today' : '') +
            '">' +
            '<button class="cal-cell__open" type="button" data-action="open-day" data-date="' +
            dt.dateInputValue(date) +
            '" aria-label="Open ' +
            esc(dt.formatLong(date)) +
            ' · ' +
            tasks.length +
            ' task' +
            (tasks.length === 1 ? '' : 's') +
            '"></button>' +
            '<div class="cal-cell__top">' +
            '<span class="cal-daynum">' +
            date.getDate() +
            '</span>' +
            (meetings.length
              ? '<span class="cal-class-count" title="' +
                meetings.length +
                ' class' +
                (meetings.length === 1 ? '' : 'es') +
                '">' +
                icon('book-open', 12) +
                meetings.length +
                '</span>'
              : '') +
            '</div>' +
            taskCountLabel +
            '<div class="cal-cell__items">' +
            shown.map((task) => taskChip(state, task, now)).join('') +
            (more > 0
              ? '<button class="cal-more" type="button" data-action="open-day" data-date="' +
                dt.dateInputValue(date) +
                '">+' +
                more +
                ' more</button>'
              : '') +
            '</div>' +
            '</div>'
        );
      }
      body =
        '<div class="cal-weekdays">' +
        weekdays +
        '</div><div class="cal-grid">' +
        cells.join('') +
        '</div>' +
        '<div class="cal-legend"><span><i class="legend-dot legend-dot--lavender"></i>Task</span><span><i class="legend-dot legend-dot--warning"></i>Exam</span><span><i class="legend-dot legend-dot--danger"></i>Overdue</span><span><i class="legend-dot legend-dot--success"></i>Completed</span></div>';
    } else if (view === 'week') {
      const start = dt.startOfWeek(anchor, ws);
      const days = Array.from({ length: 7 }, (_, i) => dt.addDays(start, i));
      body =
        '<div class="week-grid">' +
        days
          .map((date) => {
            const tasks = state.tasks
              .filter((task) => dt.isSameDay(new Date(task.dueAt), date))
              .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
            const meetings = D.getMeetingsForDate(state, date);
            const isToday = dt.isSameDay(date, now);
            const meetingHtml = meetings
              .map(
                (item) =>
                  '<button class="week-class" type="button" data-action="open-course" data-id="' +
                  esc(item.course.id) +
                  '">' +
                  '<span class="week-class__name">' +
                  icon('book-open', 12) +
                  '<span>' +
                  esc(item.course.code) +
                  '</span></span>' +
                  '<span class="week-class__time">' +
                  esc(dt.formatTimeRange(item.meeting.start, item.meeting.end)) +
                  '</span></button>'
              )
              .join('');
            const taskHtml = tasks.length
              ? tasks
                  .map((task) => {
                    const exam = task.type === 'exam';
                    return (
                      '<button class="week-task' +
                      (task.status === 'completed' ? ' is-completed' : '') +
                      (D.isOverdue(task, now) ? ' is-overdue' : '') +
                      (exam ? ' is-exam' : '') +
                      '" type="button" data-action="open-task" data-id="' +
                      esc(task.id) +
                      '">' +
                      '<span>' +
                      esc(task.title) +
                      '</span></button>'
                    );
                  })
                  .join('')
              : '<span class="week-empty">No tasks</span>';
            return (
              '<div class="week-day' +
              (isToday ? ' is-today' : '') +
              '">' +
              '<button class="week-day__head" type="button" data-action="open-day" data-date="' +
              dt.dateInputValue(date) +
              '">' +
              '<span class="week-day__name">' +
              new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date) +
              '</span>' +
              '<span class="week-day__num">' +
              date.getDate() +
              '</span>' +
              '</button>' +
              '<div class="week-day__items">' +
              meetingHtml +
              taskHtml +
              (!meetings.length && !tasks.length
                ? '<span class="week-empty week-empty--muted">No classes</span>'
                : '') +
              '</div>' +
              '</div>'
            );
          })
          .join('') +
        '</div>';
    } else {
      const agendaStart = dt.startOfDay(anchor);
      const days = Array.from({ length: 21 }, (_, i) => dt.addDays(agendaStart, i));
      const populated = days
        .map((date) => {
          const tasks = state.tasks
            .filter((task) => dt.isSameDay(new Date(task.dueAt), date))
            .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
          const meetings = D.getMeetingsForDate(state, date);
          return { date, tasks, meetings };
        })
        .filter((day) => day.tasks.length || day.meetings.length);

      if (!populated.length) {
        body = emptyState({
          iconName: 'calendar-days',
          title: 'Nothing scheduled',
          description: 'There are no tasks or classes in this range.',
          action:
            '<button class="btn btn--primary btn--sm" type="button" data-action="new-task">' +
            icon('plus', 16) +
            'New task</button>',
        });
      } else {
        body =
          '<div class="agenda">' +
          populated
            .map(
              (day) =>
                '<section class="agenda-day">' +
                '<div class="agenda-date">' +
                '<span class="agenda-date__day">' +
                day.date.getDate() +
                '</span>' +
                '<span class="agenda-date__month">' +
                new Intl.DateTimeFormat('en-US', { month: 'short' }).format(day.date) +
                '</span>' +
                '<span class="agenda-date__weekday">' +
                new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(day.date) +
                '</span>' +
                '</div>' +
                '<div class="agenda-items">' +
                day.meetings
                  .map(
                    (item) =>
                      '<button class="agenda-class" type="button" data-action="open-course" data-id="' +
                      esc(item.course.id) +
                      '">' +
                      icon('book-open', 14) +
                      '<span class="agenda-class__name">' +
                      esc(item.course.name) +
                      '</span><span class="agenda-class__time">' +
                      esc(dt.formatTimeRange(item.meeting.start, item.meeting.end)) +
                      '</span></button>'
                  )
                  .join('') +
                day.tasks
                  .map((task) => taskRow(state, task, { compact: true, now }))
                  .join('') +
                '</div>' +
                '</section>'
            )
            .join('') +
          '</div>';
      }
    }

    return (
      '<div class="page page--calendar">' +
      pageHeader({
        title: 'Calendar',
        subtitle: 'Deadlines, exams and class meetings in one view.',
        actions:
          '<button class="btn btn--primary" type="button" data-action="new-task">' +
          icon('plus', 16) +
          'New task</button>',
      }) +
      '<div class="calendar-toolbar">' +
      '<div class="segmented" role="group" aria-label="Calendar view">' +
      viewLink('month', 'Month') +
      viewLink('week', 'Week') +
      viewLink('agenda', 'Agenda') +
      '</div>' +
      nav +
      '</div>' +
      '<section class="card calendar-card">' +
      body +
      '</section>' +
      '</div>'
    );
  };

  /* ---------- Courses ---------- */

  const renderCourses = (state) => {
    const now = new Date();
    const active = state.courses.filter((course) => course.status !== 'archived');
    const archived = state.courses.filter((course) => course.status === 'archived');
    const activeHtml = active.length
      ? active.map((course) => courseCard(state, course, now)).join('')
      : emptyState({
          iconName: 'book-open',
          title: 'Add your first course',
          description:
            'Courses keep tasks, exams and your weekly schedule together.',
          action:
            '<button class="btn btn--primary btn--sm" type="button" data-action="new-course">' +
            icon('plus', 16) +
            'New course</button>',
        });

    return (
      '<div class="page">' +
      pageHeader({
        title: 'Courses',
        subtitle:
          active.length +
          ' active course' +
          (active.length === 1 ? '' : 's') +
          ' this term.',
        actions:
          '<button class="btn btn--primary" type="button" data-action="new-course">' +
          icon('plus', 16) +
          'New course</button>',
      }) +
      '<div class="course-grid">' +
      activeHtml +
      '</div>' +
      (archived.length
        ? '<section class="archived-section"><h2 class="section-title">Archived</h2><div class="course-grid">' +
          archived.map((course) => courseCard(state, course, now)).join('') +
          '</div></section>'
        : '') +
      '</div>'
    );
  };

  const scheduleText = (course) => {
    const meetings = D.getMeetingSlots(course);
    if (!meetings.length) return 'No schedule yet';
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const days = Array.from(new Set(meetings.map((m) => dayNames[Number(m.day)])));
    const times = Array.from(
      new Set(meetings.map((m) => dt.formatTimeRange(m.start, m.end)))
    );
    return days.join(', ') + ' · ' + times.join(' / ');
  };

  const renderCourseDetail = (state, route) => {
    const now = new Date();
    const course = state.courses.find((item) => item.id === route.parts[1]);
    if (!course) {
      return (
        '<div class="page">' +
        emptyState({
          iconName: 'book-open',
          title: 'Course not found',
          description: 'This course may have been removed.',
          action:
            '<a class="btn btn--primary btn--sm" href="#/courses">Back to courses</a>',
        }) +
        '</div>'
      );
    }
    const tab = ['overview', 'tasks', 'exams', 'schedule'].includes(route.query.get('tab'))
      ? route.query.get('tab')
      : 'overview';
    const stats = D.getCourseStats(state, course.id, now);
    const courseTasks = state.tasks
      .filter((task) => task.courseId === course.id)
      .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
    const pending = courseTasks.filter((task) => task.status === 'pending');
    const completed = courseTasks.filter((task) => task.status === 'completed');
    const exams = courseTasks.filter((task) => task.type === 'exam');
    const upcoming = pending.slice(0, 4);
    const tabLink = (id, label, count) =>
      '<a class="tab' +
      (tab === id ? ' is-active' : '') +
      '" href="#/courses/' +
      esc(course.id) +
      '?tab=' +
      id +
      '"' +
      (tab === id ? ' aria-current="page"' : '') +
      '>' +
      label +
      (count !== undefined ? '<span class="tab__count">' + count + '</span>' : '') +
      '</a>';

    let tabBody = '';
    if (tab === 'overview') {
      tabBody =
        '<div class="course-stat-grid">' +
        '<div class="mini-stat"><span class="mini-stat__label">Open tasks</span><strong class="mini-stat__value">' +
        stats.pending +
        '</strong><span class="mini-stat__meta">' +
        (stats.overdue ? stats.overdue + ' overdue' : 'On track') +
        '</span></div>' +
        '<div class="mini-stat"><span class="mini-stat__label">Completed</span><strong class="mini-stat__value">' +
        stats.completed +
        '</strong><span class="mini-stat__meta">' +
        stats.progress +
        '% of course work</span></div>' +
        '<div class="mini-stat"><span class="mini-stat__label">Next deadline</span><strong class="mini-stat__value">' +
        (stats.nextTask ? dt.relativeDue(stats.nextTask.dueAt, now) : '—') +
        '</strong><span class="mini-stat__meta">' +
        esc(stats.nextTask ? stats.nextTask.title : 'Nothing scheduled') +
        '</span></div>' +
        '</div>' +
        '<div class="course-detail-grid">' +
        '<section class="card"><header class="card__header"><div><h2 class="card__title">Upcoming in this course</h2><p class="card__desc">The next four tasks and exams.</p></div></header><div class="deadline-list">' +
        (upcoming.length
          ? upcoming.map((task) => deadlineRow(state, task, now)).join('')
          : emptyState({
              iconName: 'calendar-days',
              title: 'Nothing due',
              description: 'This course has no open tasks.',
            })) +
        '</div></section>' +
        '<section class="card"><header class="card__header"><div><h2 class="card__title">Exam focus</h2><p class="card__desc">Topic checklists and countdowns.</p></div></header>' +
        (exams.length
          ? '<div class="exam-list">' +
            exams.map((exam) => examCard(state, exam, now)).join('') +
            '</div>'
          : emptyState({
              iconName: 'target',
              title: 'No exams yet',
              description: 'Add an exam to track topics and reminders.',
            })) +
        '</section>' +
        '</div>' +
        '<section class="card"><header class="card__header"><div><h2 class="card__title">Weekly schedule</h2><p class="card__desc">' +
        esc(scheduleText(course)) +
        '</p></div></header><div class="schedule-list">' +
        (D.getMeetingSlots(course).length
          ? D.getMeetingSlots(course)
              .map(
                (meeting) =>
                  '<div class="schedule-row"><span class="schedule-day">' +
                  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][
                    Number(meeting.day)
                  ] +
                  '</span><span class="schedule-time">' +
                  esc(dt.formatTimeRange(meeting.start, meeting.end)) +
                  '</span></div>'
              )
              .join('')
          : emptyState({
              iconName: 'calendar-days',
              title: 'No class schedule',
              description: 'Edit this course to add meeting days and times.',
            })) +
        '</div></section>';
    } else if (tab === 'tasks') {
      tabBody =
        '<section class="card card--flush"><div class="course-task-head"><div><h2 class="card__title">Tasks</h2><p class="card__desc">Everything in ' +
        esc(course.code) +
        '.</p></div><button class="btn btn--primary btn--sm" type="button" data-action="new-task" data-course="' +
        esc(course.id) +
        '">' +
        icon('plus', 16) +
        'Add task</button></div>' +
        (courseTasks.length
          ? '<div class="task-list">' +
            pending.map((task) => taskRow(state, task, { now })).join('') +
            completed.map((task) => taskRow(state, task, { now })).join('') +
            '</div>'
          : emptyState({
              iconName: 'inbox',
              title: 'No tasks in this course',
              description: 'Add an assignment or reading to get started.',
              action:
                '<button class="btn btn--primary btn--sm" type="button" data-action="new-task" data-course="' +
                esc(course.id) +
                '">' +
                icon('plus', 16) +
                'Add task</button>',
            })) +
        '</section>';
    } else if (tab === 'exams') {
      tabBody =
        '<section class="card"><header class="card__header"><div><h2 class="card__title">Exams</h2><p class="card__desc">Countdowns and topic checklists.</p></div><button class="btn btn--secondary btn--sm" type="button" data-action="new-task" data-type="exam" data-course="' +
        esc(course.id) +
        '">' +
        icon('plus', 16) +
        'Add exam</button></header>' +
        (exams.length
          ? '<div class="exam-list">' +
            exams.map((exam) => examCard(state, exam, now)).join('') +
            '</div>'
          : emptyState({
              iconName: 'target',
              title: 'No exams yet',
              description: 'Add an exam to build a topic checklist and reminders.',
              action:
                '<button class="btn btn--primary btn--sm" type="button" data-action="new-task" data-type="exam" data-course="' +
                esc(course.id) +
                '">' +
                icon('plus', 16) +
                'Add exam</button>',
            })) +
        '</section>';
    } else {
      tabBody =
        '<section class="card"><header class="card__header"><div><h2 class="card__title">Schedule</h2><p class="card__desc">Class meetings appear on your calendar.</p></div></header><div class="schedule-list schedule-list--large">' +
        (D.getMeetingSlots(course).length
          ? D.getMeetingSlots(course)
              .map(
                (meeting) =>
                  '<div class="schedule-row"><span class="schedule-day">' +
                  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][
                    Number(meeting.day)
                  ] +
                  '</span><span class="schedule-time">' +
                  esc(dt.formatTimeRange(meeting.start, meeting.end)) +
                  '</span></div>'
              )
              .join('')
          : emptyState({
              iconName: 'calendar-days',
              title: 'No class schedule',
              description: 'Edit this course to add meeting days and times.',
              action:
                '<button class="btn btn--secondary btn--sm" type="button" data-action="edit-course" data-id="' +
                esc(course.id) +
                '">' +
                icon('pencil', 16) +
                'Edit course</button>',
            })) +
        '</div></section>';
    }

    return (
      '<div class="page">' +
      '<a class="back-link" href="#/courses">' +
      icon('chevron-left', 16) +
      'All courses</a>' +
      (course.status === 'archived'
        ? '<div class="banner banner--muted"><span>' +
          icon('archive', 18) +
          'This course is archived. Restore it to bring it back into your active term.</span><button class="btn btn--secondary btn--sm" type="button" data-action="unarchive-course" data-id="' +
          esc(course.id) +
          '">Restore</button></div>'
        : '') +
      '<header class="course-hero">' +
      courseTile(course, 'lg') +
      '<div class="course-hero__body">' +
      '<p class="eyebrow">' +
      esc(course.code) +
      '</p>' +
      '<h1 class="page-title">' +
      esc(course.name) +
      '</h1>' +
      '<p class="page-subtitle">' +
      esc(course.instructor) +
      ' · ' +
      esc(scheduleText(course)) +
      '</p>' +
      '</div>' +
      '<div class="page-actions">' +
      '<button class="btn btn--secondary" type="button" data-action="new-task" data-course="' +
      esc(course.id) +
      '">' +
      icon('plus', 16) +
      'Add task</button>' +
      '<button class="icon-btn" type="button" data-action="course-menu" data-id="' +
      esc(course.id) +
      '" aria-label="Course actions">' +
      icon('ellipsis', 20) +
      '</button>' +
      '</div>' +
      '</header>' +
      '<nav class="tabs tabs--course" aria-label="Course sections">' +
      tabLink('overview', 'Overview') +
      tabLink('tasks', 'Tasks', stats.pending) +
      tabLink('exams', 'Exams', exams.length) +
      tabLink('schedule', 'Schedule') +
      '</nav>' +
      tabBody +
      '</div>'
    );
  };

  /* ---------- Progress ---------- */

  const renderProgress = (state, route) => {
    const now = new Date();
    const range = ['week', 'month', 'term'].includes(route.query.get('range'))
      ? route.query.get('range')
      : 'week';
    const stats = D.getProgressStats(state, range, now);
    const rangeLink = (value, label) =>
      '<a class="segmented__item' +
      (range === value ? ' is-active' : '') +
      '" href="#/progress?range=' +
      value +
      '"' +
      (range === value ? ' aria-current="page"' : '') +
      '>' +
      label +
      '</a>';

    const chart = stats.chart;
    const chartTotal = chart.values.reduce((sum, value) => sum + value, 0);
    const rangeLabel =
      range === 'week' ? 'this week' : range === 'month' ? 'last 4 weeks' : 'this term';
    const maxPending = Math.max.apply(
      null,
      stats.workload.map((item) => item.pending).concat([1])
    );

    return (
      '<div class="page">' +
      pageHeader({
        title: 'Progress',
        subtitle: 'A calm look at your momentum — not a gradebook.',
        actions:
          '<div class="segmented" role="group" aria-label="Progress range">' +
          rangeLink('week', 'Week') +
          rangeLink('month', 'Month') +
          rangeLink('term', 'Term') +
          '</div>',
      }) +
      '<section class="stat-grid" aria-label="Progress statistics">' +
      statCard({
        href: '#/tasks?view=completed',
        tone: 'lavender',
        iconName: 'circle-check',
        label: 'Tasks completed',
        value: String(stats.completed),
        meta: stats.pending + ' still open',
      }) +
      statCard({
        href: '#/tasks?view=completed',
        tone: 'success',
        iconName: 'chart-column',
        label: 'Completion rate',
        value: stats.completionRate + '%',
        meta: 'Across all tasks',
      }) +
      statCard({
        href: '#/progress?range=' + range,
        tone: 'warning',
        iconName: 'clock',
        label: 'On-time rate',
        value: stats.onTimeRate + '%',
        meta: 'Completed before the deadline',
      }) +
      statCard({
        href: '#/progress?range=' + range,
        tone: 'danger',
        iconName: 'flame',
        label: 'Study streak',
        value: stats.streak + 'd',
        meta:
          stats.streak > 1
            ? 'Keep the habit going'
            : 'Complete a task to begin',
      }) +
      '</section>' +
      '<div class="progress-grid">' +
      '<section class="card card--chart"><header class="card__header"><div><h2 class="card__title">Completed over time</h2><p class="card__desc">' +
      esc(chart.caption) +
      ' · ' +
      esc(range === 'week' ? 'tasks per day' : range === 'month' ? 'tasks per week' : 'tasks per month') +
      '</p></div><span class="badge badge--completed">' +
      chartTotal +
      ' ' +
      rangeLabel +
      '</span></header>' +
      barChart({
        labels: chart.labels,
        values: chart.values,
        todayIndex: range === 'week' ? dt.dayDiff(dt.startOfWeek(now, dt.weekStartFor(state)), now) : -1,
        height: 200,
        showValues: true,
        caption: 'Completed tasks, ' + chart.caption.toLowerCase(),
      }) +
      '</section>' +
      '<section class="card"><header class="card__header"><div><h2 class="card__title">Workload by course</h2><p class="card__desc">Open tasks right now.</p></div></header>' +
      (stats.workload.length
        ? '<div class="workload-list">' +
          stats.workload
            .map(
              (item) =>
                '<div class="workload-row">' +
                '<div class="workload-row__head"><span class="workload-row__name">' +
                esc(item.course.name) +
                '</span><span class="workload-row__count">' +
                item.pending +
                ' open</span></div>' +
                '<div class="workload-track"><span style="width:' +
                Math.round((item.pending / maxPending) * 100) +
                '%"></span></div>' +
                '<div class="workload-row__meta">' +
                esc(item.course.code) +
                ' · ' +
                item.completed +
                ' completed' +
                (item.overdue ? ' · ' + item.overdue + ' overdue' : '') +
                '</div></div>'
            )
            .join('') +
          '</div>'
        : emptyState({
            iconName: 'book-open',
            title: 'No active courses',
            description: 'Add a course to see how your workload splits up.',
          })) +
      '</section>' +
      '</div>' +
      '<div class="insight-grid">' +
      '<section class="insight-card"><span class="insight-card__icon">' +
      icon('sparkles', 20) +
      '</span><div><span class="insight-card__label">Most productive day</span><strong class="insight-card__value">' +
      esc(stats.bestDay) +
      '</strong><span class="insight-card__desc">' +
      (stats.bestCount
        ? stats.bestCount + ' tasks completed'
        : 'Complete a task to find your rhythm') +
      '</span></div></section>' +
      '<section class="insight-card"><span class="insight-card__icon insight-card__icon--warning">' +
      icon('target', 20) +
      '</span><div><span class="insight-card__label">Course needing attention</span><strong class="insight-card__value">' +
      esc(stats.attention ? stats.attention.course.name : 'All clear') +
      '</strong><span class="insight-card__desc">' +
      (stats.attention
        ? stats.attention.overdue + ' overdue · ' + stats.attention.pending + ' open'
        : 'No overdue tasks right now') +
      '</span></div></section>' +
      '<section class="insight-card"><span class="insight-card__icon insight-card__icon--success">' +
      icon('trending-up', 20) +
      '</span><div><span class="insight-card__label">On-time completion</span><strong class="insight-card__value">' +
      stats.onTimeRate +
      '%</strong><span class="insight-card__desc">A higher number means fewer last-minute scrambles.</span></div></section>' +
      '</div>' +
      '</div>'
    );
  };

  /* ---------- Settings ---------- */

  const settingRow = (title, description, control) =>
    '<div class="setting-row"><div class="setting-row__copy"><span class="setting-row__title">' +
    esc(title) +
    '</span><span class="setting-row__desc">' +
    esc(description) +
    '</span></div><div class="setting-row__control">' +
    control +
    '</div></div>';

  const switchControl = (key, checked, label) =>
    '<button class="switch' +
    (checked ? ' is-on' : '') +
    '" type="button" role="switch" aria-checked="' +
    (checked ? 'true' : 'false') +
    '" aria-label="' +
    esc(label) +
    '" data-action="toggle-setting" data-key="' +
    esc(key) +
    '"><span class="switch__thumb"></span></button>';

  const renderSettings = (state, route) => {
    const tab = ['profile', 'appearance', 'notifications', 'study', 'term'].includes(
      route.query.get('tab')
    )
      ? route.query.get('tab')
      : 'profile';
    const tabs = [
      { id: 'profile', label: 'Profile', icon: 'user' },
      { id: 'appearance', label: 'Appearance', icon: 'palette' },
      { id: 'notifications', label: 'Notifications', icon: 'bell-ring' },
      { id: 'study', label: 'Study preferences', icon: 'sliders-horizontal' },
      { id: 'term', label: 'Term & data', icon: 'database' },
    ];
    const nav = tabs
      .map(
        (item) =>
          '<a class="settings-nav__item' +
          (tab === item.id ? ' is-active' : '') +
          '" href="#/settings?tab=' +
          item.id +
          '"' +
          (tab === item.id ? ' aria-current="page"' : '') +
          '>' +
          icon(item.icon, 18) +
          '<span>' +
          esc(item.label) +
          '</span></a>'
      )
      .join('');

    let panel = '';
    if (tab === 'profile') {
      panel =
        '<section class="card settings-card"><header class="card__header"><div><h2 class="card__title">Profile</h2><p class="card__desc">How you appear inside StudyTrack.</p></div></header>' +
        '<div class="profile-preview"><span class="avatar avatar--lg">' +
        esc(state.user.initials) +
        '</span><div><strong>' +
        esc(state.user.name) +
        '</strong><span>' +
        esc(state.user.email) +
        '</span></div></div>' +
        '<form class="settings-form" data-form="profile">' +
        '<div class="form-grid">' +
        '<label class="field"><span class="label">First name</span><input class="input" name="firstName" value="' +
        esc(state.user.firstName) +
        '" required></label>' +
        '<label class="field"><span class="label">Last name</span><input class="input" name="lastName" value="' +
        esc(state.user.lastName) +
        '" required></label>' +
        '</div>' +
        '<label class="field"><span class="label">Email</span><input class="input" type="email" name="email" value="' +
        esc(state.user.email) +
        '" required></label>' +
        '<div class="form-grid">' +
        '<label class="field"><span class="label">Institution</span><input class="input" name="institution" value="' +
        esc(state.user.institution) +
        '"></label>' +
        '<label class="field"><span class="label">Education level</span><span class="select-wrap"><select class="select" name="level">' +
        ['High school', 'University', 'Graduate']
          .map(
            (level) =>
              '<option' +
              (state.user.level === level ? ' selected' : '') +
              '>' +
              level +
              '</option>'
          )
          .join('') +
        '</select>' +
        icon('chevron-down', 16) +
        '</span></label>' +
        '</div>' +
        '<div class="form-actions"><button class="btn btn--primary" type="submit">Save changes</button></div>' +
        '</form></section>';
    } else if (tab === 'appearance') {
      const theme = state.settings.theme;
      const themeCard = (value, label, description, previewClass) =>
        '<button class="theme-card' +
        (theme === value ? ' is-active' : '') +
        '" type="button" data-action="set-theme" data-theme-choice="' +
        value +
        '" aria-pressed="' +
        (theme === value ? 'true' : 'false') +
        '"><span class="theme-preview ' +
        previewClass +
        '"><span></span><span></span><span></span></span><span class="theme-card__title">' +
        label +
        '</span><span class="theme-card__desc">' +
        description +
        '</span></button>';
      panel =
        '<section class="card settings-card"><header class="card__header"><div><h2 class="card__title">Appearance</h2><p class="card__desc">StudyTrack adapts to your environment.</p></div></header>' +
        '<div class="theme-grid">' +
        themeCard('system', 'System', 'Follows your device setting.', 'theme-preview--system') +
        themeCard('light', 'Light', 'Bright surfaces, soft lavender accents.', 'theme-preview--light') +
        themeCard('dark', 'Dark', 'Deep neutral surfaces and lavender light.', 'theme-preview--dark') +
        '</div>' +
        '<p class="settings-note">' +
        icon('info', 16) +
        'The choice is saved on this device. System mode updates automatically.</p>' +
        '</section>';
    } else if (tab === 'notifications') {
      const n = state.settings.notifications;
      panel =
        '<section class="card settings-card"><header class="card__header"><div><h2 class="card__title">Notifications</h2><p class="card__desc">Choose what deserves your attention.</p></div></header>' +
        '<div class="settings-list">' +
        settingRow(
          'Due soon',
          'A gentle nudge the day before a task is due.',
          switchControl('notifications.dueSoon', n.dueSoon, 'Due soon notifications')
        ) +
        settingRow(
          'Overdue tasks',
          'Surface work that has slipped past its deadline.',
          switchControl('notifications.overdue', n.overdue, 'Overdue notifications')
        ) +
        settingRow(
          'Weekly summary',
          'A short recap of completed work and the week ahead.',
          switchControl('notifications.weeklySummary', n.weeklySummary, 'Weekly summary notifications')
        ) +
        settingRow(
          'Email digest',
          'Send the weekly summary to your email address.',
          switchControl('notifications.email', n.email, 'Email digest')
        ) +
        '</div>' +
        '<div class="settings-divider"></div>' +
        '<label class="field field--narrow"><span class="label">Default reminder</span><span class="select-wrap"><select class="select" data-setting="defaultReminder">' +
        [
          ['none', 'No reminder'],
          ['1h', '1 hour before'],
          ['1d', '1 day before'],
          ['3d', '3 days before'],
          ['1w', '1 week before'],
        ]
          .map(
            ([value, label]) =>
              '<option value="' +
              value +
              '"' +
              (state.settings.defaultReminder === value ? ' selected' : '') +
              '>' +
              label +
              '</option>'
          )
          .join('') +
        '</select>' +
        icon('chevron-down', 16) +
        '</span></label>' +
        '<p class="settings-note">' +
        icon('info', 16) +
        'This local demo keeps reminders in-app only. No email or push is sent.</p>' +
        '</section>';
    } else if (tab === 'study') {
      panel =
        '<section class="card settings-card"><header class="card__header"><div><h2 class="card__title">Study preferences</h2><p class="card__desc">Small defaults that shape your day.</p></div></header>' +
        '<div class="settings-list">' +
        settingRow(
          'Week starts on',
          'Used by calendar and weekly progress charts.',
          '<span class="select-wrap select-wrap--compact"><select class="select" data-setting="weekStart"><option value="monday"' +
            (state.settings.weekStart === 'monday' ? ' selected' : '') +
            '>Monday</option><option value="sunday"' +
            (state.settings.weekStart === 'sunday' ? ' selected' : '') +
            '>Sunday</option></select>' +
            icon('chevron-down', 16) +
            '</span>'
        ) +
        settingRow(
          'Focus session length',
          'The starting length for the focus timer.',
          '<span class="select-wrap select-wrap--compact"><select class="select" data-setting="focusMinutes">' +
            [15, 25, 45, 60]
              .map(
                (minutes) =>
                  '<option value="' +
                  minutes +
                  '"' +
                  (Number(state.settings.focusMinutes) === minutes ? ' selected' : '') +
                  '>' +
                  minutes +
                  ' minutes</option>'
              )
              .join('') +
            '</select>' +
            icon('chevron-down', 16) +
            '</span>'
        ) +
        settingRow(
          'Default reminder',
          'Applied to new tasks unless you change it.',
          '<span class="select-wrap select-wrap--compact"><select class="select" data-setting="defaultReminder">' +
            [
              ['none', 'None'],
              ['1h', '1 hour before'],
              ['1d', '1 day before'],
              ['3d', '3 days before'],
              ['1w', '1 week before'],
            ]
              .map(
                ([value, label]) =>
                  '<option value="' +
                  value +
                  '"' +
                  (state.settings.defaultReminder === value ? ' selected' : '') +
                  '>' +
                  label +
                  '</option>'
              )
              .join('') +
            '</select>' +
            icon('chevron-down', 16) +
            '</span>'
        ) +
        '</div>' +
        '<p class="settings-note">' +
        icon('info', 16) +
        'Changing the week start immediately updates your calendar and progress charts.</p>' +
        '</section>';
    } else {
      panel =
        '<section class="card settings-card"><header class="card__header"><div><h2 class="card__title">Term & data</h2><p class="card__desc">Keep each semester clean and portable.</p></div></header>' +
        '<form class="settings-form" data-form="term">' +
        '<div class="form-grid">' +
        '<label class="field"><span class="label">Term name</span><input class="input" name="name" value="' +
        esc(state.term.name) +
        '" required></label>' +
        '<label class="field"><span class="label">Start date</span><input class="input" type="date" name="start" value="' +
        esc(state.term.start) +
        '" required></label>' +
        '<label class="field"><span class="label">End date</span><input class="input" type="date" name="end" value="' +
        esc(state.term.end) +
        '" required></label>' +
        '</div>' +
        '<div class="form-actions"><button class="btn btn--primary" type="submit">Save term</button></div>' +
        '</form>' +
        '<div class="settings-divider"></div>' +
        '<div class="settings-list">' +
        settingRow(
          'Export my data',
          'Download a JSON file with your courses, tasks and preferences.',
          '<button class="btn btn--secondary btn--sm" type="button" data-action="export-data">' +
            icon('download', 16) +
            'Export JSON</button>'
        ) +
        settingRow(
          'Reset demo data',
          'Restore the original sample semester. This cannot be undone.',
          '<button class="btn btn--danger btn--sm" type="button" data-action="reset-data">' +
            icon('rotate-ccw', 16) +
            'Reset data</button>'
        ) +
        '</div>' +
        '<p class="settings-note">' +
        icon('database', 16) +
        'StudyTrack Demo v1.1.0 · data is stored locally in your browser.</p>' +
        '</section>';
    }

    return (
      '<div class="page">' +
      pageHeader({
        title: 'Settings',
        subtitle: 'Your account, appearance and study defaults.',
      }) +
      '<div class="settings-layout">' +
      '<nav class="settings-nav" aria-label="Settings sections">' +
      nav +
      '</nav>' +
      '<div class="settings-panel">' +
      panel +
      '</div>' +
      '</div>' +
      '</div>'
    );
  };

  const render = (state, route) => {
    switch (route.section) {
      case 'overview':
        return renderOverview(state);
      case 'tasks':
        return renderTasks(state, route);
      case 'calendar':
        return renderCalendar(state, route);
      case 'courses':
        return route.parts[1]
          ? renderCourseDetail(state, route)
          : renderCourses(state);
      case 'progress':
        return renderProgress(state, route);
      case 'settings':
        return renderSettings(state, route);
      default:
        return (
          '<div class="page">' +
          emptyState({
            iconName: 'inbox',
            title: 'Page not found',
            description: 'That route does not exist in StudyTrack.',
            action: '<a class="btn btn--primary btn--sm" href="#/overview">Go to Overview</a>',
          }) +
          '</div>'
        );
    }
  };

  window.Views = {
    render,
    taskRow,
    deadlineRow,
    examCard,
    courseCard,
    courseOf,
    emptyState,
    pageHeader,
    priorityBadge,
    statusBadge,
    dateTile,
    courseTile,
    scheduleText,
    statCard,
  };
})();
