/* ============================================================
   StudyTrack — UI primitives: icons, modals, popovers, toasts
   ============================================================ */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (value) =>
    String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const icon = (name, size = 20, cls = '') =>
    window.Icons.svg(name, size, cls);

  const initials = (name) =>
    String(name || '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'ST';

  /* ---------- Toast ---------- */

  const showToast = (
    message,
    { tone = 'default', actionLabel = '', onAction = null, duration = 5000 } = {}
  ) => {
    const root = $('#toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast toast--' + tone;
    const toneIcon =
      tone === 'success'
        ? 'circle-check'
        : tone === 'danger'
        ? 'triangle-alert'
        : tone === 'info'
        ? 'info'
        : 'check';
    el.innerHTML =
      '<span class="toast__icon">' +
      icon(toneIcon, 18) +
      '</span>' +
      '<span class="toast__message">' +
      esc(message) +
      '</span>' +
      (actionLabel
        ? '<button class="toast__action" type="button">' + esc(actionLabel) + '</button>'
        : '');
    root.appendChild(el);

    let timeout = null;
    const dismiss = () => {
      if (timeout) clearTimeout(timeout);
      el.classList.remove('is-visible');
      window.setTimeout(() => el.remove(), 160);
    };
    const start = () => {
      timeout = window.setTimeout(dismiss, duration);
    };
    el.addEventListener('mouseenter', () => {
      if (timeout) clearTimeout(timeout);
    });
    el.addEventListener('mouseleave', start);
    const actionBtn = $('.toast__action', el);
    if (actionBtn) {
      actionBtn.addEventListener('click', () => {
        if (onAction) onAction();
        dismiss();
      });
    }
    requestAnimationFrame(() => el.classList.add('is-visible'));
    start();
  };

  /* ---------- Modal ---------- */

  let modalState = null;
  let lastModalFocus = null;

  const focusables = (root) =>
    $$(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      root
    ).filter((el) => el.offsetParent !== null || el.getClientRects().length);

  const openModal = ({
    title,
    description = '',
    body = '',
    footer = '',
    size = 'md',
    className = '',
    onMount = null,
    onClose = null,
    initialFocus = null,
  }) => {
    closeModal({ silent: true });
    const root = $('#modal-root');
    lastModalFocus = document.activeElement;
    root.innerHTML =
      '<div class="modal-backdrop" data-ui-backdrop="true">' +
      '<div class="modal modal--' +
      esc(size) +
      ' ' +
      esc(className) +
      '" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
      '<header class="modal__header">' +
      '<div class="modal__heading">' +
      '<h2 class="modal__title" id="modal-title">' +
      esc(title) +
      '</h2>' +
      (description
        ? '<p class="modal__description">' + esc(description) + '</p>'
        : '') +
      '</div>' +
      '<button class="modal__close" type="button" data-ui-close="true" aria-label="Close dialog">' +
      icon('x', 20) +
      '</button>' +
      '</header>' +
      (body ? '<div class="modal__body">' + body + '</div>' : '') +
      (footer ? '<footer class="modal__footer">' + footer + '</footer>' : '') +
      '</div></div>';
    document.body.classList.add('is-locked');
    modalState = { onClose };
    const modal = $('.modal', root);
    if (onMount) onMount(modal);
    const preferred =
      (initialFocus && $(initialFocus, modal)) || $('[data-autofocus]', modal);
    const target = preferred || focusables(modal)[0] || modal;
    window.setTimeout(() => target.focus({ preventScroll: true }), 30);
  };

  const closeModal = ({ silent = false } = {}) => {
    const root = $('#modal-root');
    if (!root || !root.innerHTML) return;
    const callback = modalState && modalState.onClose;
    root.innerHTML = '';
    document.body.classList.remove('is-locked');
    modalState = null;
    if (callback) callback();
    if (!silent && lastModalFocus && document.contains(lastModalFocus)) {
      lastModalFocus.focus({ preventScroll: true });
    }
    lastModalFocus = null;
  };

  const openConfirm = ({
    title,
    description,
    confirmLabel = 'Delete',
    cancelLabel = 'Cancel',
    tone = 'danger',
    onConfirm,
  }) => {
    openModal({
      title,
      description,
      size: 'sm',
      footer:
        '<button class="btn btn--secondary" type="button" data-ui-close="true" data-autofocus>' +
        esc(cancelLabel) +
        '</button>' +
        '<button class="btn btn--' +
        (tone === 'danger' ? 'danger' : 'primary') +
        '" type="button" data-ui-confirm="true">' +
        esc(confirmLabel) +
        '</button>',
      onMount: (modal) => {
        const confirm = $('[data-ui-confirm]', modal);
        confirm.addEventListener('click', () => {
          closeModal({ silent: true });
          if (onConfirm) onConfirm();
        });
      },
    });
  };

  /* ---------- Popover / menu ---------- */

  let popoverState = null;
  let lastPopoverFocus = null;

  const positionPanel = (panel, anchor, width, fullWidthMobile) => {
    if (!anchor || !document.contains(anchor)) return;
    const rect = anchor.getBoundingClientRect();
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const margin = 16;
    if (fullWidthMobile && viewportW < 640) {
      panel.style.width = viewportW - 32 + 'px';
      panel.style.left = '16px';
      panel.style.top = '64px';
      return;
    }
    const w = Math.min(width, viewportW - 32);
    panel.style.width = w + 'px';
    const measured = panel.getBoundingClientRect();
    let left = rect.right - w;
    left = Math.max(margin, Math.min(left, viewportW - w - margin));
    let top = rect.bottom + 8;
    if (top + measured.height > viewportH - margin) {
      top = Math.max(margin, rect.top - measured.height - 8);
    }
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  };

  const openPopover = ({
    anchor,
    html,
    className = '',
    width = 360,
    role = 'dialog',
    label = 'Panel',
    fullWidthMobile = false,
    onMount = null,
  }) => {
    closePopover({ silent: true });
    const root = $('#popover-root');
    lastPopoverFocus = document.activeElement;
    root.innerHTML =
      '<div class="popover-scrim" data-ui-popover-close="true"></div>' +
      '<div class="popover ' +
      esc(className) +
      '" role="' +
      esc(role) +
      '" aria-label="' +
      esc(label) +
      '">' +
      html +
      '</div>';
    popoverState = { anchor };
    const panel = $('.popover', root);
    positionPanel(panel, anchor, width, fullWidthMobile);
    if (onMount) onMount(panel);
    const first = $('[data-autofocus]', panel) || focusables(panel)[0];
    if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 30);
  };

  const closePopover = ({ silent = false } = {}) => {
    const root = $('#popover-root');
    if (!root || !root.innerHTML) return;
    root.innerHTML = '';
    popoverState = null;
    if (!silent && lastPopoverFocus && document.contains(lastPopoverFocus)) {
      lastPopoverFocus.focus({ preventScroll: true });
    }
    lastPopoverFocus = null;
  };

  const openMenu = ({ anchor, items, width = 208 }) => {
    const html =
      '<div class="menu" role="menu">' +
      items
        .map(
          (item) =>
            '<button class="menu__item' +
            (item.tone === 'danger' ? ' menu__item--danger' : '') +
            '" type="button" role="menuitem" data-action="' +
            esc(item.action) +
            '" data-id="' +
            esc(item.id || '') +
            '">' +
            icon(item.icon || 'circle', 16) +
            '<span>' +
            esc(item.label) +
            '</span>' +
            '</button>'
        )
        .join('') +
      '</div>';
    openPopover({
      anchor,
      html,
      className: 'popover--menu',
      width,
      role: 'menu',
      label: 'Actions',
    });
  };

  /* ---------- Global UI listeners ---------- */

  document.addEventListener('click', (event) => {
    const closeBtn = event.target.closest('[data-ui-close]');
    if (closeBtn) {
      event.preventDefault();
      closeModal();
      return;
    }
    const backdrop = event.target.closest('[data-ui-backdrop]');
    if (backdrop && event.target === backdrop) {
      closeModal();
      return;
    }
    const scrim = event.target.closest('[data-ui-popover-close]');
    if (scrim) {
      closePopover();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const popoverRoot = $('#popover-root');
      if (popoverRoot && popoverRoot.innerHTML) {
        closePopover();
        event.preventDefault();
        return;
      }
      const modalRoot = $('#modal-root');
      if (modalRoot && modalRoot.innerHTML) {
        closeModal();
        event.preventDefault();
        return;
      }
    }
    if (event.key !== 'Tab') return;
    const modal = $('#modal-root .modal');
    if (!modal) return;
    const items = focusables(modal);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (!popoverState) return;
    const panel = $('#popover-root .popover');
    if (panel) {
      positionPanel(panel, popoverState.anchor, panel.offsetWidth, false);
    }
  });

  window.UI = {
    $,
    $$,
    esc,
    icon,
    initials,
    showToast,
    openModal,
    closeModal,
    openConfirm,
    openPopover,
    closePopover,
    openMenu,
    isModalOpen: () => Boolean($('#modal-root .modal')),
    isPopoverOpen: () => Boolean($('#popover-root .popover')),
  };
})();
