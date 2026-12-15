/* ============================================================
   StudyTrack — application shell, routing and interactions
   ============================================================ */

(() => {
  'use strict';

  const D = window.STData;
  const U = window.UI;
  const Views = window.Views;
  const { esc, icon } = U;
  const $ = U.$;
  const $$ = U.$$;
  const dt = D.DateUtil;

  const state = {
    data: D.loadState(),
    route: null,
    focusRemaining: 0,
    focusRunning: false,
    focusInterval: null,
  };

  const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const save = () => D.saveState(state.data);
  const nowISO = () => dt.localISO(new Date());

  const getNested = (object, path) =>
    path.split('.').reduce((value, key) => (value == null ? value : value[key]), object);

  const setNested = (object, path, value) => {
    const keys = path.split('.');
    let cursor = object;
    keys.forEach((key, index) => {
      if (index === keys.length - 1) {
        cursor[key] = value;
      } else {
        if (typeof cursor[key] !== 'object' || cursor[key] === null) cursor[key] = {};
        cursor = cursor[key];
      }
    });
  };

  const reminderLabel = (value) =>
    ({
      none: 'No reminder',
      '1h': '1 hour before',
      '1d': '1 day before',
      '3d': '3 days before',
      '1w': '1 week before',
    }[value] || 'No reminder');

  /* ---------- Theme ---------- */

  const applyTheme = () => {
    const pref = state.data.settings.theme || 'system';
    const resolved =
      pref === 'system' ? (themeQuery.matches ? 'dark' : 'light') : pref;
    document.documentElement.dataset.theme = resolved;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#0B0912' : '#F8FAFC');
  };

  /* ---------- Routing ---------- */

  const readRoute = () => {
    const raw = location.hash && location.hash.startsWith('#/')
      ? location.hash.slice(2)
      : '';
    const [pathPart, queryPart] = raw.split('?');
    const parts = pathPart.split('/').filter(Boolean);
    return {
      section: parts[0] || 'overview',
      parts,
      query: new URLSearchParams(queryPart || ''),
      raw,
    };
  };

  const navigate = (hash) => {
    if (location.hash === hash) {
      render({ keepScroll: false });
    } else {
      location.hash = hash;
    }
  };

  const pageMeta = (route) => {
    if (route.section === 'courses' && route.parts[1]) {
      const course = D.courseById(state.data, route.parts[1]);
      return {
        title: course ? course.name : 'Courses',
        context: course ? 'Courses / ' + course.name : 'Courses',
      };
    }
    const map = {
      overview: { title: 'Overview', context: 'Overview' },
      tasks: { title: 'Tasks', context: 'Tasks' },
      calendar: { title: 'Calendar', context: 'Calendar' },
      courses: { title: 'Courses', context: 'Courses' },
      progress: { title: 'Progress', context: 'Progress' },
      settings: { title: 'Settings', context: 'Settings' },
    };
    return map[route.section] || { title: 'StudyTrack', context: 'StudyTrack' };
  };

  const updateShell = (route) => {
    const meta = pageMeta(route);
    const activeSection = route.section === 'courses' ? 'courses' : route.section;
    document.title = meta.title + ' — StudyTrack';
    document.body.dataset.route = route.section;
    const context = $('#topbar-context');
    if (context) context.textContent = meta.context;

    $$('[data-nav]').forEach((el) => {
      const active = el.dataset.nav === activeSection;
      el.classList.toggle('is-active', active);
      if (active) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    });

    const user = state.data.user;
    const initials = user.initials || U.initials(user.name);
    ['#sidebar-avatar', '#topbar-avatar'].forEach((sel) => {
      const el = $(sel);
      if (el) el.textContent = initials;
    });
    const topbarAvatar = $('#topbar-avatar');
    if (topbarAvatar) {
      topbarAvatar.setAttribute('aria-label', initials + ' — open profile menu');
    }
    const sidebarName = $('#sidebar-name');
    if (sidebarName) sidebarName.textContent = user.name;
    const sidebarTerm = $('#sidebar-term');
    if (sidebarTerm) sidebarTerm.textContent = state.data.term.name;

    const profileButton = $('.profile');
    if (profileButton) {
      profileButton.setAttribute(
        'aria-label',
        initials + ', ' + user.name + ', ' + state.data.term.name + ' — open profile menu'
      );
    }

    const pending = D.pendingTasks(state.data).length;
    const navCount = $('#nav-task-count');
    if (navCount) {
      navCount.textContent = pending;
      navCount.hidden = pending === 0;
    }

    const notifications = D.unreadNotifications(state.data);
    const dot = $('#notif-dot');
    if (dot) dot.hidden = notifications.length === 0;
    const notifBtn = $('.notif-btn');
    if (notifBtn) {
      notifBtn.setAttribute(
        'aria-label',
        notifications.length
          ? 'Notifications, ' + notifications.length + ' unread'
          : 'Notifications'
      );
    }
  };

  const render = ({ keepScroll = false } = {}) => {
    const route = readRoute();
    state.route = route;
    const scrolled = window.scrollY;
    const main = $('#app-main');
    main.innerHTML = Views.render(state.data, route);
    const page = main.querySelector('.page');
    if (page && !keepScroll) page.classList.add('page--enter');
    updateShell(route);
    if (keepScroll) {
      window.scrollTo(0, scrolled);
    } else {
      window.scrollTo(0, 0);
      $('#app-main').focus({ preventScroll: true });
    }
  };

  /* ---------- Sidebar ---------- */

  const openSidebar = () => {
    document.body.classList.add('sidebar-open');
    const scrim = $('#sidebar-scrim');
    if (scrim) scrim.hidden = false;
    const toggle = $('.topbar__menu');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    const first = $('#sidebar .nav-item');
    if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 30);
  };

  const closeSidebar = () => {
    document.body.classList.remove('sidebar-open');
    const scrim = $('#sidebar-scrim');
    if (scrim) scrim.hidden = true;
    const toggle = $('.topbar__menu');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  };

  /* ---------- Notifications ---------- */

  const openNotifications = (anchor) => {
    const items = D.getNotifications(state.data);
    const unread = items.filter(
      (item) => !state.data.notificationsRead.includes(item.id)
    );
    const list = items.length
      ? items
          .map((item) => {
            const isRead = state.data.notificationsRead.includes(item.id);
            return (
              '<button class="notif-item notif-item--' +
              esc(item.tone) +
              (isRead ? '' : ' is-unread') +
              '" type="button" data-action="open-notification" data-notification-id="' +
              esc(item.id) +
              '">' +
              '<span class="notif-item__icon">' +
              icon(item.icon, 18) +
              '</span>' +
              '<span class="notif-item__body">' +
              '<span class="notif-item__title">' +
              esc(item.title) +
              '</span>' +
              '<span class="notif-item__desc">' +
              esc(item.description) +
              '</span>' +
              '</span>' +
              (isRead ? '' : '<span class="notif-item__dot"></span>') +
              '</button>'
            );
          })
          .join('')
      : Views.emptyState({
          iconName: 'bell',
          title: 'You’re all caught up',
          description: 'New reminders and weekly summaries will appear here.',
        });

    const html =
      '<div class="popover__header">' +
      '<div><p class="eyebrow">Inbox</p><h2 class="popover__title">Notifications</h2></div>' +
      (unread.length
        ? '<button class="text-link text-link--muted" type="button" data-action="mark-all-read">Mark all read</button>'
        : '') +
      '</div>' +
      '<div class="notif-list">' +
      list +
      '</div>' +
      '<a class="popover__footer" href="#/settings?tab=notifications">Notification settings' +
      icon('arrow-right', 16) +
      '</a>';

    U.openPopover({
      anchor,
      html,
      className: 'popover--notifications',
      width: 392,
      label: 'Notifications',
      fullWidthMobile: true,
    });
  };

  /* ---------- Profile menu ---------- */

  const openProfileMenu = (anchor) => {
    const user = state.data.user;
    const resolved = document.documentElement.dataset.theme;
    const html =
      '<div class="profile-popover__head">' +
      '<span class="avatar avatar--lg">' +
      esc(user.initials) +
      '</span>' +
      '<div><strong>' +
      esc(user.name) +
      '</strong><span>' +
      esc(user.email) +
      '</span></div>' +
      '</div>' +
      '<div class="menu" role="menu">' +
      '<a class="menu__item" role="menuitem" href="#/settings?tab=profile">' +
      icon('user', 16) +
      '<span>Profile</span></a>' +
      '<a class="menu__item" role="menuitem" href="#/settings?tab=appearance">' +
      icon('palette', 16) +
      '<span>Appearance</span></a>' +
      '<a class="menu__item" role="menuitem" href="#/settings?tab=notifications">' +
      icon('bell-ring', 16) +
      '<span>Notifications</span></a>' +
      '<button class="menu__item" type="button" role="menuitem" data-action="quick-theme">' +
      icon(resolved === 'dark' ? 'sun' : 'moon', 16) +
      '<span>' +
      (resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode') +
      '</span></button>' +
      '<button class="menu__item" type="button" role="menuitem" data-action="help">' +
      icon('circle-help', 16) +
      '<span>Help & shortcuts</span></button>' +
      '</div>' +
      '<div class="popover__divider"></div>' +
      '<div class="menu" role="menu">' +
      '<button class="menu__item" type="button" role="menuitem" data-action="export-data">' +
      icon('download', 16) +
      '<span>Export data</span></button>' +
      '<button class="menu__item menu__item--danger" type="button" role="menuitem" data-action="reset-data">' +
      icon('rotate-ccw', 16) +
      '<span>Reset demo data</span></button>' +
      '</div>';

    U.openPopover({
      anchor,
      html,
      className: 'popover--profile',
      width: 272,
      label: 'Profile menu',
    });
  };

  /* ---------- Menus ---------- */

  const openTaskMenu = (anchor, id) => {
    const task = D.taskById(state.data, id);
    if (!task) return;
    U.openMenu({
      anchor,
      items: [
        { label: 'Open details', icon: 'file-text', action: 'open-task', id },
        { label: 'Edit task', icon: 'pencil', action: 'edit-task', id },
        { label: 'Delete task', icon: 'trash-2', action: 'delete-task', id, tone: 'danger' },
      ],
    });
  };

  const openCourseMenu = (anchor, id) => {
    const course = D.courseById(state.data, id);
    if (!course) return;
    const items = [
      { label: 'Open course', icon: 'book-open', action: 'open-course', id },
      { label: 'Edit course', icon: 'pencil', action: 'edit-course', id },
    ];
    if (course.status === 'archived') {
      items.push({
        label: 'Restore course',
        icon: 'archive-restore',
        action: 'unarchive-course',
        id,
      });
    } else {
      items.push({
        label: 'Archive course',
        icon: 'archive',
        action: 'archive-course',
        id,
      });
    }
    U.openMenu({ anchor, items });
  };

  /* ---------- Task form ---------- */

  const openTaskForm = ({ id = '', type = 'assignment', courseId = '', date = '' } = {}) => {
    const existing = id ? D.taskById(state.data, id) : null;
    if (id && !existing) {
      U.showToast('Task not found.', { tone: 'danger' });
      return;
    }
    const baseDate = existing
      ? new Date(existing.dueAt)
      : date
      ? new Date(date + 'T23:59:00')
      : new Date();
    const dueDate = existing ? dt.dateInputValue(baseDate) : date || dt.dateInputValue(baseDate);
    const dueTime = existing ? dt.timeInputValue(baseDate) : '23:59';
    const selectedType = existing ? existing.type : type;
    const selectedCourse = existing ? existing.courseId : courseId;
    const priority = existing ? existing.priority : 'medium';
    const reminder = existing
      ? existing.reminder
      : state.data.settings.defaultReminder;
    const estimate = existing ? existing.estimatedMinutes : 60;
    const exam = existing && existing.exam ? existing.exam : null;
    const topics = exam && exam.topics ? exam.topics.map((topic) => topic.title).join('\n') : '';

    const courseOptions =
      '<option value="">No course</option>' +
      state.data.courses
        .slice()
        .sort((a, b) => (a.status === b.status ? 0 : a.status === 'active' ? -1 : 1))
        .map(
          (course) =>
            '<option value="' +
            esc(course.id) +
            '"' +
            (selectedCourse === course.id ? ' selected' : '') +
            '>' +
            esc(course.code + ' · ' + course.name) +
            (course.status === 'archived' ? ' (archived)' : '') +
            '</option>'
        )
        .join('');

    const typeOptions = Object.entries(D.taskTypeMeta)
      .map(
        ([value, meta]) =>
          '<option value="' +
          value +
          '"' +
          (selectedType === value ? ' selected' : '') +
          '>' +
          esc(meta.label) +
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
          '</option>'
      )
      .join('');

    const reminderOptions = [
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
          (reminder === value ? ' selected' : '') +
          '>' +
          label +
          '</option>'
      )
      .join('');

    const body =
      '<form id="task-form" class="form" data-form="task" data-task-id="' +
      esc(existing ? existing.id : '') +
      '" novalidate>' +
      '<p class="form-error" data-form-error hidden></p>' +
      '<label class="field"><span class="label">Task title</span>' +
      '<input class="input" name="title" type="text" value="' +
      esc(existing ? existing.title : '') +
      '" placeholder="e.g. Physics lab report" required data-autofocus></label>' +
      '<div class="form-grid">' +
      '<label class="field"><span class="label">Course</span><span class="select-wrap"><select class="select" name="courseId">' +
      courseOptions +
      '</select>' +
      icon('chevron-down', 16) +
      '</span></label>' +
      '<label class="field"><span class="label">Type</span><span class="select-wrap"><select class="select" name="type" data-task-type>' +
      typeOptions +
      '</select>' +
      icon('chevron-down', 16) +
      '</span></label>' +
      '</div>' +
      '<div class="form-grid form-grid--three">' +
      '<label class="field"><span class="label">Due date</span><input class="input" type="date" name="dueDate" value="' +
      esc(dueDate) +
      '" required></label>' +
      '<label class="field"><span class="label">Due time</span><input class="input" type="time" name="dueTime" value="' +
      esc(dueTime) +
      '" required></label>' +
      '<label class="field"><span class="label">Priority</span><span class="select-wrap"><select class="select" name="priority">' +
      priorityOptions +
      '</select>' +
      icon('chevron-down', 16) +
      '</span></label>' +
      '</div>' +
      '<div class="form-grid">' +
      '<label class="field"><span class="label">Reminder</span><span class="select-wrap"><select class="select" name="reminder">' +
      reminderOptions +
      '</select>' +
      icon('chevron-down', 16) +
      '</span></label>' +
      '<label class="field"><span class="label">Estimate (minutes)</span><input class="input" type="number" name="estimatedMinutes" min="0" step="5" value="' +
      esc(estimate) +
      '"></label>' +
      '</div>' +
      '<label class="field"><span class="label">Notes</span><textarea class="textarea" name="notes" rows="3" placeholder="Context, links, or what “done” looks like…">' +
      esc(existing ? existing.notes : '') +
      '</textarea></label>' +
      '<div class="form-section" data-exam-fields' +
      (selectedType === 'exam' ? '' : ' hidden') +
      '>' +
      '<div class="form-section__head"><h3>Exam details</h3><p>Countdown, location, and topics to review.</p></div>' +
      '<div class="form-grid">' +
      '<label class="field"><span class="label">Location</span><input class="input" name="examLocation" type="text" value="' +
      esc(exam && exam.location ? exam.location : '') +
      '" placeholder="e.g. Tech Hall 210"></label>' +
      '<label class="field"><span class="label">Duration (minutes)</span><input class="input" name="examDuration" type="number" min="0" step="5" value="' +
      esc(exam && exam.duration ? exam.duration : 90) +
      '"></label>' +
      '</div>' +
      '<label class="field"><span class="label">Topics to review <span class="label__hint">one per line</span></span><textarea class="textarea" name="examTopics" rows="4" placeholder="Integration by parts&#10;Improper integrals">' +
      esc(topics) +
      '</textarea></label>' +
      '</div>' +
      '</form>';

    U.openModal({
      title: existing ? 'Edit task' : selectedType === 'exam' ? 'Add an exam' : 'New task',
      description: existing
        ? 'Update the details and keep your week accurate.'
        : 'Capture it now. You can refine the details later.',
      body,
      size: 'lg',
      footer:
        '<button class="btn btn--secondary" type="button" data-ui-close="true">Cancel</button>' +
        '<button class="btn btn--primary" type="submit" form="task-form">' +
        icon('check', 16) +
        (existing ? 'Save changes' : 'Create task') +
        '</button>',
      onMount: (modal) => {
        const typeSelect = $('[data-task-type]', modal);
        const examFields = $('[data-exam-fields]', modal);
        if (typeSelect && examFields) {
          typeSelect.addEventListener('change', () => {
            examFields.hidden = typeSelect.value !== 'exam';
          });
        }
      },
    });
  };

  const submitTaskForm = (form) => {
    const error = $('[data-form-error]', form);
    const titleInput = $('[name="title"]', form);
    const dueInput = $('[name="dueDate"]', form);
    const title = String(titleInput.value || '').trim();
    const dueDate = String(dueInput.value || '');
    if (!title) {
      error.textContent = 'Add a title so you can recognize this task later.';
      error.hidden = false;
      titleInput.setAttribute('aria-invalid', 'true');
      titleInput.focus();
      return;
    }
    if (!dueDate) {
      error.textContent = 'Choose a due date.';
      error.hidden = false;
      dueInput.setAttribute('aria-invalid', 'true');
      dueInput.focus();
      return;
    }
    const fd = new FormData(form);
    const id = form.dataset.taskId;
    const existing = id ? D.taskById(state.data, id) : null;
    const type = String(fd.get('type') || 'assignment');
    const dueTime = String(fd.get('dueTime') || '23:59');
    const dueAt = dueDate + 'T' + dueTime + ':00';
    const oldTopics = existing && existing.exam ? existing.exam.topics || [] : [];
    const topicLines = String(fd.get('examTopics') || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const topics = topicLines.map((topicTitle) => {
      const match = oldTopics.find(
        (topic) => topic.title.toLowerCase() === topicTitle.toLowerCase()
      );
      return {
        id: match ? match.id : D.uid('tp'),
        title: topicTitle,
        done: match ? Boolean(match.done) : false,
      };
    });
    const task = existing || {
      id: D.uid('t'),
      status: 'pending',
      completedAt: null,
      createdAt: nowISO(),
    };
    Object.assign(task, {
      title,
      courseId: String(fd.get('courseId') || ''),
      type,
      priority: String(fd.get('priority') || 'medium'),
      dueAt,
      notes: String(fd.get('notes') || '').trim(),
      reminder: String(fd.get('reminder') || 'none'),
      estimatedMinutes: Number(fd.get('estimatedMinutes') || 0),
      updatedAt: nowISO(),
      exam:
        type === 'exam'
          ? {
              location: String(fd.get('examLocation') || '').trim(),
              duration: Number(fd.get('examDuration') || 0),
              topics,
            }
          : null,
    });
    if (!existing) {
      state.data.tasks.push(task);
    }
    save();
    U.closeModal();
    render({ keepScroll: true });
    U.showToast(existing ? 'Task updated.' : 'Task created.', {
      tone: 'success',
    });
  };

  /* ---------- Task detail ---------- */

  const openTaskDetail = (id) => {
    const task = D.taskById(state.data, id);
    if (!task) {
      U.showToast('Task not found.', { tone: 'danger' });
      return;
    }
    const course = D.courseById(state.data, task.courseId);
    const type = D.taskTypeMeta[task.type] || D.taskTypeMeta.assignment;
    const status = D.taskStatus(task);
    const topics = task.exam && task.exam.topics ? task.exam.topics : [];
    const done = topics.filter((topic) => topic.done).length;

    const topicHtml = topics.length
      ? '<div class="detail-section__head"><h3>Topics to review</h3><span data-topic-count>' +
        done +
        ' of ' +
        topics.length +
        ' reviewed</span></div>' +
        '<div class="progress-line"><span class="progress-line__fill" data-topic-fill style="width:' +
        (topics.length ? Math.round((done / topics.length) * 100) : 0) +
        '%"></span></div>' +
        '<div class="topic-list">' +
        topics
          .map(
            (topic) =>
              '<button class="topic-item' +
              (topic.done ? ' is-done' : '') +
              '" type="button" role="checkbox" aria-checked="' +
              (topic.done ? 'true' : 'false') +
              '" data-action="toggle-topic" data-task="' +
              esc(task.id) +
              '" data-topic="' +
              esc(topic.id) +
              '">' +
              '<span class="topic-item__check">' +
              icon('check', 12) +
              '</span>' +
              '<span>' +
              esc(topic.title) +
              '</span></button>'
          )
          .join('') +
        '</div>'
      : '';

    const body =
      '<div class="detail-badges">' +
      Views.statusBadge(task, new Date(), true) +
      Views.priorityBadge(task.priority) +
      '<span class="badge badge--neutral">' +
      icon(type.icon, 12) +
      esc(type.label) +
      '</span>' +
      (course
        ? '<span class="badge badge--lavender">' +
          icon(course.icon || 'book-open', 12) +
          esc(course.code) +
          '</span>'
        : '') +
      '</div>' +
      '<dl class="detail-grid">' +
      '<div><dt>Due</dt><dd>' +
      esc(dt.formatDueExact(task.dueAt)) +
      '</dd></div>' +
      '<div><dt>Reminder</dt><dd>' +
      esc(reminderLabel(task.reminder)) +
      '</dd></div>' +
      '<div><dt>Estimate</dt><dd>' +
      (task.estimatedMinutes
        ? task.estimatedMinutes + ' minutes'
        : 'Not estimated') +
      '</dd></div>' +
      '<div><dt>Status</dt><dd>' +
      (status === 'completed'
        ? 'Completed ' + esc(dt.formatShort(task.completedAt))
        : status === 'overdue'
        ? 'Overdue'
        : 'In progress') +
      '</dd></div>' +
      '</dl>' +
      (task.notes
        ? '<section class="detail-section"><h3>Notes</h3><p class="detail-notes">' +
          esc(task.notes) +
          '</p></section>'
        : '') +
      (task.exam
        ? '<section class="detail-section"><div class="detail-section__head"><h3>Exam details</h3><span>' +
          (task.exam.duration ? task.exam.duration + ' min' : '') +
          '</span></div>' +
          '<div class="detail-exam-meta">' +
          '<span>' +
          icon('map-pin', 16) +
          esc(task.exam.location || 'Location not set') +
          '</span>' +
          '<span>' +
          icon('clock', 16) +
          esc(dt.formatDueExact(task.dueAt)) +
          '</span></div>' +
          topicHtml +
          '</section>'
        : '') +
      '<p class="detail-footnote">Created ' +
      esc(dt.formatShort(task.createdAt)) +
      (task.updatedAt
        ? ' · Updated ' + esc(dt.formatShort(task.updatedAt))
        : '') +
      '</p>';

    const footer =
      '<button class="btn btn--ghost btn--danger-text" type="button" data-action="delete-task" data-id="' +
      esc(task.id) +
      '">' +
      icon('trash-2', 16) +
      'Delete</button>' +
      '<span class="modal__footer-spacer"></span>' +
      '<button class="btn btn--secondary" type="button" data-action="edit-task" data-id="' +
      esc(task.id) +
      '">' +
      icon('pencil', 16) +
      'Edit</button>' +
      '<button class="btn btn--primary" type="button" data-autofocus data-action="toggle-task" data-id="' +
      esc(task.id) +
      '" data-from-modal="true">' +
      icon(task.status === 'completed' ? 'rotate-ccw' : 'check', 16) +
      (task.status === 'completed' ? 'Reopen task' : 'Mark complete') +
      '</button>';

    U.openModal({
      title: task.title,
      description: (course ? course.code + ' · ' : '') + type.label,
      body,
      footer,
      size: 'lg',
      className: 'modal--detail',
    });
  };

  /* ---------- Course form ---------- */

  const openCourseForm = (id = '') => {
    const existing = id ? D.courseById(state.data, id) : null;
    if (id && !existing) {
      U.showToast('Course not found.', { tone: 'danger' });
      return;
    }
    const meetings = existing ? D.getMeetingSlots(existing) : [];
    const days = new Set(meetings.map((meeting) => Number(meeting.day)));
    const start = meetings.length ? meetings[0].start : '09:00';
    const end = meetings.length ? meetings[0].end : '10:15';
    const icons = [
      ['calculator', 'Calculator'],
      ['atom', 'Science'],
      ['globe', 'Humanities'],
      ['languages', 'Language'],
      ['book-open', 'General'],
      ['graduation-cap', 'Seminar'],
    ];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const body =
      '<form id="course-form" class="form" data-form="course" data-course-id="' +
      esc(existing ? existing.id : '') +
      '" novalidate>' +
      '<p class="form-error" data-form-error hidden></p>' +
      '<label class="field"><span class="label">Course name</span><input class="input" name="name" type="text" value="' +
      esc(existing ? existing.name : '') +
      '" placeholder="e.g. Calculus II" required data-autofocus></label>' +
      '<div class="form-grid">' +
      '<label class="field"><span class="label">Course code</span><input class="input" name="code" type="text" value="' +
      esc(existing ? existing.code : '') +
      '" placeholder="MATH 220"></label>' +
      '<label class="field"><span class="label">Instructor</span><input class="input" name="instructor" type="text" value="' +
      esc(existing ? existing.instructor : '') +
      '" placeholder="Dr. Patel"></label>' +
      '</div>' +
      '<label class="field"><span class="label">Course icon</span><span class="select-wrap"><select class="select" name="icon">' +
      icons
        .map(
          ([value, label]) =>
            '<option value="' +
            value +
            '"' +
            (existing && existing.icon === value ? ' selected' : '') +
            '>' +
            label +
            '</option>'
        )
        .join('') +
      '</select>' +
      icon('chevron-down', 16) +
      '</span></label>' +
      '<fieldset class="field"><legend class="label">Meeting days</legend><div class="day-checks">' +
      dayNames
        .map(
          (label, index) =>
            '<label class="day-check"><input type="checkbox" name="days" value="' +
            (index + 1) +
            '"' +
            (days.has(index + 1) ? ' checked' : '') +
            '><span>' +
            label +
            '</span></label>'
        )
        .join('') +
      '</div></fieldset>' +
      '<div class="form-grid">' +
      '<label class="field"><span class="label">Starts</span><input class="input" type="time" name="start" value="' +
      esc(start) +
      '"></label>' +
      '<label class="field"><span class="label">Ends</span><input class="input" type="time" name="end" value="' +
      esc(end) +
      '"></label>' +
      '</div>' +
      '<p class="hint">Meetings appear on your calendar. You can leave the schedule empty.</p>' +
      '</form>';

    U.openModal({
      title: existing ? 'Edit course' : 'New course',
      description: 'Group tasks, exams and class meetings by course.',
      body,
      size: 'md',
      footer:
        '<button class="btn btn--secondary" type="button" data-ui-close="true">Cancel</button>' +
        '<button class="btn btn--primary" type="submit" form="course-form">' +
        icon('check', 16) +
        (existing ? 'Save course' : 'Create course') +
        '</button>',
    });
  };

  const submitCourseForm = (form) => {
    const error = $('[data-form-error]', form);
    const nameInput = $('[name="name"]', form);
    const name = String(nameInput.value || '').trim();
    if (!name) {
      error.textContent = 'Give the course a name.';
      error.hidden = false;
      nameInput.setAttribute('aria-invalid', 'true');
      nameInput.focus();
      return;
    }
    const fd = new FormData(form);
    const days = $$('input[name="days"]:checked', form).map((input) =>
      Number(input.value)
    );
    const start = String(fd.get('start') || '09:00');
    const end = String(fd.get('end') || '10:15');
    if (days.length && start >= end) {
      error.textContent = 'The end time must be after the start time.';
      error.hidden = false;
      const startInput = $('[name="start"]', form);
      startInput.setAttribute('aria-invalid', 'true');
      startInput.focus();
      return;
    }
    const id = form.dataset.courseId;
    const existing = id ? D.courseById(state.data, id) : null;
    const course = existing || {
      id: D.uid('c'),
      status: 'active',
      createdAt: nowISO(),
    };
    Object.assign(course, {
      name,
      code: String(fd.get('code') || '').trim() || 'COURSE',
      instructor: String(fd.get('instructor') || '').trim(),
      icon: String(fd.get('icon') || 'book-open'),
      meetings: days.map((day) => ({ day, start, end })),
    });
    if (!existing) state.data.courses.push(course);
    save();
    U.closeModal();
    render({ keepScroll: true });
    U.showToast(existing ? 'Course updated.' : 'Course created.', {
      tone: 'success',
    });
  };

  /* ---------- Delete / archive ---------- */

  const confirmDeleteTask = (id) => {
    const task = D.taskById(state.data, id);
    if (!task) return;
    U.closeModal();
    U.openConfirm({
      title: 'Delete this task?',
      description:
        '“' +
        task.title +
        '” will be removed. You can undo this right after deleting.',
      confirmLabel: 'Delete task',
      onConfirm: () => {
        const index = state.data.tasks.findIndex((item) => item.id === id);
        const removed = state.data.tasks.splice(index, 1)[0];
        save();
        render({ keepScroll: true });
        U.showToast('Task deleted.', {
          tone: 'danger',
          actionLabel: 'Undo',
          onAction: () => {
            state.data.tasks.splice(index, 0, removed);
            save();
            render({ keepScroll: true });
          },
        });
      },
    });
  };

  const archiveCourse = (id) => {
    const course = D.courseById(state.data, id);
    if (!course) return;
    const previous = course.status;
    course.status = 'archived';
    save();
    render({ keepScroll: true });
    U.showToast('Course archived.', {
      tone: 'default',
      actionLabel: 'Undo',
      onAction: () => {
        course.status = previous;
        save();
        render({ keepScroll: true });
      },
    });
  };

  const unarchiveCourse = (id) => {
    const course = D.courseById(state.data, id);
    if (!course) return;
    course.status = 'active';
    save();
    render({ keepScroll: true });
    U.showToast('Course restored.', { tone: 'success' });
  };

  /* ---------- Completed toggle ---------- */

  const toggleTask = (id, fromModal = false) => {
    const task = D.taskById(state.data, id);
    if (!task) return;
    const wasCompleted = task.status === 'completed';
    const previousCompletedAt = task.completedAt;
    task.status = wasCompleted ? 'pending' : 'completed';
    task.completedAt = wasCompleted ? null : nowISO();
    task.updatedAt = nowISO();
    save();
    if (fromModal) U.closeModal();
    render({ keepScroll: true });
    U.showToast(
      wasCompleted ? 'Task reopened.' : 'Task completed. Nice work.',
      {
        tone: wasCompleted ? 'default' : 'success',
        actionLabel: 'Undo',
        onAction: () => {
          task.status = wasCompleted ? 'completed' : 'pending';
          task.completedAt = wasCompleted ? previousCompletedAt : null;
          task.updatedAt = nowISO();
          save();
          render({ keepScroll: true });
        },
      }
    );
  };

  /* ---------- Day modal ---------- */

  const openDayModal = (isoDate) => {
    const date = new Date(isoDate + 'T12:00:00');
    const tasks = state.data.tasks
      .filter((task) => dt.isSameDay(new Date(task.dueAt), date))
      .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
    const meetings = D.getMeetingsForDate(state.data, date);
    const body =
      (meetings.length
        ? '<section class="detail-section"><h3>Classes</h3><div class="day-classes">' +
          meetings
            .map(
              (item) =>
                '<a class="day-class" href="#/courses/' +
                esc(item.course.id) +
                '">' +
                icon(item.course.icon || 'book-open', 16) +
                '<span class="day-class__name">' +
                esc(item.course.name) +
                '</span><span class="day-class__time">' +
                esc(dt.formatTimeRange(item.meeting.start, item.meeting.end)) +
                '</span></a>'
            )
            .join('') +
          '</div></section>'
        : '') +
      '<section class="detail-section"><h3>Tasks</h3>' +
      (tasks.length
        ? '<div class="deadline-list">' +
          tasks.map((task) => Views.deadlineRow(state.data, task)).join('') +
          '</div>'
        : '<p class="detail-notes">No tasks due on this day.</p>') +
      '</section>';

    U.openModal({
      title: dt.formatLong(date),
      description:
        tasks.length +
        ' task' +
        (tasks.length === 1 ? '' : 's') +
        ' · ' +
        meetings.length +
        ' class' +
        (meetings.length === 1 ? '' : 'es'),
      body,
      size: 'md',
      footer:
        '<button class="btn btn--secondary" type="button" data-ui-close="true">Close</button>' +
        '<button class="btn btn--primary" type="button" data-action="new-task" data-date="' +
        isoDate +
        '">' +
        icon('plus', 16) +
        'New task</button>',
    });
  };

  /* ---------- Search ---------- */

  const renderSearchResults = (query) => {
    const container = $('#search-results');
    if (!container) return;
    const q = String(query || '').trim();
    if (!q) {
      const recent = D.getRecentTasks(state.data, 5);
      container.innerHTML =
        '<p class="search-hint">Recent tasks</p>' +
        (recent.length
          ? recent
              .map((task) => {
                const course = D.courseById(state.data, task.courseId);
                return (
                  '<button class="search-result" type="button" data-action="search-task" data-id="' +
                  esc(task.id) +
                  '">' +
                  '<span class="search-result__icon">' +
                  icon((D.taskTypeMeta[task.type] || D.taskTypeMeta.assignment).icon, 18) +
                  '</span>' +
                  '<span class="search-result__body"><span class="search-result__title">' +
                  esc(task.title) +
                  '</span><span class="search-result__meta">' +
                  esc(course ? course.code : 'No course') +
                  ' · ' +
                  esc(dt.formatDueExact(task.dueAt)) +
                  '</span></span>' +
                  '</button>'
                );
              })
              .join('')
          : '<p class="search-empty">No tasks yet. Create one to get started.</p>');
      return;
    }
    const results = D.search(state.data, q);
    if (!results.tasks.length && !results.courses.length) {
      container.innerHTML =
        '<div class="search-empty"><span>' +
        icon('search', 24) +
        '</span><strong>No results for “' +
        esc(q) +
        '”</strong><p>Try a course code, task title, or instructor.</p></div>';
      return;
    }
    container.innerHTML =
      (results.tasks.length
        ? '<p class="search-hint">Tasks</p>' +
          results.tasks
            .map((task) => {
              const course = D.courseById(state.data, task.courseId);
              return (
                '<button class="search-result" type="button" data-action="search-task" data-id="' +
                esc(task.id) +
                '">' +
                '<span class="search-result__icon">' +
                icon((D.taskTypeMeta[task.type] || D.taskTypeMeta.assignment).icon, 18) +
                '</span>' +
                '<span class="search-result__body"><span class="search-result__title">' +
                esc(task.title) +
                '</span><span class="search-result__meta">' +
                esc(course ? course.code : 'No course') +
                ' · ' +
                esc(dt.formatDueExact(task.dueAt)) +
                '</span></span>' +
                '</button>'
              );
            })
            .join('')
        : '') +
      (results.courses.length
        ? '<p class="search-hint">Courses</p>' +
          results.courses
            .map(
              (course) =>
                '<button class="search-result" type="button" data-action="search-course" data-id="' +
                esc(course.id) +
                '">' +
                '<span class="search-result__icon search-result__icon--course">' +
                icon(course.icon || 'book-open', 18) +
                '</span>' +
                '<span class="search-result__body"><span class="search-result__title">' +
                esc(course.name) +
                '</span><span class="search-result__meta">' +
                esc(course.code) +
                ' · ' +
                esc(course.instructor) +
                '</span></span>' +
                '</button>'
            )
            .join('')
        : '');
  };

  const openSearch = () => {
    U.openModal({
      title: 'Search StudyTrack',
      description: 'Find tasks, courses and exams.',
      size: 'md',
      className: 'modal--search',
      body:
        '<label class="search-field search-field--lg">' +
        icon('search', 20) +
        '<input id="global-search-input" type="search" placeholder="Search tasks, courses, instructors…" autocomplete="off" data-autofocus aria-label="Search StudyTrack">' +
        '<kbd class="kbd">Esc</kbd>' +
        '</label>' +
        '<div class="search-results" id="search-results"></div>',
      footer: '',
      onMount: () => {
        renderSearchResults('');
        const input = $('#global-search-input');
        if (input) {
          input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
              const first = $('#search-results .search-result');
              if (first) first.click();
            }
          });
        }
      },
    });
  };

  /* ---------- Focus timer ---------- */

  const formatSeconds = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  const stopFocus = () => {
    if (state.focusInterval) {
      window.clearInterval(state.focusInterval);
      state.focusInterval = null;
    }
    state.focusRunning = false;
  };

  const updateFocusUI = () => {
    const display = $('#focus-display');
    const toggle = $('[data-action="focus-toggle"]');
    if (display) display.textContent = formatSeconds(state.focusRemaining);
    if (toggle) {
      toggle.innerHTML =
        icon(state.focusRunning ? 'pause' : 'play', 16) +
        (state.focusRunning ? 'Pause' : state.focusRemaining === 0 ? 'Restart' : 'Start');
      toggle.classList.toggle('is-running', state.focusRunning);
    }
    const hint = $('#focus-hint');
    if (hint) {
      hint.textContent = state.focusRunning
        ? 'Stay with one thing. You can pause at any time.'
        : state.focusRemaining === 0
        ? 'Session complete. Take a short break.'
        : 'A quiet timer for deep work.';
    }
  };

  const startFocus = () => {
    if (state.focusRunning) {
      stopFocus();
      updateFocusUI();
      return;
    }
    if (state.focusRemaining === 0) {
      state.focusRemaining = (Number(state.data.settings.focusMinutes) || 25) * 60;
    }
    state.focusRunning = true;
    state.focusInterval = window.setInterval(() => {
      state.focusRemaining -= 1;
      if (state.focusRemaining <= 0) {
        state.focusRemaining = 0;
        stopFocus();
        updateFocusUI();
        U.showToast('Focus session complete. Take a breather.', {
          tone: 'success',
        });
        return;
      }
      updateFocusUI();
    }, 1000);
    updateFocusUI();
  };

  const resetFocus = () => {
    stopFocus();
    state.focusRemaining = (Number(state.data.settings.focusMinutes) || 25) * 60;
    updateFocusUI();
  };

  const openFocusTimer = () => {
    stopFocus();
    state.focusRemaining = (Number(state.data.settings.focusMinutes) || 25) * 60;
    U.openModal({
      title: 'Focus session',
      description: 'A small, quiet space for deep work.',
      size: 'sm',
      className: 'modal--focus',
      body:
        '<div class="focus-timer">' +
        '<span class="focus-timer__eyebrow">' +
        esc(state.data.settings.focusMinutes) +
        '-minute session</span>' +
        '<span class="focus-timer__display" id="focus-display" role="timer" aria-live="off">' +
        formatSeconds(state.focusRemaining) +
        '</span>' +
        '<p class="focus-timer__hint" id="focus-hint">A quiet timer for deep work.</p>' +
        '<div class="focus-timer__actions">' +
        '<button class="btn btn--primary" type="button" data-action="focus-toggle">' +
        icon('play', 16) +
        'Start</button>' +
        '<button class="btn btn--secondary" type="button" data-action="focus-reset">' +
        icon('rotate-ccw', 16) +
        'Reset</button>' +
        '</div>' +
        '<p class="focus-timer__note">Put your phone face down. Pick one task. Begin.</p>' +
        '</div>',
      footer:
        '<button class="btn btn--ghost" type="button" data-ui-close="true">Close</button>',
      onMount: () => updateFocusUI(),
      onClose: stopFocus,
    });
  };

  /* ---------- Help ---------- */

  const openHelp = () => {
    U.openModal({
      title: 'Help & shortcuts',
      description: 'A quick orientation to StudyTrack.',
      size: 'md',
      body:
        '<div class="help-grid">' +
        '<section class="help-block"><h3>Start here</h3><ul><li>Add courses to keep tasks organized.</li><li>Create a task with a due date and priority.</li><li>Check the dashboard each morning for what’s next.</li><li>Use Progress on Sundays to plan the week ahead.</li></ul></section>' +
        '<section class="help-block"><h3>Keyboard</h3><ul class="shortcut-list"><li><span>Open search</span><kbd>⌘ K</kbd></li><li><span>Quick search</span><kbd>/</kbd></li><li><span>Close dialog</span><kbd>Esc</kbd></li><li><span>Move through dialog</span><kbd>Tab</kbd></li></ul></section>' +
        '</div>' +
        '<p class="settings-note">' +
        icon('info', 16) +
        'StudyTrack Demo stores data locally in your browser. Export a JSON backup from Settings → Term & data.</p>',
      footer:
        '<button class="btn btn--primary" type="button" data-ui-close="true">Got it</button>',
    });
  };

  /* ---------- Settings helpers ---------- */

  const setTheme = (value) => {
    state.data.settings.theme = value;
    save();
    applyTheme();
    render({ keepScroll: true });
  };

  const toggleSetting = (button) => {
    const key = button.dataset.key;
    if (!key) return;
    const current = Boolean(getNested(state.data.settings, key));
    setNested(state.data.settings, key, !current);
    save();
    button.classList.toggle('is-on', !current);
    button.setAttribute('aria-checked', String(!current));
    updateShell(state.route || readRoute());
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state.data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'studytrack-export-' + dt.dateInputValue(new Date()) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    U.showToast('Your data was exported.', { tone: 'success' });
  };

  const confirmReset = () => {
    U.openConfirm({
      title: 'Reset demo data?',
      description:
        'This restores the original sample courses and tasks. Your current changes will be lost.',
      confirmLabel: 'Reset data',
      onConfirm: () => {
        state.data = D.resetState();
        applyTheme();
        render({ keepScroll: false });
        U.showToast('Demo data restored.', { tone: 'success' });
      },
    });
  };

  /* ---------- Form submissions ---------- */

  const showFormError = (form, message, focusEl) => {
    const error = $('[data-form-error]', form);
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
    if (focusEl) {
      focusEl.setAttribute('aria-invalid', 'true');
      focusEl.focus();
    }
  };

  const submitProfile = (form) => {
    const fd = new FormData(form);
    const firstName = String(fd.get('firstName') || '').trim();
    const lastName = String(fd.get('lastName') || '').trim();
    if (!firstName || !lastName) {
      showFormError(form, 'Add your first and last name.', $('[name="firstName"]', form));
      return;
    }
    state.data.user.firstName = firstName;
    state.data.user.lastName = lastName;
    state.data.user.name = firstName + ' ' + lastName;
    state.data.user.initials = U.initials(state.data.user.name);
    state.data.user.email = String(fd.get('email') || '').trim();
    state.data.user.institution = String(fd.get('institution') || '').trim();
    state.data.user.level = String(fd.get('level') || 'University');
    save();
    render({ keepScroll: true });
    U.showToast('Profile updated.', { tone: 'success' });
  };

  const submitTerm = (form) => {
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const start = String(fd.get('start') || '');
    const end = String(fd.get('end') || '');
    if (!name || !start || !end) {
      showFormError(form, 'Complete the term name and dates.', $('[name="name"]', form));
      return;
    }
    if (start > end) {
      showFormError(form, 'The end date must be after the start date.', $('[name="start"]', form));
      return;
    }
    state.data.term = { name, start, end };
    save();
    render({ keepScroll: true });
    U.showToast('Term updated.', { tone: 'success' });
  };

  /* ---------- Global events ---------- */

  const handleTaskFilter = (select) => {
    const q = new URLSearchParams(state.route ? state.route.query : '');
    const view = q.get('view') || 'today';
    q.set('view', view);
    const value = select.value;
    if (value) q.set(select.dataset.filter, value);
    else q.delete(select.dataset.filter);
    navigate('#/tasks?' + q.toString());
  };

  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) {
      const navLink = event.target.closest('a[href^="#/"]');
      if (navLink) {
        closeSidebar();
        U.closePopover();
      }
      return;
    }
    const action = actionEl.dataset.action;
    event.preventDefault();
    U.closePopover();

    switch (action) {
      case 'open-sidebar':
        openSidebar();
        break;
      case 'close-sidebar':
        closeSidebar();
        break;
      case 'notifications':
        openNotifications(actionEl);
        break;
      case 'profile-menu':
        openProfileMenu(actionEl);
        break;
      case 'open-search':
        openSearch();
        break;
      case 'new-task':
        openTaskForm({
          type: actionEl.dataset.type || 'assignment',
          courseId: actionEl.dataset.course || '',
          date: actionEl.dataset.date || '',
        });
        break;
      case 'new-course':
        openCourseForm();
        break;
      case 'open-task':
        openTaskDetail(actionEl.dataset.id);
        break;
      case 'toggle-task':
        toggleTask(
          actionEl.dataset.id,
          actionEl.dataset.fromModal === 'true'
        );
        break;
      case 'edit-task':
        U.closeModal();
        openTaskForm({ id: actionEl.dataset.id });
        break;
      case 'delete-task':
        confirmDeleteTask(actionEl.dataset.id);
        break;
      case 'task-menu':
        openTaskMenu(actionEl, actionEl.dataset.id);
        break;
      case 'course-menu':
        openCourseMenu(actionEl, actionEl.dataset.id);
        break;
      case 'open-course':
        navigate('#/courses/' + actionEl.dataset.id);
        break;
      case 'edit-course':
        U.closeModal();
        openCourseForm(actionEl.dataset.id);
        break;
      case 'archive-course':
        archiveCourse(actionEl.dataset.id);
        break;
      case 'unarchive-course':
        unarchiveCourse(actionEl.dataset.id);
        break;
      case 'open-day':
        openDayModal(actionEl.dataset.date);
        break;
      case 'help':
        openHelp();
        break;
      case 'focus-timer':
        openFocusTimer();
        break;
      case 'focus-toggle':
        startFocus();
        break;
      case 'focus-reset':
        resetFocus();
        break;
      case 'set-theme':
        setTheme(actionEl.dataset.themeChoice);
        break;
      case 'toggle-setting':
        toggleSetting(actionEl);
        break;
      case 'quick-theme': {
        const current = document.documentElement.dataset.theme;
        setTheme(current === 'dark' ? 'light' : 'dark');
        U.showToast(
          current === 'dark' ? 'Light mode on.' : 'Dark mode on.',
          { tone: 'default' }
        );
        break;
      }
      case 'export-data':
        exportData();
        break;
      case 'reset-data':
        confirmReset();
        break;
      case 'mark-all-read': {
        const items = D.getNotifications(state.data);
        items.forEach((item) => {
          if (!state.data.notificationsRead.includes(item.id)) {
            state.data.notificationsRead.push(item.id);
          }
        });
        save();
        updateShell(state.route || readRoute());
        openNotifications($('.notif-btn'));
        break;
      }
      case 'open-notification': {
        const id = actionEl.dataset.notificationId;
        const item = D.getNotifications(state.data).find((entry) => entry.id === id);
        if (!item) break;
        if (!state.data.notificationsRead.includes(id)) {
          state.data.notificationsRead.push(id);
          save();
          updateShell(state.route || readRoute());
        }
        if (item.taskId) openTaskDetail(item.taskId);
        else if (item.route) navigate(item.route);
        break;
      }
      case 'search-task':
        U.closeModal();
        openTaskDetail(actionEl.dataset.id);
        break;
      case 'search-course':
        U.closeModal();
        navigate('#/courses/' + actionEl.dataset.id);
        break;
      case 'toggle-topic': {
        const task = D.taskById(state.data, actionEl.dataset.task);
        if (!task || !task.exam) break;
        const topic = task.exam.topics.find(
          (entry) => entry.id === actionEl.dataset.topic
        );
        if (!topic) break;
        topic.done = !topic.done;
        save();
        actionEl.classList.toggle('is-done', topic.done);
        actionEl.setAttribute('aria-checked', String(topic.done));
        const done = task.exam.topics.filter((entry) => entry.done).length;
        const count = $('[data-topic-count]');
        if (count) {
          count.textContent =
            done + ' of ' + task.exam.topics.length + ' reviewed';
        }
        const fill = $('[data-topic-fill]');
        if (fill) {
          fill.style.width = task.exam.topics.length
            ? Math.round((done / task.exam.topics.length) * 100) + '%'
            : '0%';
        }
        break;
      }
      default:
        break;
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.matches('[data-filter]')) {
      handleTaskFilter(target);
      return;
    }
    if (target.matches('[data-setting]')) {
      const key = target.dataset.setting;
      const raw = target.value;
      const value = key === 'focusMinutes' ? Number(raw) : raw;
      setNested(state.data.settings, key, value);
      save();
      if (key === 'weekStart') {
        U.showToast(
          'Week now starts on ' + (value === 'monday' ? 'Monday' : 'Sunday') + '.',
          { tone: 'default' }
        );
      }
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.matches('[data-task-search]')) {
      const query = target.value.trim().toLowerCase();
      let visible = 0;
      $$('[data-task-row]').forEach((row) => {
        const match = !query || row.dataset.search.includes(query);
        row.hidden = !match;
        if (match) visible += 1;
      });
      $$('[data-task-group]').forEach((group) => {
        const any = group.querySelector('[data-task-row]:not([hidden])');
        group.hidden = !any;
      });
      const empty = $('[data-filter-empty]');
      if (empty) empty.hidden = !query || visible > 0;
      return;
    }
    if (target.id === 'global-search-input') {
      renderSearchResults(target.value);
    }
  });

  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!form.matches('[data-form]')) return;
    event.preventDefault();
    const type = form.dataset.form;
    if (type === 'task') submitTaskForm(form);
    else if (type === 'course') submitCourseForm(form);
    else if (type === 'profile') submitProfile(form);
    else if (type === 'term') submitTerm(form);
  });

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return;
    const isEditable =
      event.target instanceof Element &&
      event.target.matches('input, textarea, select, [contenteditable="true"]');
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
      return;
    }
    if (event.key === '/' && !isEditable && !U.isModalOpen() && !U.isPopoverOpen()) {
      event.preventDefault();
      openSearch();
      return;
    }
    if (event.key === 'Escape') {
      if (U.isModalOpen() || U.isPopoverOpen()) return;
      if (document.body.classList.contains('sidebar-open')) {
        closeSidebar();
        const toggle = $('.topbar__menu');
        if (toggle) toggle.focus({ preventScroll: true });
      }
    }
  });

  window.addEventListener('hashchange', () => {
    U.closePopover();
    U.closeModal();
    closeSidebar();
    render({ keepScroll: false });
  });

  themeQuery.addEventListener('change', () => {
    if (state.data.settings.theme === 'system') applyTheme();
  });

  applyTheme();
  if (!location.hash || !location.hash.startsWith('#/')) {
    history.replaceState(null, '', '#/overview');
  }
  render({ keepScroll: false });
})();
