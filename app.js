/* Speakout LMS proposal: shared app shell (sidebar, top bar, preview notice). */
(function () {
  const I = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    funnel: '<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.7.8 2.8 2.6 3 5.2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4z"/><path d="M20 4h-6a3 3 0 0 0-1 .2M20 4v13.5h-6.5"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
    check: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8.5 15l2.5 2.5 4.5-5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/><path d="M6 6l9-3 2 3"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    teach: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.3-1-1.6-1-2.6 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
  };
  const svg = (k, s) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s || 1.8}" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
  window.SO_ICON = svg;

  const NAV = [
    ['Overview', [
      ['dashboard', 'Director dashboard', 'home'],
      ['reports', 'Reports and analytics', 'chart']
    ]],
    ['Students', [
      ['admissions', 'Admissions and leads', 'funnel'],
      ['students', 'Students', 'users'],
      ['batches', 'Batches and timetable', 'layers'],
      ['attendance', 'Attendance', 'check']
    ]],
    ['Learning', [
      ['courses', 'Courses and curriculum', 'book'],
      ['classroom', 'Online classroom', 'video'],
      ['assessments', 'Tests and certificates', 'award']
    ]],
    ['Operations', [
      ['finance', 'Fees and finance', 'wallet'],
      ['staff', 'Teachers and staff', 'brief'],
      ['communication', 'Messages and notices', 'chat'],
      ['settings', 'Settings and roles', 'cog']
    ]],
    ['Portals', [
      ['student-portal', 'Student app view', 'phone'],
      ['teacher-portal', 'Teacher view', 'teach']
    ]]
  ];

  const app = document.querySelector('.app');
  if (!app) return;
  const page = app.dataset.page;
  const optional = (app.dataset.optional || '').split(',');

  let nav = `<a class="brand" href="index.html" aria-label="Speakout home"><img class="logo-plate" src="logo-wordmark.png" alt="Speakout"><span>Learning Management</span></a>`;
  NAV.forEach(([g, items]) => {
    nav += `<div class="nav-group">${g}</div>`;
    items.forEach(([id, label, ic]) => {
      nav += `<a class="nav-link${id === page ? ' active' : ''}" href="${id}.html">${svg(ic)}<span>${label}</span></a>`;
    });
  });
  nav += `<div class="back"><a class="nav-link" href="index.html">${svg('back')}<span>Back to proposal</span></a><a class="nav-link" href="style-guide.html">${svg('palette')}<span>Brand style guide</span></a></div>`;

  const aside = document.createElement('aside');
  aside.className = 'sidebar';
  aside.innerHTML = nav;
  app.prepend(aside);

  const main = app.querySelector('.main');
  const role = app.dataset.role || 'Director';
  const initials = app.dataset.user || 'SD';
  const top = document.createElement('header');
  top.className = 'topbar';
  top.innerHTML = `
    <button class="icon-btn menu-btn" aria-label="Open menu">${svg('menu')}</button>
    <div class="search">${svg('search').replace('<svg', '<svg width="16" height="16"')}<span>Search students, batches, invoices...</span></div>
    <div class="spacer"></div>
    <div class="branch">Main campus, Chattogram</div>
    <div class="icon-btn" aria-label="Notifications">${svg('bell').replace('<svg', '<svg width="18" height="18"')}<span class="dot"></span></div>
    <div class="row"><div class="avatar">${initials}</div><div class="small" style="line-height:1.2"><b style="color:var(--navy)">${role}</b><br><span class="muted">Signed in</span></div></div>`;
  const bar = document.createElement('div');
  bar.className = 'preview-bar';
  bar.innerHTML = `<b>Proposal preview.</b><span>All names and figures on this screen are sample data, shown to illustrate how the system will look and work.</span>`;
  main.prepend(bar);
  main.prepend(top);

  top.querySelector('.menu-btn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
  document.addEventListener('click', e => {
    if (document.body.classList.contains('nav-open') && !e.target.closest('.sidebar') && !e.target.closest('.menu-btn')) document.body.classList.remove('nav-open');
  });

  // Simple tab switching: <div data-tabs> .tab[data-t] and [data-panel]
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const tabs = group.querySelectorAll('.tab');
    tabs.forEach(t => t.addEventListener('click', () => {
      tabs.forEach(x => x.classList.toggle('active', x === t));
      document.querySelectorAll(`[data-panel-group="${group.dataset.tabs}"] [data-panel]`).forEach(p => {
        p.hidden = p.dataset.panel !== t.dataset.t;
      });
    }));
  });
  // Chip / radio-card toggles (visual only)
  document.querySelectorAll('.chips[data-single], .radio-cards').forEach(g => {
    g.addEventListener('click', e => {
      const c = e.target.closest('.chip, .radio-card');
      if (!c) return;
      g.querySelectorAll('.chip, .radio-card').forEach(x => x.classList.remove('on'));
      c.classList.add('on');
    });
  });
})();
