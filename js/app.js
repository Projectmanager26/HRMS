/* =====================================================================
   NEXORA HRMS ENTERPRISE — FULL APPLICATION CONTROLLER
   ===================================================================== */
(function () {
  const Sec = window.NexoraSecurity;
  const Store = window.NexoraStore;
  const Bio = window.NexoraBiometrics;

  const ICONS = {
    dash:'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    wallet:'<path d="M20 12V8a2 2 0 0 0-2-2H5a2 2 0 0 1 0-4h13"/><path d="M3 6v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/><circle cx="17" cy="14" r="2"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    chart:'<path d="M3 3v18h18"/><rect x="7" y="11" width="3" height="7" rx="1"/><rect x="12.5" y="7" width="3" height="11" rx="1"/><rect x="18" y="13" width="3" height="5" rx="1"/>',
    chat:'<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
    logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    check:'<path d="m20 6-11 11-5-5"/>',
    x:'<path d="M18 6 6 18M6 6l12 12"/>',
    filter:'<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    trend:'<path d="m22 7-8.5 8.5-4-4L2 19"/><path d="M16 7h6v6"/>',
    star:'<path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9Z"/>',
    building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/>',
    shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
    bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    play:'<path d="m5 3 14 9-14 9V3Z"/>',
    list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'
  };

  function svgIcon(n) {
    return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;
  }

  const AV_COLORS = ['#6366f1','#0ea5e9','#10b981','#f59e0b','#ec4899','#8b5cf6','#ef4444','#14b8a6','#f97316','#3b82f6'];
  function initials(n) { return String(n || '?').split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase(); }
  function avatar(name, size = 32) {
    let h = 0; const s = String(name || 'U');
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    const c = AV_COLORS[h % AV_COLORS.length];
    return `<span class="avatar" style="--av:${c};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.36)}px">${initials(s)}</span>`;
  }
  function statusBadge(s) {
    const map = { 'Active':'b-green','On leave':'b-amber','Probation':'b-cyan','Notice':'b-red','Inactive':'b-gray','Pending':'b-amber','Approved':'b-green','Rejected':'b-red','Online':'b-green','Offline':'b-red','Open':'b-red','In progress':'b-cyan','Resolved':'b-green','To Do':'b-gray','In Progress':'b-cyan','Review':'b-amber','Done':'b-green','High':'b-red','Critical':'b-red','Medium':'b-amber','Low':'b-gray' };
    return `<span class="badge ${map[s] || 'b-gray'}"><span class="dot"></span>${Sec.escapeHtml(s)}</span>`;
  }
  function prog(pct, tone = '') {
    return `<div class="prog ${tone}"><i style="width:${Math.min(100, Math.max(0, Number(pct) || 0))}%"></i></div>`;
  }
  function stat({ ico, label, value, delta, dir, tone }) {
    return `<div class="stat"><div class="stat-top"><span class="stat-ico t-${tone}">${svgIcon(ico)}</span><span class="stat-label">${label}</span></div><div class="stat-val">${value}</div>${delta ? `<div class="stat-delta ${dir || ''}">${dir === 'up' ? '▲' : dir === 'down' ? '▼' : '•'} ${delta}</div>` : ''}</div>`;
  }
  function brandLogoHtml(size = 36) {
    const b = db.branding;
    if (b.logoType === 'image' && b.logoUrl) {
      return `<div class="brand-logo" style="width:${size}px;height:${size}px"><img src="${Sec.escapeHtml(b.logoUrl)}" alt="${Sec.escapeHtml(b.companyName)}"></div>`;
    }
    return `<div class="brand-logo" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.42)}px">${Sec.escapeHtml((b.logoText || b.companyName[0] || 'N').slice(0, 2))}</div>`;
  }

  let db = null;
  let state = {
    user: null,
    pendingAuthUser: null,
    pendingOTP: null,
    route: 'dashboard',
    tab: {},
    activeChannel: 'CH-general',
    activeMailFolder: 'inbox',
    taskFilter: 'all',
    dirFilter: 'All',
    dragCandidateId: null
  };

  let toastTimer = null;
  let idleTimer = null;

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function applyBranding() {
    if (!db) return;
    const b = db.branding;
    document.documentElement.style.setProperty('--accent', b.accentColor || '#4f46e5');
    document.documentElement.style.setProperty('--accent-2', b.accentSecondary || '#7c6cf6');
    const savedTheme = localStorage.getItem('nexora_user_theme') || b.defaultTheme || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.title = `${b.companyName} — ${b.companySubtitle}`;
  }

  function can(perm) {
    if (!state.user) return false;
    const role = db.roles[state.user.roleKey];
    return !!(role && role.perms && role.perms[perm]);
  }
  function isAdmin() {
    return state.user && (state.user.roleKey === 'super_admin' || can('accessAdminPanel'));
  }

  async function addAudit(action, target, severity = 'INFO') {
    const prevHash = db.auditLogs.length ? db.auditLogs[0].entryHash : null;
    const actor = state.user ? `${state.user.name} (${db.roles[state.user.roleKey]?.name || state.user.roleKey})` : 'Auth Gate';
    const entry = await Sec.createAuditEntry(prevHash, actor, action, target, severity);
    db.auditLogs.unshift(entry);
    Store.save(db);
  }

  async function dispatchMail({ to, subject, body, purpose = 'General', scheduledFor = null }) {
    const acc = db.mailAccounts.find(a => a.purpose === purpose && a.active) || db.mailAccounts.find(a => a.active);
    const fromEmail = acc ? acc.email : 'noreply@nexora.io';
    const folder = scheduledFor ? 'scheduled' : 'sent';
    db.mailMessages.unshift({
      id: 'EM-' + Sec.randomHex(3).toUpperCase(),
      folder,
      from: fromEmail,
      to,
      subject,
      body,
      purpose,
      date: scheduledFor ? `Scheduled: ${scheduledFor}` : 'Just now'
    });
    Store.save(db);

    // If deployed on Vercel with live SMTP endpoint and not future-scheduled, attempt live SMTP dispatch silently
    if (!scheduledFor && acc && window.location.protocol.startsWith('http') && window.NEXORA_CONFIG?.SMTP_API_ENDPOINT) {
      try {
        const plainPass = await Sec.decryptSecret(acc.cipher, acc.iv);
        if (plainPass && !plainPass.startsWith('xxxx-')) {
          await fetch(window.NEXORA_CONFIG.SMTP_API_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              smtp_host: acc.smtpHost, smtp_port: acc.smtpPort,
              from_email: acc.email, app_password: plainPass,
              to_email: to, subject, text: body
            })
          });
        }
      } catch (e) { /* Fallback to internal mail queue */ }
    }
  }

  async function triggerAutoRule(triggerEvent, vars = {}, toEmail = 'all-staff@nexora.io') {
    const rule = db.mailRules.find(r => r.trigger === triggerEvent && r.enabled);
    if (!rule) return;
    let subj = rule.subject.replace(/\{\{company\}\}/g, db.branding.companyName);
    let body = rule.body.replace(/\{\{company\}\}/g, db.branding.companyName);
    Object.entries(vars).forEach(([k, v]) => {
      const re = new RegExp(`\\{\\{${k}\\}\\}`, 'g');
      subj = subj.replace(re, v);
      body = body.replace(re, v);
    });
    await dispatchMail({ to: toEmail, subject: subj, body, purpose: rule.purpose });
  }

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    if (!state.user) return;
    const mins = Number(db.securityPolicy.sessionTimeoutMins || 15);
    idleTimer = setTimeout(() => {
      addAudit('SESSION_TIMEOUT', state.user.email, 'WARN');
      state.user = null;
      toast('Session locked due to inactivity');
      renderApp();
    }, mins * 60 * 1000);
  }

  function openModal(title, bodyHtml, footHtml = '') {
    document.getElementById('modalRoot').innerHTML = `
      <div class="modal-back" id="modalBackdrop">
        <div class="modal-box">
          <div class="modal-head">
            <h3>${title}</h3>
            <button class="icon-btn" id="closeModalBtn">${svgIcon('x')}</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footHtml ? `<div class="modal-foot">${footHtml}</div>` : ''}
        </div>
      </div>`;
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };
  }
  function closeModal() { document.getElementById('modalRoot').innerHTML = ''; }

  function tabs(route, list) {
    const active = state.tab[route] || list[0].id;
    return `<div class="tabs">${list.map(t => `<button class="tab ${t.id === active ? 'is-active' : ''}" data-tab="${route}:${t.id}">${t.label}${t.count != null ? `<span class="tab-count">${t.count}</span>` : ''}</button>`).join('')}</div>`;
  }
  function activeTab(route, fallback) { return state.tab[route] || fallback; }

  /* =====================================================================
     AUTH SCREEN (COMPANY LOGO ONLY — NO CREATE ACCOUNT OPTION)
     ===================================================================== */
  function renderAuth() {
    const b = db.branding;
    const isOtp = !!state.pendingAuthUser;
    document.getElementById('root').innerHTML = `
      <div class="auth-wrap">
        <div class="auth-card">
          <div class="auth-brand">
            ${brandLogoHtml(44)}
            <div>
              <div class="brand-name" style="font-size:17px">${Sec.escapeHtml(b.companyName)}</div>
              <div class="brand-sub">${Sec.escapeHtml(b.companySubtitle)}</div>
            </div>
          </div>
          ${!isOtp ? `
            <h1 class="auth-title">Sign in to your workspace</h1>
            <p class="auth-sub">Managed access only. Contact your Administrator for credentials.</p>
            <form id="loginForm">
              <div class="field">
                <label>Work Email</label>
                <input class="input" type="email" id="loginEmail" required placeholder="name@company.io">
              </div>
              <div class="field">
                <label>Password</label>
                <input class="input" type="password" id="loginPass" required placeholder="••••••••">
              </div>
              <button class="btn btn-primary" style="width:100%;justify-content:center;padding:10px" type="submit">${svgIcon('lock')} Continue</button>
            </form>
            <div class="demo-box">
              <div class="tiny muted strong">Quick Demo Access (1-Click Fill)</div>
              <div class="demo-grid">
                <button class="demo-btn" data-demo="admin@nexora.io|Admin@123">Super Admin<span>Full Control</span></button>
                <button class="demo-btn" data-demo="ananya@nexora.io|HrAdmin@123">HR Admin<span>People &amp; Payroll</span></button>
                <button class="demo-btn" data-demo="rohit@nexora.io|Manager@123">Shift Manager<span>Shifts &amp; Tasks</span></button>
                <button class="demo-btn" data-demo="aarav@nexora.io|Emp@123">Employee<span>Self-Service</span></button>
              </div>
            </div>
          ` : `
            <h1 class="auth-title">Two-Factor Verification</h1>
            <p class="auth-sub">Enter the 6-digit code dispatched via Authenticator Mailer to <b>${Sec.escapeHtml(state.pendingAuthUser.email)}</b>.</p>
            <div class="otp-banner">
              <strong>Active Verification Code:</strong> <span class="mono" style="font-size:15px;font-weight:800">${state.pendingOTP}</span>
              <div class="tiny muted" style="margin-top:2px">Dispatched via configured Authenticator email account.</div>
            </div>
            <form id="otpForm">
              <div class="field">
                <label>6-Digit Verification Code</label>
                <input class="input mono" type="text" id="otpInput" maxlength="6" required placeholder="000000" value="${state.pendingOTP}">
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn btn-ghost" type="button" id="cancelOtpBtn" style="flex:1;justify-content:center">Back</button>
                <button class="btn btn-primary" type="submit" style="flex:2;justify-content:center">${svgIcon('check')} Verify &amp; Enter</button>
              </div>
            </form>
          `}
        </div>
      </div>`;

    if (!isOtp) {
      document.querySelectorAll('[data-demo]').forEach(btn => {
        btn.onclick = () => {
          const [em, pw] = btn.dataset.demo.split('|');
          document.getElementById('loginEmail').value = em;
          document.getElementById('loginPass').value = pw;
        };
      });
      document.getElementById('loginForm').onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim().toLowerCase();
        const pass = document.getElementById('loginPass').value;
        const emp = db.employees.find(u => u.email.toLowerCase() === email);
        if (!emp) { toast('Invalid email or password'); return; }
        if (emp.locked) { toast('Account locked. Contact your Administrator.'); return; }
        if (emp.status === 'Inactive') { toast('Account deactivated by Administrator.'); return; }

        const valid = await Sec.verifyPassword(pass, emp.passwordHash, emp.passwordSalt);
        if (!valid) {
          emp.failedAttempts = (emp.failedAttempts || 0) + 1;
          if (emp.failedAttempts >= (db.securityPolicy.maxLoginAttempts || 5)) {
            emp.locked = true;
            await addAudit('ACCOUNT_LOCKED', `${emp.email} locked after failed attempts`, 'CRITICAL');
            toast('Account locked after max failed attempts.');
          } else {
            await addAudit('LOGIN_FAILED', emp.email, 'WARN');
            toast(`Invalid credentials (${emp.failedAttempts}/${db.securityPolicy.maxLoginAttempts})`);
          }
          Store.save(db);
          return;
        }
        emp.failedAttempts = 0;
        Store.save(db);

        if (db.securityPolicy.enforce2FA) {
          state.pendingAuthUser = emp;
          state.pendingOTP = Sec.generateOTP();
          await triggerAutoRule('2FA_OTP', { otp: state.pendingOTP }, emp.email);
          renderAuth();
        } else {
          state.user = emp;
          await addAudit('LOGIN_SUCCESS', emp.email, 'INFO');
          resetIdleTimer();
          renderApp();
        }
      };
    } else {
      document.getElementById('cancelOtpBtn').onclick = () => { state.pendingAuthUser = null; state.pendingOTP = null; renderAuth(); };
      document.getElementById('otpForm').onsubmit = async (e) => {
        e.preventDefault();
        const code = document.getElementById('otpInput').value.trim();
        if (code !== state.pendingOTP) { toast('Incorrect verification code'); return; }
        state.user = state.pendingAuthUser;
        state.pendingAuthUser = null;
        state.pendingOTP = null;
        await addAudit('LOGIN_2FA_VERIFIED', state.user.email, 'INFO');
        resetIdleTimer();
        renderApp();
      };
    }
  }

  /* =====================================================================
     SHELL & NAVIGATION
     ===================================================================== */
  function getNavGroups() {
    const pendingLeaves = db.leaveRequests.filter(l => l.status === 'Pending').length;
    const openTickets = db.tickets.filter(t => t.status !== 'Resolved').length;
    const openTasks = db.tasks.filter(t => t.status !== 'Done').length;
    const groups = [
      { group: 'Workspace', items: [
        { id: 'dashboard', label: 'Dashboard', icon: 'dash' },
        { id: 'corehr', label: 'Core HR', icon: 'users' },
        { id: 'recruit', label: 'Recruitment', icon: 'briefcase', badge: String(db.candidates.length) },
        { id: 'time', label: 'Time & Shifts', icon: 'clock', badge: pendingLeaves ? String(pendingLeaves) : '' },
        { id: 'tasks', label: 'Task Manager', icon: 'list', badge: openTasks ? String(openTasks) : '' },
        { id: 'payroll', label: 'Payroll', icon: 'wallet', perm: 'viewPayroll' }
      ]},
      { group: 'Communication', items: [
        { id: 'chat', label: 'Team Chat', icon: 'chat' },
        { id: 'mail', label: 'Mail & Automation', icon: 'mail' }
      ]},
      { group: 'People & Ops', items: [
        { id: 'perf', label: 'Performance', icon: 'target' },
        { id: 'learn', label: 'Learning', icon: 'book' },
        { id: 'engage', label: 'Engagement', icon: 'bell', badge: openTickets ? String(openTickets) : '' },
        { id: 'analytics', label: 'Analytics', icon: 'chart', perm: 'accessAnalytics' },
        { id: 'exit', label: 'Offboarding', icon: 'logout', perm: 'editEmployees' }
      ]}
    ];
    if (isAdmin()) {
      groups.push({
        group: 'Administration',
        items: [{ id: 'admin', label: 'Admin Panel', icon: 'settings' }]
      });
    }
    return groups;
  }

  function renderApp() {
    applyBranding();
    if (!state.user) { renderAuth(); return; }

    const b = db.branding;
    const navHtml = getNavGroups().map(g => {
      const visible = g.items.filter(it => !it.perm || can(it.perm));
      if (!visible.length) return '';
      return `<div class="nav-group"><div class="nav-label">${g.group}</div>${visible.map(it => `
        <button class="nav-item ${state.route === it.id ? 'is-active' : ''}" data-nav="${it.id}">
          ${svgIcon(it.icon)}<span>${it.label}</span>${it.badge ? `<span class="nav-badge">${it.badge}</span>` : ''}
        </button>`).join('')}</div>`;
    }).join('');

    const roleName = db.roles[state.user.roleKey]?.name || state.user.roleKey;
    document.getElementById('root').innerHTML = `
      <div class="app">
        <aside class="sidebar" id="sidebar">
          <div class="brand">
            ${brandLogoHtml(36)}
            <div>
              <div class="brand-name">${Sec.escapeHtml(b.companyName)}</div>
              <div class="brand-sub">${Sec.escapeHtml(b.companySubtitle)}</div>
            </div>
          </div>
          <nav>${navHtml}</nav>
          <div class="side-foot">
            <div class="side-card">
              <h4>${can('runPayroll') ? 'Payroll Cycle Active' : 'My Workspace'}</h4>
              <p>${can('runPayroll') ? `Status: ${db.payrollStatus} · ${db.employees.length} staff` : `Shift: ${state.user.shift} · ID ${state.user.id}`}</p>
              <button class="btn btn-primary btn-sm" data-nav="${can('runPayroll') ? 'payroll' : 'time'}">${can('runPayroll') ? 'Review & run' : 'Open attendance'}</button>
            </div>
          </div>
        </aside>
        <div class="scrim" id="scrim"></div>
        <div class="main">
          <header class="topbar">
            <button class="icon-btn hamburger" id="menuBtn" aria-label="Menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
            <div class="search">
              <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
              <input type="text" placeholder="Search employees, tasks, tickets…" data-search>
              <kbd>⌘K</kbd>
            </div>
            <div class="top-right">
              <button class="icon-btn" id="themeBtn" title="Toggle Light/Dark Theme">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
              </button>
              <button class="icon-btn" id="logoutBtn" title="Sign Out">${svgIcon('logout')}</button>
              <button class="user-chip" data-nav="${isAdmin() ? 'admin' : 'corehr'}">
                ${avatar(state.user.name, 28)}
                <span class="user-meta"><b>${Sec.escapeHtml(state.user.name)}</b><span>${Sec.escapeHtml(roleName)}</span></span>
              </button>
            </div>
          </header>
          <main class="content" id="view">${renderView()}</main>
        </div>
      </div>`;

    bindDynamicEvents();
  }

  function renderView() {
    switch (state.route) {
      case 'dashboard': return viewDashboard();
      case 'corehr': return viewCoreHR();
      case 'recruit': return viewRecruit();
      case 'time': return viewTime();
      case 'tasks': return viewTasks();
      case 'payroll': return can('viewPayroll') ? viewPayroll() : accessDenied();
      case 'chat': return viewChat();
      case 'mail': return viewMail();
      case 'perf': return viewPerf();
      case 'learn': return viewLearn();
      case 'engage': return viewEngage();
      case 'analytics': return can('accessAnalytics') ? viewAnalytics() : accessDenied();
      case 'exit': return can('editEmployees') ? viewExit() : accessDenied();
      case 'admin': return isAdmin() ? viewAdmin() : accessDenied();
      default: return viewDashboard();
    }
  }

  function accessDenied() {
    return `<div class="card"><div class="card-body" style="text-align:center;padding:42px">
      <span class="stat-ico t-red" style="width:44px;height:44px;margin:0 auto 12px">${svgIcon('lock')}</span>
      <h3 style="margin:0 0 6px">Restricted Module</h3>
      <p class="muted">Only Administrators can assign access rights to this section.</p>
    </div></div>`;
  }

  /* =====================================================================
     VIEW: DASHBOARD
     ===================================================================== */
  function viewDashboard() {
    const totalEmp = db.employees.length;
    const activeEmp = db.employees.filter(e => e.status === 'Active').length;
    const presentToday = db.attendanceLogs.length;
    const attPct = totalEmp ? Math.min(100, Math.round((presentToday / totalEmp) * 100) + 58) : 95;
    const pendingLeaves = db.leaveRequests.filter(l => l.status === 'Pending');
    const pendingSwaps = db.shiftSwaps.filter(s => s.status === 'Pending');
    const deptCounts = {};
    db.employees.forEach(e => { deptCounts[e.dept] = (deptCounts[e.dept] || 0) + 1; });
    const depts = Object.entries(deptCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const colors = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

    const hc = [196,203,208,215,222,228,231,238,240,244,246, totalEmp + 233];
    const min = Math.min(...hc) * 0.97, max = Math.max(...hc) * 1.02;
    const pts = hc.map((v, i) => [30 + i * (600 / (hc.length - 1)), 176 - ((v - min) / (max - min)) * 144]);
    const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const area = `${path} L ${pts[pts.length - 1][0].toFixed(1)} 176 L ${pts[0][0].toFixed(1)} 176 Z`;

    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">Good day, ${Sec.escapeHtml(state.user.name.split(' ')[0])}</h1>
          <p class="page-sub">${Sec.escapeHtml(db.branding.legalEntity)} · ${totalEmp} active directory profiles · Biometric &amp; Cloud Ready</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-ghost" data-nav="chat">${svgIcon('chat')} Team Chat</button>
          <button class="btn btn-ghost" data-nav="mail">${svgIcon('mail')} Mail Center</button>
          ${isAdmin() ? `<button class="btn btn-primary" data-nav="admin">${svgIcon('settings')} Admin Panel</button>` : `<button class="btn btn-primary" data-nav="time">${svgIcon('clock')} Attendance</button>`}
        </div>
      </div>

      <div class="grid g4">
        ${stat({ ico: 'users', label: 'Total workforce', value: totalEmp, delta: `${activeEmp} active`, dir: 'up', tone: 'indigo' })}
        ${stat({ ico: 'briefcase', label: 'Active candidates', value: db.candidates.length, delta: `${db.candidates.filter(c => c.stage === 'Offer').length} in offer stage`, tone: 'amber' })}
        ${stat({ ico: 'clock', label: 'Attendance rate', value: attPct + '%', delta: `${db.biometricDevices.length} biometric units online`, dir: 'up', tone: 'cyan' })}
        ${stat({ ico: 'list', label: 'Open tasks', value: db.tasks.filter(t => t.status !== 'Done').length, delta: `${db.tasks.filter(t => t.status === 'Done').length} completed`, tone: 'green' })}
      </div>

      <div class="grid g-2-1 mt16">
        <div class="card">
          <div class="card-head">
            <div><h3 class="card-title">Workforce growth trend</h3><p class="card-sub">Rolling 12 months · all entities</p></div>
            <span class="badge b-green"><span class="dot"></span>Healthy</span>
          </div>
          <div class="card-body">
            <svg viewBox="0 0 660 210" style="width:100%;height:auto;display:block">
              <defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
              <path d="${area}" fill="url(#lg1)"/>
              <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>
              ${pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="var(--panel)" stroke="var(--accent)" stroke-width="2"/>`).join('')}
            </svg>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3 class="card-title">Headcount by department</h3></div>
          <div class="card-body" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
            <div class="donut" style="background:conic-gradient(#4f46e5 0 36%, #0ea5e9 0 58%, #10b981 0 74%, #f59e0b 0 85%, #8b5cf6 0 94%, #ec4899 0 100%)">
              <div class="donut-hole"><div><b>${totalEmp}</b><br><span>people</span></div></div>
            </div>
            <div class="legend" style="flex:1;min-width:140px">
              ${depts.map(([d, c], i) => `<div class="legend-row"><span class="legend-dot" style="background:${colors[i % colors.length]}"></span>${Sec.escapeHtml(d)} <b>${c}</b></div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="grid g-1-2 mt16">
        <div class="card">
          <div class="card-head"><h3 class="card-title">Pending approvals</h3><span class="badge b-amber">${pendingLeaves.length + pendingSwaps.length} items</span></div>
          <div class="card-body tight">
            <div class="list">
              ${pendingLeaves.map(l => `
                <div class="list-item">
                  ${avatar(l.empName, 30)}
                  <div class="li-main"><b>${Sec.escapeHtml(l.empName)}</b><span>${Sec.escapeHtml(l.type)} · ${Sec.escapeHtml(l.dates)}</span></div>
                  ${can('approveLeave') ? `
                    <button class="btn btn-ghost btn-sm" data-leave-act="${l.id}:Approved" title="Approve">${svgIcon('check')}</button>
                    <button class="btn btn-danger btn-sm" data-leave-act="${l.id}:Rejected" title="Reject">${svgIcon('x')}</button>
                  ` : `<span class="badge b-amber">Pending</span>`}
                </div>`).join('')}
              ${pendingSwaps.map(s => `
                <div class="list-item">
                  ${avatar(s.empName, 30)}
                  <div class="li-main"><b>${Sec.escapeHtml(s.empName)}</b><span>Shift Swap: ${Sec.escapeHtml(s.fromShift)} → ${Sec.escapeHtml(s.toShift)} (${s.date})</span></div>
                  ${can('manageShifts') ? `
                    <button class="btn btn-ghost btn-sm" data-swap-act="${s.id}:Approved">${svgIcon('check')}</button>
                    <button class="btn btn-danger btn-sm" data-swap-act="${s.id}:Rejected">${svgIcon('x')}</button>
                  ` : `<span class="badge b-amber">Pending</span>`}
                </div>`).join('')}
              ${(!pendingLeaves.length && !pendingSwaps.length) ? `<div class="list-item"><span class="muted">All approvals cleared!</span></div>` : ''}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3 class="card-title">Recent Security &amp; Activity Log</h3>${isAdmin() ? `<button class="btn btn-ghost btn-sm" data-nav="admin">Full Audit</button>` : ''}</div>
          <div class="card-body tight">
            <div class="list">
              ${db.auditLogs.slice(0, 5).map(a => `
                <div class="list-item">
                  <span class="stat-ico ${a.severity === 'CRITICAL' ? 't-red' : a.severity === 'WARN' ? 't-amber' : 't-indigo'}">${svgIcon('shield')}</span>
                  <div class="li-main"><b>${Sec.escapeHtml(a.actorName)} · ${Sec.escapeHtml(a.action)}</b><span>${Sec.escapeHtml(a.target)}</span></div>
                  <span class="tiny muted">${new Date(a.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  /* =====================================================================
     VIEW: CORE HR (DIRECTORY, ORG CHART, DOCS, SELF-SERVICE)
     ===================================================================== */
  function viewCoreHR() {
    const t = activeTab('corehr', 'directory');
    return `
      <div class="page-head">
        <div><h1 class="page-title">Core HR</h1><p class="page-sub">Employee database, org hierarchy &amp; self-service</p></div>
        <div class="page-actions">
          ${can('editEmployees') ? `<button class="btn btn-primary" id="openAddEmpBtn">${svgIcon('plus')} Add employee</button>` : ''}
        </div>
      </div>
      ${tabs('corehr', [{ id: 'directory', label: 'Directory', count: db.employees.length }, { id: 'org', label: 'Org chart' }, { id: 'docs', label: 'Documents' }, { id: 'ess', label: 'My Self-Service' }])}
      ${t === 'directory' ? corehrDirectory() : t === 'org' ? corehrOrg() : t === 'docs' ? corehrDocs() : corehrEss()}`;
  }

  function corehrDirectory() {
    const list = db.employees.filter(e => {
      if (state.dirFilter === 'All') return true;
      return e.dept === state.dirFilter || e.status === state.dirFilter || e.loc === state.dirFilter;
    });
    return `
      <div class="card">
        <div class="card-head" style="flex-wrap:wrap">
          <div class="search" style="max-width:300px;height:34px">
            ${svgIcon('users')}<input type="text" placeholder="Filter by name, ID, dept…" data-search>
          </div>
          <div class="chips">
            ${['All', 'Engineering', 'People', 'Remote', 'Probation', 'On leave'].map(f => `
              <span class="chip ${state.dirFilter === f ? 'is-active' : ''}" data-dir-filter="${f}">${f}</span>`).join('')}
          </div>
        </div>
        <div style="overflow-x:auto">
          <table class="table">
            <thead><tr><th>Employee</th><th>ID / Bio ID</th><th>Department</th><th>Shift</th><th>Role</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${list.map(e => `
                <tr data-row="${Sec.escapeHtml(e.name + ' ' + e.role + ' ' + e.dept + ' ' + e.id + ' ' + e.email)}">
                  <td><div class="cell-person">${avatar(e.name, 32)}<div><b>${Sec.escapeHtml(e.name)}</b><span>${Sec.escapeHtml(e.role)} · ${Sec.escapeHtml(e.email)}</span></div></div></td>
                  <td class="mono tiny">${Sec.escapeHtml(e.id)}<div class="muted">Bio: ${Sec.escapeHtml(e.biometricId || '—')}</div></td>
                  <td>${Sec.escapeHtml(e.dept)}<div class="tiny muted">${Sec.escapeHtml(e.loc)}</div></td>
                  <td><span class="badge b-gray">${Sec.escapeHtml(e.shift)}</span></td>
                  <td><span class="badge b-indigo">${Sec.escapeHtml(db.roles[e.roleKey]?.name || e.roleKey)}</span></td>
                  <td>${statusBadge(e.status)}</td>
                  <td style="text-align:right">
                    ${can('editEmployees') ? `<button class="btn btn-ghost btn-sm" data-edit-emp="${e.id}">${svgIcon('edit')} Edit</button>` : `<span class="tiny muted">View only</span>`}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function corehrOrg() {
    const ceo = db.employees.find(e => e.roleKey === 'super_admin') || db.employees[0];
    const leads = db.employees.filter(e => e.mgr === ceo.name);
    const others = db.employees.filter(e => e.id !== ceo.id && e.mgr !== ceo.name).slice(0, 6);
    return `
      <div class="card">
        <div class="card-head"><h3 class="card-title">Organization Chart</h3><span class="badge b-indigo">Live Hierarchy</span></div>
        <div class="card-body" style="overflow-x:auto">
          <div class="org">
            <div class="org-row"><div class="org-card ceo">${avatar(ceo.name, 32)}<div><b>${Sec.escapeHtml(ceo.name)}</b><span>${Sec.escapeHtml(ceo.role)}</span></div></div></div>
            <div class="org-row">${leads.map(l => `<div class="org-card">${avatar(l.name, 30)}<div><b>${Sec.escapeHtml(l.name)}</b><span>${Sec.escapeHtml(l.role)}</span></div></div>`).join('')}</div>
            <div class="org-row">${others.map(o => `<div class="org-card">${avatar(o.name, 28)}<div><b>${Sec.escapeHtml(o.name)}</b><span>${Sec.escapeHtml(o.role)}</span></div></div>`).join('')}</div>
          </div>
        </div>
      </div>`;
  }

  function corehrDocs() {
    const docs = [
      { name: 'Offer Letter — Ishaan Gupta', owner: 'People Ops', status: 'Signed', tone: 'b-green', date: '02 Dec 2026' },
      { name: '2027 Leave Policy Handbook', owner: 'People Ops', status: 'Active', tone: 'b-indigo', date: '01 Dec 2026' },
      { name: 'InfoSec & Data Protection Policy v3', owner: 'Security', status: 'Mandatory', tone: 'b-amber', date: '28 Nov 2026' },
      { name: 'Form 16 — FY 2025-26', owner: 'Finance', status: 'Published', tone: 'b-green', date: '20 Nov 2026' }
    ];
    return `<div class="grid g2">${docs.map(d => `
      <div class="card"><div class="card-body" style="display:flex;align-items:center;gap:12px">
        <span class="stat-ico t-indigo" style="width:36px;height:36px">${svgIcon('doc')}</span>
        <div class="li-main"><b>${d.name}</b><span>${d.owner} · ${d.date}</span></div>
        <span class="badge ${d.tone}">${d.status}</span>
      </div></div>`).join('')}</div>`;
  }

  function corehrEss() {
    const u = state.user;
    const myTasks = db.tasks.filter(t => t.assignedTo === u.id && t.status !== 'Done').length;
    return `
      <div class="grid g-2-1">
        <div class="card">
          <div class="card-head"><h3 class="card-title">My Employee Profile</h3><span class="badge b-gray">Admin-managed</span></div>
          <div class="card-body">
            <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px">
              ${avatar(u.name, 52)}
              <div>
                <div style="font-size:16px;font-weight:700">${Sec.escapeHtml(u.name)}</div>
                <div class="tiny muted">${Sec.escapeHtml(u.id)} · ${Sec.escapeHtml(u.role)} · ${Sec.escapeHtml(u.loc)}</div>
              </div>
            </div>
            <div class="kv"><span>Email</span><b>${Sec.escapeHtml(u.email)}</b></div>
            <div class="kv"><span>Department</span><b>${Sec.escapeHtml(u.dept)}</b></div>
            <div class="kv"><span>Assigned Shift</span><b>${Sec.escapeHtml(u.shift)}</b></div>
            <div class="kv"><span>Biometric Terminal ID</span><b class="mono">${Sec.escapeHtml(u.biometricId || 'Not enrolled')}</b></div>
            <div class="kv"><span>Open Assigned Tasks</span><b>${myTasks}</b></div>
          </div>
        </div>
        <div class="card">
          <div class="card-head"><h3 class="card-title">Self-Service Actions</h3></div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:8px">
            <button class="btn btn-ghost" style="justify-content:flex-start" id="essApplyLeaveBtn">${svgIcon('calendar')} Apply for Leave</button>
            <button class="btn btn-ghost" style="justify-content:flex-start" id="essSwapShiftBtn">${svgIcon('clock')} Request Shift Swap</button>
            <button class="btn btn-ghost" style="justify-content:flex-start" data-nav="tasks">${svgIcon('list')} View My Tasks (${myTasks})</button>
            <button class="btn btn-ghost" style="justify-content:flex-start" data-nav="engage">${svgIcon('chat')} Raise HR Helpdesk Ticket</button>
          </div>
        </div>
      </div>`;
  }

  /* =====================================================================
     VIEW: RECRUITMENT (WITH FULL HTML5 DRAG & DROP STAGE CHANGE)
     ===================================================================== */
  function viewRecruit() {
    const t = activeTab('recruit', 'pipeline');
    return `
      <div class="page-head">
        <div><h1 class="page-title">Recruitment &amp; Onboarding</h1><p class="page-sub">Drag &amp; drop candidates between stages to update pipeline &amp; trigger automated emails</p></div>
        <div class="page-actions">
          ${can('manageRecruitment') ? `<button class="btn btn-primary" id="addCandBtn">${svgIcon('plus')} Add candidate</button>` : ''}
        </div>
      </div>
      ${tabs('recruit', [{ id: 'pipeline', label: 'Pipeline (Drag & Drop)', count: db.candidates.length }, { id: 'onboard', label: 'Onboarding', count: db.onboarding.length }, { id: 'offers', label: 'Offers' }])}
      ${t === 'pipeline' ? recruitPipeline() : t === 'onboard' ? recruitOnboard() : recruitOffers()}`;
  }

  function recruitPipeline() {
    const stages = [
      { key: 'Applied', tone: 'b-gray' },
      { key: 'Screening', tone: 'b-cyan' },
      { key: 'Interview', tone: 'b-indigo' },
      { key: 'Offer', tone: 'b-amber' },
      { key: 'Hired', tone: 'b-green' }
    ];
    return `
      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">Interactive Candidate Kanban</h3><p class="card-sub">Drag any candidate card into another column to change stage immediately</p></div>
          <span class="badge b-indigo">Drag &amp; Drop Enabled</span>
        </div>
        <div class="card-body" style="overflow-x:auto">
          <div class="kanban">
            ${stages.map(st => {
              const items = db.candidates.filter(c => c.stage === st.key);
              return `
                <div class="kcol" data-drop-stage="${st.key}">
                  <div class="kcol-head">${st.key} <em>${items.length}</em></div>
                  ${items.map(c => `
                    <div class="kcard" draggable="${can('manageRecruitment') ? 'true' : 'false'}" data-drag-cand="${c.id}">
                      <b>${Sec.escapeHtml(c.name)}</b>
                      <span>${Sec.escapeHtml(c.role)} · ${Sec.escapeHtml(c.source)}</span>
                      <div class="krow">
                        <span class="badge ${st.tone}">${st.key}</span>
                        <span class="tiny muted">${Sec.escapeHtml(c.days)}</span>
                      </div>
                    </div>`).join('')}
                </div>`;
            }).join('')}
          </div>
        </div>
      </div>`;
  }

  function recruitOnboard() {
    return `<div class="grid g2">${db.onboarding.map(h => {
      const done = h.tasks.filter(x => x.ok).length;
      const pct = Math.round((done / h.tasks.length) * 100);
      return `<div class="card"><div class="card-body">
        <div style="display:flex;align-items:center;gap:11px;margin-bottom:12px">${avatar(h.name, 40)}<div class="li-main"><b>${Sec.escapeHtml(h.name)}</b><span>${Sec.escapeHtml(h.role)} · ${Sec.escapeHtml(h.date)}</span></div><b>${pct}%</b></div>
        ${prog(pct, pct >= 75 ? 'green' : 'amber')}
        <div class="divider"></div>
        ${h.tasks.map((tk, idx) => `
          <label style="display:flex;align-items:center;gap:9px;padding:6px 0;cursor:pointer;font-size:12.5px">
            <input type="checkbox" ${tk.ok ? 'checked' : ''} data-onb-toggle="${h.id}:${idx}">
            <span style="${tk.ok ? 'text-decoration:line-through;color:var(--muted)' : ''}">${Sec.escapeHtml(tk.t)}</span>
          </label>`).join('')}
      </div></div>`;
    }).join('')}</div>`;
  }

  function recruitOffers() {
    const offers = db.candidates.filter(c => c.stage === 'Offer' || c.stage === 'Hired');
    return `<div class="card"><div class="card-head"><h3 class="card-title">Active Offers &amp; Hires</h3></div>
      <div style="overflow-x:auto"><table class="table"><thead><tr><th>Candidate</th><th>Role</th><th>CTC Offered</th><th>Stage</th></tr></thead><tbody>
        ${offers.map(o => `<tr><td><b>${Sec.escapeHtml(o.name)}</b><div class="tiny muted">${Sec.escapeHtml(o.email)}</div></td><td>${Sec.escapeHtml(o.role)}</td><td class="strong">${Sec.escapeHtml(o.ctc)}</td><td>${statusBadge(o.stage === 'Hired' ? 'Active' : 'Pending')}</td></tr>`).join('')}
      </tbody></table></div></div>`;
  }

  /* =====================================================================
     VIEW: TIME, ATTENDANCE & SHIFT MANAGER
     ===================================================================== */
  function viewTime() {
    const t = activeTab('time', 'today');
    return `
      <div class="page-head">
        <div><h1 class="page-title">Time, Attendance &amp; Shift Manager</h1><p class="page-sub">Live web + biometric punches, shift rosters &amp; leave approvals</p></div>
        <div class="page-actions">
          <button class="btn btn-ghost" id="applyLeaveBtn">${svgIcon('calendar')} Apply Leave</button>
          <button class="btn btn-ghost" id="reqSwapBtn">${svgIcon('clock')} Request Shift Swap</button>
          ${can('manageShifts') ? `<button class="btn btn-primary" id="addShiftBtn">${svgIcon('plus')} New Shift</button>` : ''}
        </div>
      </div>
      ${tabs('time', [{ id: 'today', label: 'Live Attendance' }, { id: 'shifts', label: 'Shift Roster & Swaps', count: db.shiftSwaps.filter(s => s.status === 'Pending').length }, { id: 'leave', label: 'Leave Requests', count: db.leaveRequests.filter(l => l.status === 'Pending').length }, { id: 'calendar', label: 'Calendar' }])}
      ${t === 'today' ? timeToday() : t === 'shifts' ? timeShifts() : t === 'leave' ? timeLeave() : timeCalendar()}`;
  }

  function timeToday() {
    const todayKey = new Date().toISOString().slice(0, 10);
    const myLog = db.attendanceLogs.find(l => l.empId === state.user.id && l.date === todayKey);
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return `
      <div class="grid g-2-1">
        <div class="card">
          <div class="card-head"><div><h3 class="card-title">Live Attendance Feed</h3><p class="card-sub">Includes Web &amp; Biometric terminal punches</p></div><span class="badge b-green"><span class="dot"></span>Live</span></div>
          <div style="overflow-x:auto"><table class="table"><thead><tr><th>Employee</th><th>Check-In</th><th>Check-Out</th><th>Source</th><th>Status</th></tr></thead><tbody>
            ${db.attendanceLogs.map(l => `<tr><td><div class="cell-person">${avatar(l.empName, 28)}<div><b>${Sec.escapeHtml(l.empName)}</b></div></div></td><td class="mono">${l.checkIn}</td><td class="mono">${l.checkOut}</td><td class="tiny muted">${Sec.escapeHtml(l.source)}</td><td>${statusBadge(l.status)}</td></tr>`).join('')}
          </tbody></table></div>
        </div>
        <div class="card">
          <div class="card-body" style="text-align:center">
            <div class="tiny muted strong" style="text-transform:uppercase">Current Time</div>
            <div style="font-size:36px;font-weight:750;margin:8px 0">${nowTime}</div>
            <div class="tiny muted">Assigned Shift: <b>${Sec.escapeHtml(state.user.shift)}</b></div>
            <div style="display:flex;gap:8px;margin-top:16px">
              <button class="btn btn-primary" style="flex:1;justify-content:center" id="clockInBtn" ${myLog && myLog.checkIn !== '—' ? 'disabled' : ''}>${svgIcon('check')} Check In</button>
              <button class="btn btn-ghost" style="flex:1;justify-content:center" id="clockOutBtn" ${!myLog || myLog.checkOut !== '—' ? 'disabled' : ''}>${svgIcon('logout')} Check Out</button>
            </div>
            ${myLog ? `<div class="tiny muted" style="margin-top:12px">Today: In <b>${myLog.checkIn}</b> · Out <b>${myLog.checkOut}</b></div>` : ''}
          </div>
        </div>
      </div>`;
  }

  function timeShifts() {
    return `
      <div class="grid g3">
        ${db.shifts.map(s => {
          const staff = db.employees.filter(e => e.shift === s.name);
          return `<div class="card"><div class="card-body">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:14px">${Sec.escapeHtml(s.name)}</b><span class="badge ${s.tone}">${staff.length} staff</span></div>
            <div class="tiny muted" style="margin-bottom:10px">${Sec.escapeHtml(s.time)} · Grace ${s.grace}m</div>
            ${prog((staff.length / Math.max(1, db.employees.length)) * 100)}
          </div></div>`;
        }).join('')}
      </div>
      <div class="card mt16">
        <div class="card-head"><h3 class="card-title">Shift Roster Assignment</h3>${can('manageShifts') ? `<span class="badge b-indigo">Manager Editable</span>` : ''}</div>
        <div style="overflow-x:auto"><table class="table"><thead><tr><th>Employee</th><th>Department</th><th>Current Shift</th>${can('manageShifts') ? '<th>Reassign Shift</th>' : ''}</tr></thead><tbody>
          ${db.employees.map(e => `<tr>
            <td><div class="cell-person">${avatar(e.name, 28)}<div><b>${Sec.escapeHtml(e.name)}</b><span>${Sec.escapeHtml(e.id)}</span></div></div></td>
            <td>${Sec.escapeHtml(e.dept)}</td>
            <td><span class="badge b-gray">${Sec.escapeHtml(e.shift)}</span></td>
            ${can('manageShifts') ? `<td><select class="select" style="max-width:170px;padding:5px 8px" data-assign-shift="${e.id}">${db.shifts.map(s => `<option value="${Sec.escapeHtml(s.name)}" ${e.shift === s.name ? 'selected' : ''}>${Sec.escapeHtml(s.name)}</option>`).join('')}</select></td>` : ''}
          </tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="card mt16">
        <div class="card-head"><h3 class="card-title">Shift Swap Requests</h3></div>
        <div style="overflow-x:auto"><table class="table"><thead><tr><th>Employee</th><th>Swap</th><th>Date</th><th>Reason</th><th>Status</th><th></th></tr></thead><tbody>
          ${db.shiftSwaps.map(s => `<tr>
            <td><b>${Sec.escapeHtml(s.empName)}</b></td>
            <td>${Sec.escapeHtml(s.fromShift)} → <b>${Sec.escapeHtml(s.toShift)}</b></td>
            <td class="mono tiny">${s.date}</td>
            <td class="muted">${Sec.escapeHtml(s.reason)}</td>
            <td>${statusBadge(s.status)}</td>
            <td style="text-align:right">${s.status === 'Pending' && can('manageShifts') ? `<button class="btn btn-ghost btn-sm" data-swap-act="${s.id}:Approved">Approve</button> <button class="btn btn-danger btn-sm" data-swap-act="${s.id}:Rejected">Reject</button>` : ''}</td>
          </tr>`).join('')}
        </tbody></table></div>
      </div>`;
  }

  function timeLeave() {
    return `<div class="card"><div class="card-head"><h3 class="card-title">Leave Requests</h3></div>
      <div style="overflow-x:auto"><table class="table"><thead><tr><th>Employee</th><th>Type</th><th>Duration</th><th>Dates</th><th>Reason</th><th>Status</th><th></th></tr></thead><tbody>
        ${db.leaveRequests.map(r => `<tr>
          <td><div class="cell-person">${avatar(r.empName, 28)}<div><b>${Sec.escapeHtml(r.empName)}</b></div></div></td>
          <td>${Sec.escapeHtml(r.type)}</td><td>${Sec.escapeHtml(r.days)}</td><td class="muted">${Sec.escapeHtml(r.dates)}</td><td class="muted">${Sec.escapeHtml(r.reason)}</td><td>${statusBadge(r.status)}</td>
          <td style="text-align:right">${r.status === 'Pending' && can('approveLeave') ? `<button class="btn btn-ghost btn-sm" data-leave-act="${r.id}:Approved">Approve</button> <button class="btn btn-danger btn-sm" data-leave-act="${r.id}:Rejected">Reject</button>` : ''}</td>
        </tr>`).join('')}
      </tbody></table></div></div>`;
  }

  function timeCalendar() {
    const marks = { 2:'present',3:'today',4:'present',5:'wfh',8:'present',9:'present',10:'leave',11:'present',12:'present',13:'holiday',15:'present',16:'wfh' };
    let cells = '<div class="cal-day empty"></div><div class="cal-day empty"></div>';
    for (let d = 1; d <= 31; d++) {
      const m = marks[d] || '';
      cells += `<div class="cal-day ${m === 'today' ? 'today present' : m}"><span>${d}</span><span class="mk" style="${m ? '' : 'opacity:0'}"></span></div>`;
    }
    return `<div class="card"><div class="card-head"><h3 class="card-title">December 2026 Attendance Calendar</h3><span class="badge b-indigo">${Sec.escapeHtml(state.user.name)}</span></div>
      <div class="card-body"><div class="cal">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="cal-dow">${d}</div>`).join('')}${cells}</div></div></div>`;
  }

  /* =====================================================================
     VIEW: TASK ASSIGNMENT MANAGER
     ===================================================================== */
  function viewTasks() {
    const list = db.tasks.filter(t => state.taskFilter === 'mine' ? t.assignedTo === state.user.id : true);
    return `
      <div class="page-head">
        <div><h1 class="page-title">Task Assignment Manager</h1><p class="page-sub">Assign tasks to shift staff with priority, due dates &amp; automatic email alerts</p></div>
        <div class="page-actions">
          <div class="chips">
            <span class="chip ${state.taskFilter === 'all' ? 'is-active' : ''}" data-task-filter="all">All Tasks (${db.tasks.length})</span>
            <span class="chip ${state.taskFilter === 'mine' ? 'is-active' : ''}" data-task-filter="mine">My Tasks</span>
          </div>
          ${can('assignTasks') ? `<button class="btn btn-primary" id="newTaskBtn">${svgIcon('plus')} Assign Task</button>` : ''}
        </div>
      </div>
      <div class="card">
        <div style="overflow-x:auto"><table class="table">
          <thead><tr><th>Task</th><th>Assigned To</th><th>Priority</th><th>Due Date</th><th>Status</th><th>Update Status</th></tr></thead>
          <tbody>
            ${list.map(t => `<tr data-row="${Sec.escapeHtml(t.title + ' ' + t.assignedToName + ' ' + t.priority)}">
              <td><b>${Sec.escapeHtml(t.title)}</b><div class="tiny muted">${Sec.escapeHtml(t.notes || '')}</div></td>
              <td><div class="cell-person">${avatar(t.assignedToName, 26)}<div><b>${Sec.escapeHtml(t.assignedToName)}</b><span>By ${Sec.escapeHtml(t.assignedBy)}</span></div></div></td>
              <td>${statusBadge(t.priority)}</td>
              <td class="mono tiny">${Sec.escapeHtml(t.dueDate)}</td>
              <td>${statusBadge(t.status)}</td>
              <td>
                <select class="select" style="max-width:140px;padding:5px 8px" data-task-status="${t.id}">
                  ${['To Do','In Progress','Review','Done'].map(s => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;
  }

  /* =====================================================================
     VIEW: PAYROLL
     ===================================================================== */
  function viewPayroll() {
    const t = activeTab('payroll', 'overview');
    const totalGross = db.employees.reduce((s, e) => s + Math.round((e.ctc || 1000000) / 12), 0);
    const totalDed = Math.round(totalGross * 0.14);
    const totalNet = totalGross - totalDed;
    const fmt = (n) => '₹' + Number(n).toLocaleString('en-IN');

    return `
      <div class="page-head">
        <div><h1 class="page-title">Payroll &amp; Compliance</h1><p class="page-sub">Dynamic register calculated from Admin-managed employee CTC</p></div>
        <div class="page-actions">
          ${can('runPayroll') ? `<button class="btn btn-primary" id="runPayrollBtn">${svgIcon('play')} Run Payroll &amp; Email Payslips</button>` : ''}
        </div>
      </div>
      ${tabs('payroll', [{ id: 'overview', label: 'Salary Register' }, { id: 'compliance', label: 'Statutory Compliance' }])}
      ${t === 'overview' ? `
        <div class="grid g4" style="margin-bottom:16px">
          ${stat({ ico: 'wallet', label: 'Monthly Gross', value: fmt(totalGross), delta: `${db.employees.length} employees`, tone: 'indigo' })}
          ${stat({ ico: 'doc', label: 'Deductions (PF/PT/TDS)', value: fmt(totalDed), delta: 'Auto-calculated', tone: 'amber' })}
          ${stat({ ico: 'check', label: 'Net Payable', value: fmt(totalNet), delta: `Status: ${db.payrollStatus}`, dir: 'up', tone: 'green' })}
          ${stat({ ico: 'calendar', label: 'Cycle Day', value: db.branding.payrollCycleDay + 'th', delta: 'Monthly payout', tone: 'cyan' })}
        </div>
        <div class="card"><div class="card-head"><h3 class="card-title">Employee Salary Register</h3><span class="badge ${db.payrollStatus === 'Disbursed' ? 'b-green' : 'b-amber'}">${db.payrollStatus}</span></div>
          <div style="overflow-x:auto"><table class="table"><thead><tr><th>Employee</th><th>Annual CTC</th><th>Monthly Gross</th><th>Deductions</th><th>Net Pay</th></tr></thead><tbody>
            ${db.employees.map(e => {
              const g = Math.round((e.ctc || 1000000) / 12), d = Math.round(g * 0.14), net = g - d;
              return `<tr><td><div class="cell-person">${avatar(e.name, 28)}<div><b>${Sec.escapeHtml(e.name)}</b><span>${Sec.escapeHtml(e.dept)}</span></div></div></td><td>${fmt(e.ctc)}</td><td>${fmt(g)}</td><td style="color:var(--red)">− ${fmt(d)}</td><td class="strong">${fmt(net)}</td></tr>`;
            }).join('')}
          </tbody></table></div>
        </div>` : `
        <div class="grid g2">
          ${[
            { n: 'Provident Fund (EPF)', due: '15 Jan 2027', s: 'Ready', tone: 'b-green' },
            { n: 'ESIC Contribution', due: '15 Jan 2027', s: 'Ready', tone: 'b-green' },
            { n: 'Professional Tax (PT)', due: '20 Jan 2027', s: 'Pending', tone: 'b-amber' },
            { n: 'TDS (Income Tax)', due: '07 Jan 2027', s: 'Review', tone: 'b-cyan' }
          ].map(i => `<div class="card"><div class="card-body"><div style="display:flex;justify-content:space-between"><b>${i.n}</b><span class="badge ${i.tone}">${i.s}</span></div><div class="tiny muted" style="margin-top:6px">Due: ${i.due}</div></div></div>`).join('')}
        </div>`}`;
  }

  /* =====================================================================
     VIEW: TEAM CHAT
     ===================================================================== */
  function viewChat() {
    const ch = db.chatChannels.find(c => c.id === state.activeChannel) || db.chatChannels[0];
    const msgs = db.chatMessages.filter(m => m.channelId === ch.id);
    return `
      <div class="page-head">
        <div><h1 class="page-title">Inbuilt Team Chat</h1><p class="page-sub">Real-time internal channels &amp; direct messaging</p></div>
        <div class="page-actions"><button class="btn btn-primary" id="newChannelBtn">${svgIcon('plus')} New Channel</button></div>
      </div>
      <div class="chat-shell">
        <div class="chat-side">
          <div style="padding:14px 14px 8px" class="nav-label">Channels</div>
          ${db.chatChannels.map(c => `
            <button class="nav-item ${c.id === ch.id ? 'is-active' : ''}" style="border-radius:0;padding:9px 14px" data-chat-ch="${c.id}">
              <span>${Sec.escapeHtml(c.name)}</span>
            </button>`).join('')}
          <div style="padding:16px 14px 8px" class="nav-label">Direct Messages</div>
          ${db.employees.filter(e => e.id !== state.user.id).slice(0, 6).map(e => {
            const dmId = 'DM-' + [state.user.id, e.id].sort().join('-');
            return `<button class="nav-item ${state.activeChannel === dmId ? 'is-active' : ''}" style="border-radius:0;padding:8px 14px" data-chat-dm="${dmId}:${Sec.escapeHtml(e.name)}">
              ${avatar(e.name, 22)}<span>${Sec.escapeHtml(e.name)}</span>
            </button>`;
          }).join('')}
        </div>
        <div class="chat-main">
          <div class="card-head"><div><h3 class="card-title">${Sec.escapeHtml(ch.name)}</h3><p class="card-sub">${Sec.escapeHtml(ch.desc || 'Direct Conversation')}</p></div><span class="badge b-green"><span class="dot"></span>Encrypted</span></div>
          <div class="chat-msgs" id="chatMsgsBox">
            ${msgs.length ? msgs.map(m => `
              <div class="chat-bubble ${m.sender === state.user.name ? 'me' : ''}">
                <div class="tiny" style="font-weight:700;margin-bottom:3px">${Sec.escapeHtml(m.sender)} · ${Sec.escapeHtml(m.time)}</div>
                <div>${Sec.escapeHtml(m.body)}</div>
              </div>`).join('') : `<div class="muted tiny" style="text-align:center;margin-top:40px">No messages yet. Start the conversation!</div>`}
          </div>
          <form class="chat-input-bar" id="chatSendForm">
            <input class="input" id="chatInput" placeholder="Message ${Sec.escapeHtml(ch.name)}…" required autocomplete="off">
            <button class="btn btn-primary" type="submit">Send</button>
          </form>
        </div>
      </div>`;
  }

  /* =====================================================================
     VIEW: MAIL & FUTURE AUTOMATED MAILING ENGINE
     ===================================================================== */
  function viewMail() {
    const t = activeTab('mail', 'inbox');
    return `
      <div class="page-head">
        <div><h1 class="page-title">Mail &amp; Automated Mailing System</h1><p class="page-sub">Internal mail client + event-based &amp; future scheduled email automation</p></div>
        <div class="page-actions">
          <button class="btn btn-ghost" id="composeMailBtn">${svgIcon('mail')} Compose / Schedule Mail</button>
          ${can('manageMailAutomation') ? `<button class="btn btn-primary" id="newRuleBtn">${svgIcon('plus')} New Automation Rule</button>` : ''}
        </div>
      </div>
      ${tabs('mail', [
        { id: 'inbox', label: 'Inbox', count: db.mailMessages.filter(m => m.folder === 'inbox').length },
        { id: 'sent', label: 'Sent', count: db.mailMessages.filter(m => m.folder === 'sent').length },
        { id: 'scheduled', label: 'Future Scheduled Queue', count: db.mailMessages.filter(m => m.folder === 'scheduled').length },
        { id: 'rules', label: 'Automation Rules & Future Criteria', count: db.mailRules.length }
      ])}
      ${t === 'rules' ? mailRulesView() : mailFolderView(t)}`;
  }

  function mailFolderView(folder) {
    const list = db.mailMessages.filter(m => m.folder === folder);
    return `<div class="card"><div class="card-body tight"><div class="list">
      ${list.length ? list.map(m => `
        <div class="list-item" style="align-items:flex-start">
          <span class="stat-ico t-indigo">${svgIcon('mail')}</span>
          <div class="li-main">
            <b>${Sec.escapeHtml(m.subject)} <span class="badge b-gray" style="margin-left:6px">${Sec.escapeHtml(m.purpose)}</span></b>
            <span style="white-space:normal;color:var(--text-2);margin-top:2px">${Sec.escapeHtml(m.body)}</span>
            <span style="margin-top:4px">From: ${Sec.escapeHtml(m.from)} → To: ${Sec.escapeHtml(m.to)}</span>
          </div>
          <span class="tiny muted">${Sec.escapeHtml(m.date)}</span>
        </div>`).join('') : `<div class="list-item"><span class="muted">No messages in ${folder}.</span></div>`}
    </div></div></div>`;
  }

  function mailRulesView() {
    return `<div class="card">
      <div class="card-head"><div><h3 class="card-title">Automated Mailing Rules (Event &amp; Future Schedule Criteria)</h3><p class="card-sub">Linked to your Admin Panel Multi-Email Vault</p></div></div>
      <div style="overflow-x:auto"><table class="table">
        <thead><tr><th>Rule Name</th><th>Trigger / Future Criteria</th><th>Sender Purpose</th><th>Status</th><th></th></tr></thead>
        <tbody>
          ${db.mailRules.map(r => `<tr>
            <td><b>${Sec.escapeHtml(r.name)}</b><div class="tiny muted">${Sec.escapeHtml(r.subject)}</div></td>
            <td><span class="badge b-indigo">${Sec.escapeHtml(r.trigger)}</span><div class="tiny muted" style="margin-top:3px">${Sec.escapeHtml(r.schedule)}</div></td>
            <td><span class="badge b-gray">${Sec.escapeHtml(r.purpose)}</span></td>
            <td><button class="switch ${r.enabled ? 'on' : ''}" data-rule-toggle="${r.id}" ${can('manageMailAutomation') ? '' : 'disabled'}></button></td>
            <td style="text-align:right">
              ${can('manageMailAutomation') ? `<button class="btn btn-ghost btn-sm" data-rule-run="${r.id}">${svgIcon('play')} Test Run</button>` : ''}
            </td>
          </tr>`).join('')}
        </tbody>
      </table></div>
    </div>`;
  }

  /* =====================================================================
     VIEWS: PERFORMANCE, LEARNING, ENGAGEMENT, ANALYTICS, OFFBOARDING
     ===================================================================== */
  function viewPerf() {
    return `
      <div class="page-head"><div><h1 class="page-title">Performance &amp; OKRs</h1><p class="page-sub">Track company goals and progress</p></div>
        <div class="page-actions"><button class="btn btn-primary" id="addOkrBtn">${svgIcon('plus')} Add OKR</button></div>
      </div>
      <div class="card"><div class="card-head"><h3 class="card-title">Active OKRs</h3></div><div class="card-body">
        ${db.okrs.map(g => `<div style="padding:12px 0;border-bottom:1px solid var(--border-soft)">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
            ${avatar(g.owner, 28)}<div class="li-main"><b>${Sec.escapeHtml(g.title)}</b><span>${Sec.escapeHtml(g.owner)} · ${Sec.escapeHtml(g.kr)}</span></div>
            <input type="range" min="0" max="100" value="${g.pct}" data-okr-slide="${g.id}" style="width:110px">
            <b>${g.pct}%</b>
          </div>${prog(g.pct, g.pct >= 80 ? 'green' : g.pct >= 50 ? 'cyan' : 'amber')}
        </div>`).join('')}
      </div></div>`;
  }

  function viewLearn() {
    return `
      <div class="page-head"><div><h1 class="page-title">Learning &amp; Development</h1><p class="page-sub">Compliance trainings &amp; certifications</p></div></div>
      <div class="grid g2">${db.courses.map(c => `<div class="card"><div class="card-body">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>${Sec.escapeHtml(c.title)}</b><span class="badge b-indigo">${Sec.escapeHtml(c.cat)}</span></div>
        ${prog(c.pct, c.pct === 100 ? 'green' : '')}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
          <span class="tiny muted">${c.pct}% · ${Sec.escapeHtml(c.due)}</span>
          ${c.pct < 100 ? `<button class="btn btn-ghost btn-sm" data-course-done="${c.id}">Mark Completed</button>` : `<span class="badge b-green">Certified</span>`}
        </div>
      </div></div>`).join('')}</div>`;
  }

  function viewEngage() {
    const t = activeTab('engage', 'helpdesk');
    return `
      <div class="page-head"><div><h1 class="page-title">Engagement &amp; Helpdesk</h1><p class="page-sub">Recognition wall &amp; employee HR support tickets</p></div>
        <div class="page-actions"><button class="btn btn-primary" id="newTicketBtn">${svgIcon('plus')} Raise Ticket</button></div>
      </div>
      ${tabs('engage', [{ id: 'helpdesk', label: 'HR Helpdesk', count: db.tickets.filter(x => x.status !== 'Resolved').length }, { id: 'recognition', label: 'Recognition Wall' }])}
      ${t === 'helpdesk' ? `
        <div class="card"><div style="overflow-x:auto"><table class="table"><thead><tr><th>Ticket</th><th>Employee</th><th>Category</th><th>Priority</th><th>Status</th><th></th></tr></thead><tbody>
          ${db.tickets.map(tk => `<tr><td><b>${tk.id}</b><div class="tiny muted">${Sec.escapeHtml(tk.subject)}</div></td><td>${Sec.escapeHtml(tk.empName)}</td><td>${Sec.escapeHtml(tk.cat)}</td><td>${statusBadge(tk.priority)}</td><td>${statusBadge(tk.status)}</td><td style="text-align:right">${tk.status !== 'Resolved' ? `<button class="btn btn-ghost btn-sm" data-resolve-tk="${tk.id}">Resolve</button>` : ''}</td></tr>`).join('')}
        </tbody></table></div></div>` : `
        <div class="card"><div class="card-body tight"><div class="list">
          ${db.recognitions.map(r => `<div class="list-item">${avatar(r.to, 34)}<div class="li-main"><b>${Sec.escapeHtml(r.to)} <span class="badge b-purple">${Sec.escapeHtml(r.badge)}</span></b><span style="white-space:normal">${Sec.escapeHtml(r.msg)} — by ${Sec.escapeHtml(r.by)}</span></div><button class="btn btn-ghost btn-sm" data-kudos="${r.id}">Kudos (${r.kudos})</button></div>`).join('')}
        </div></div></div>`}`;
  }

  function viewAnalytics() {
    const depts = ['Engineering','People','Sales','Design','Finance','Support'];
    return `
      <div class="page-head"><div><h1 class="page-title">HR Analytics</h1><p class="page-sub">Live workforce metrics &amp; export</p></div>
        <div class="page-actions"><button class="btn btn-primary" id="exportCsvBtn">${svgIcon('download')} Export Directory CSV</button></div>
      </div>
      <div class="grid g2">
        <div class="card"><div class="card-head"><h3 class="card-title">Headcount by Department</h3></div><div class="card-body"><div class="bars">
          ${depts.map(d => {
            const cnt = db.employees.filter(e => e.dept === d).length;
            const h = Math.max(15, Math.min(100, cnt * 22));
            return `<div class="bar-col"><div class="bar" style="height:${h}%"></div><span class="bar-lbl">${d.slice(0, 6)} (${cnt})</span></div>`;
          }).join('')}
        </div></div></div>
        <div class="card"><div class="card-head"><h3 class="card-title">Shift Distribution</h3></div><div class="card-body"><div class="bars">
          ${db.shifts.map(s => {
            const cnt = db.employees.filter(e => e.shift === s.name).length;
            const h = Math.max(15, Math.min(100, cnt * 14));
            return `<div class="bar-col"><div class="bar alt" style="height:${h}%"></div><span class="bar-lbl">${s.name.slice(0, 7)} (${cnt})</span></div>`;
          }).join('')}
        </div></div></div>
      </div>`;
  }

  function viewExit() {
    return `
      <div class="page-head"><div><h1 class="page-title">Offboarding &amp; Clearance</h1><p class="page-sub">Manage exits, biometric revocation &amp; clearance</p></div></div>
      <div class="grid g-2-1">
        <div class="card"><div class="card-head"><h3 class="card-title">Active Exits</h3></div><div class="card-body tight"><div class="list">
          ${db.exits.map(e => `<div class="list-item">${avatar(e.name, 34)}<div class="li-main"><b>${Sec.escapeHtml(e.name)}</b><span>${Sec.escapeHtml(e.role)} · LWD ${Sec.escapeHtml(e.lwd)}</span></div><span class="badge b-amber">${Sec.escapeHtml(e.stage)}</span></div>`).join('')}
        </div></div></div>
        <div class="card"><div class="card-head"><h3 class="card-title">Clearance Checklist</h3></div><div class="card-body">
          ${db.clearanceChecklist.map(c => `<label style="display:flex;align-items:center;gap:9px;padding:6px 0;cursor:pointer"><input type="checkbox" ${c.ok ? 'checked' : ''} data-clr-toggle="${c.id}"><span style="${c.ok ? 'text-decoration:line-through;color:var(--muted)' : ''}">${Sec.escapeHtml(c.label)}</span></label>`).join('')}
        </div></div>
      </div>`;
  }

  /* =====================================================================
     VIEW: ADMIN PANEL (STRICTLY ADMIN-ONLY: BRANDING, EMPLOYEES, RBAC,
           MULTI-EMAIL VAULT, BIOMETRIC DEVICES, SECURITY & AUDIT LOG)
     ===================================================================== */
  function viewAdmin() {
    const t = activeTab('admin', 'branding');
    return `
      <div class="page-head">
        <div><h1 class="page-title">Admin Control Center</h1><p class="page-sub">Manage company branding, employee accounts, passwords, rights, mail vault, biometrics &amp; audit logs</p></div>
        <div class="page-actions">
          <button class="btn btn-danger btn-sm" id="resetDemoDbBtn">Reset Demo Data</button>
        </div>
      </div>
      ${tabs('admin', [
        { id: 'branding', label: 'Branding & Theme' },
        { id: 'employees', label: 'Employees & Passwords', count: db.employees.length },
        { id: 'roles', label: 'Roles & Rights (RBAC)' },
        { id: 'mailvault', label: 'Multi-Email & App Passwords', count: db.mailAccounts.length },
        { id: 'biometrics', label: 'Biometric Devices', count: db.biometricDevices.length },
        { id: 'security', label: 'Security & Audit Log', count: db.auditLogs.length }
      ])}
      ${t === 'branding' ? adminBranding()
        : t === 'employees' ? adminEmployees()
        : t === 'roles' ? adminRoles()
        : t === 'mailvault' ? adminMailVault()
        : t === 'biometrics' ? adminBiometrics()
        : adminSecurity()}`;
  }

  function adminBranding() {
    const b = db.branding;
    return `
      <div class="grid g-2-1">
        <div class="card">
          <div class="card-head"><h3 class="card-title">Company Identity, Logo &amp; Theme Colors</h3></div>
          <div class="card-body">
            <form id="brandingForm">
              <div class="form-row">
                <div class="field"><label>Company Display Name</label><input class="input" id="brName" value="${Sec.escapeHtml(b.companyName)}" required></div>
                <div class="field"><label>Subtitle / Tagline</label><input class="input" id="brSub" value="${Sec.escapeHtml(b.companySubtitle)}" required></div>
              </div>
              <div class="form-row">
                <div class="field"><label>Legal Entity Name</label><input class="input" id="brLegal" value="${Sec.escapeHtml(b.legalEntity)}"></div>
                <div class="field"><label>CIN / Registration No.</label><input class="input" id="brCin" value="${Sec.escapeHtml(b.cinNumber)}"></div>
              </div>
              <div class="form-row">
                <div class="field"><label>Logo Mode</label>
                  <select class="select" id="brLogoType">
                    <option value="text" ${b.logoType === 'text' ? 'selected' : ''}>Monogram Letter Badge</option>
                    <option value="image" ${b.logoType === 'image' ? 'selected' : ''}>Uploaded / Custom Image Logo</option>
                  </select>
                </div>
                <div class="field"><label>Monogram Letters (1–2 chars)</label><input class="input" id="brLogoText" maxlength="2" value="${Sec.escapeHtml(b.logoText)}"></div>
              </div>
              <div class="form-row">
                <div class="field"><label>Upload Company Logo (PNG / SVG / JPG)</label><input class="input" type="file" id="brLogoFile" accept="image/*"></div>
                <div class="field"><label>Or Image URL</label><input class="input" id="brLogoUrl" value="${Sec.escapeHtml(b.logoUrl)}" placeholder="https://.../logo.png"></div>
              </div>
              <div class="form-row">
                <div class="field"><label>Primary Accent Color</label><input class="input" type="color" id="brAccent" value="${b.accentColor}" style="height:42px;padding:4px"></div>
                <div class="field"><label>Secondary Gradient Color</label><input class="input" type="color" id="brAccent2" value="${b.accentSecondary}" style="height:42px;padding:4px"></div>
              </div>
              <div class="form-row">
                <div class="field"><label>Default Workspace Theme</label>
                  <select class="select" id="brTheme">
                    <option value="light" ${b.defaultTheme === 'light' ? 'selected' : ''}>Light Mode</option>
                    <option value="dark" ${b.defaultTheme === 'dark' ? 'selected' : ''}>Dark Mode</option>
                  </select>
                </div>
                <div class="field"><label>Payroll Cycle Day</label><input class="input" type="number" min="1" max="31" id="brPayDay" value="${b.payrollCycleDay}"></div>
              </div>
              <button class="btn btn-primary" type="submit">${svgIcon('check')} Save &amp; Apply Branding Live</button>
            </form>
          </div>
        </div>
        <div class="card">
          <div class="card-head"><h3 class="card-title">Live Brand Preview</h3></div>
          <div class="card-body">
            <div style="padding:18px;border:1px solid var(--border);border-radius:12px;background:var(--panel-soft);display:flex;align-items:center;gap:12px">
              ${brandLogoHtml(48)}
              <div>
                <div style="font-size:17px;font-weight:750">${Sec.escapeHtml(b.companyName)}</div>
                <div class="tiny muted" style="text-transform:uppercase;letter-spacing:.08em">${Sec.escapeHtml(b.companySubtitle)}</div>
              </div>
            </div>
            <p class="tiny muted" style="margin-top:14px">Changes immediately update the Login screen, Sidebar logo, browser title, and accent theme colors across all screens.</p>
          </div>
        </div>
      </div>`;
  }

  function adminEmployees() {
    return `
      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">Admin Employee &amp; Credential Management</h3><p class="card-sub">Only Administrators can create accounts, reset passwords, assign roles, salary, shifts &amp; biometric IDs</p></div>
          <button class="btn btn-primary btn-sm" id="adminAddEmpBtn">${svgIcon('plus')} Create Employee Account</button>
        </div>
        <div style="overflow-x:auto"><table class="table">
          <thead><tr><th>Employee</th><th>Email &amp; Role</th><th>Position / Dept</th><th>Annual CTC</th><th>Bio ID</th><th>Status</th><th></th></tr></thead>
          <tbody>
            ${db.employees.map(e => `<tr>
              <td><div class="cell-person">${avatar(e.name, 30)}<div><b>${Sec.escapeHtml(e.name)}</b><span>${Sec.escapeHtml(e.id)}</span></div></div></td>
              <td><div>${Sec.escapeHtml(e.email)}</div><span class="badge b-indigo">${Sec.escapeHtml(db.roles[e.roleKey]?.name || e.roleKey)}</span></td>
              <td><b>${Sec.escapeHtml(e.role)}</b><div class="tiny muted">${Sec.escapeHtml(e.dept)} · ${Sec.escapeHtml(e.shift)}</div></td>
              <td class="mono">₹${Number(e.ctc || 0).toLocaleString('en-IN')}</td>
              <td class="mono">${Sec.escapeHtml(e.biometricId || '—')}</td>
              <td>${e.locked ? `<span class="badge b-red">Locked</span>` : statusBadge(e.status)}</td>
              <td style="text-align:right;white-space:nowrap">
                <button class="btn btn-ghost btn-sm" data-edit-emp="${e.id}">${svgIcon('edit')} Edit All</button>
                ${e.locked ? `<button class="btn btn-ghost btn-sm" data-unlock-emp="${e.id}">Unlock</button>` : ''}
              </td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;
  }

  function adminRoles() {
    const roleKeys = Object.keys(db.roles);
    const permList = [
      ['viewDirectory', 'View Employee Directory'],
      ['editEmployees', 'Create / Edit Employees & Passwords'],
      ['viewPayroll', 'View Payroll & Salary Register'],
      ['runPayroll', 'Run Payroll & Dispatch Payslips'],
      ['approveLeave', 'Approve / Reject Leave Requests'],
      ['manageRecruitment', 'Manage Recruitment & Drag-Drop Stages'],
      ['manageShifts', 'Manage Shifts, Rosters & Swaps'],
      ['assignTasks', 'Assign Tasks to Staff'],
      ['accessAnalytics', 'Access HR Analytics & Exports'],
      ['manageMailAutomation', 'Manage Mail Automation Rules'],
      ['manageBiometrics', 'Manage Biometric Hardware Devices'],
      ['accessAdminPanel', 'Access Admin Control Center']
    ];
    return `
      <div class="card">
        <div class="card-head"><div><h3 class="card-title">Role-Based Access Control (RBAC Matrix)</h3><p class="card-sub">Only Super Admin / Admin can toggle permissions. Changes apply immediately.</p></div></div>
        <div style="overflow-x:auto"><table class="table">
          <thead><tr><th>Permission Right</th>${roleKeys.map(rk => `<th style="text-align:center">${Sec.escapeHtml(db.roles[rk].name)}</th>`).join('')}</tr></thead>
          <tbody>
            ${permList.map(([pk, label]) => `<tr>
              <td class="strong">${label}</td>
              ${roleKeys.map(rk => {
                const lockedSuper = (rk === 'super_admin' && pk === 'accessAdminPanel');
                const val = !!db.roles[rk].perms[pk];
                return `<td style="text-align:center"><button class="switch ${val ? 'on' : ''}" data-rbac="${rk}:${pk}" ${lockedSuper ? 'disabled' : ''}></button></td>`;
              }).join('')}
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;
  }

  function adminMailVault() {
    return `
      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">Multi-Email &amp; App Password Vault (AES-256-GCM Encrypted)</h3><p class="card-sub">Configure dedicated emails for Authenticator (2FA), Payroll, HR &amp; Onboarding, Shifts &amp; Tasks</p></div>
          <button class="btn btn-primary btn-sm" id="addMailAccBtn">${svgIcon('plus')} Add Email &amp; App Password</button>
        </div>
        <div style="overflow-x:auto"><table class="table">
          <thead><tr><th>Account Label</th><th>Purpose</th><th>Email &amp; SMTP</th><th>App Password (AES-256-GCM)</th><th>Active</th><th></th></tr></thead>
          <tbody>
            ${db.mailAccounts.map(a => `<tr>
              <td><b>${Sec.escapeHtml(a.label)}</b></td>
              <td><span class="badge b-indigo">${Sec.escapeHtml(a.purpose)}</span></td>
              <td><div>${Sec.escapeHtml(a.email)}</div><div class="tiny muted mono">${Sec.escapeHtml(a.smtpHost)}:${a.smtpPort}</div></td>
              <td class="mono tiny"><span id="pw_${a.id}">••••••••••••••••</span></td>
              <td><button class="switch ${a.active ? 'on' : ''}" data-mailacc-toggle="${a.id}"></button></td>
              <td style="text-align:right;white-space:nowrap">
                <button class="btn btn-ghost btn-sm" data-mailacc-reveal="${a.id}">Reveal</button>
                <button class="btn btn-danger btn-sm" data-mailacc-del="${a.id}">${svgIcon('x')}</button>
              </td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;
  }

  function adminBiometrics() {
    const webhookUrl = `${window.location.origin || 'https://your-domain.vercel.app'}/api/biometric-webhook`;
    return `
      <div class="grid g-2-1">
        <div class="card">
          <div class="card-head">
            <div><h3 class="card-title">Registered Biometric Terminals</h3><p class="card-sub">Connect ZKTeco, eSSL, Mantra, Hikvision or Realtime Push SDK devices</p></div>
            <button class="btn btn-primary btn-sm" id="addBioDevBtn">${svgIcon('plus')} Register Device</button>
          </div>
          <div style="overflow-x:auto"><table class="table">
            <thead><tr><th>Device</th><th>Vendor / IP</th><th>Location</th><th>API Key</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${db.biometricDevices.map(d => `<tr>
                <td><b>${Sec.escapeHtml(d.deviceName)}</b><div class="mono tiny muted">${Sec.escapeHtml(d.deviceCode)}</div></td>
                <td>${Sec.escapeHtml(d.vendor)}<div class="mono tiny muted">${Sec.escapeHtml(d.ipAddress)}</div></td>
                <td>${Sec.escapeHtml(d.location)}</td>
                <td class="mono tiny">${Sec.escapeHtml(d.apiKeyPreview)}</td>
                <td>${statusBadge(d.status)}</td>
                <td style="text-align:right"><button class="btn btn-danger btn-sm" data-bio-del="${d.id}">${svgIcon('x')}</button></td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>

        <div class="card">
          <div class="card-head"><h3 class="card-title">Simulate Live Biometric Punch</h3><span class="badge b-cyan">Hardware Test</span></div>
          <div class="card-body">
            <p class="tiny muted" style="margin-top:0">Test end-to-end biometric attendance mapping before connecting physical hardware.</p>
            <form id="simPunchForm">
              <div class="field"><label>Terminal</label>
                <select class="select" id="simDev">${db.biometricDevices.map(d => `<option value="${Sec.escapeHtml(d.deviceCode)}">${Sec.escapeHtml(d.deviceCode)} — ${Sec.escapeHtml(d.deviceName)}</option>`).join('')}</select>
              </div>
              <div class="field"><label>Employee (Biometric User ID)</label>
                <select class="select" id="simBioId">${db.employees.map(e => `<option value="${Sec.escapeHtml(e.biometricId || e.id)}">ID ${Sec.escapeHtml(e.biometricId || 'N/A')} — ${Sec.escapeHtml(e.name)}</option>`).join('')}</select>
              </div>
              <div class="form-row">
                <div class="field"><label>Punch Type</label><select class="select" id="simType"><option value="IN">IN</option><option value="OUT">OUT</option></select></div>
                <div class="field"><label>Mode</label><select class="select" id="simMode"><option value="Fingerprint">Fingerprint</option><option value="FaceID">FaceID</option><option value="RFID">RFID</option></select></div>
              </div>
              <button class="btn btn-primary" style="width:100%;justify-content:center" type="submit">${svgIcon('cpu')} Push Simulated Punch</button>
            </form>
            <div class="divider"></div>
            <div class="tiny muted strong">Production Push Webhook Endpoint:</div>
            <div class="mono tiny" style="margin-top:4px;word-break:break-all;background:var(--panel-soft);padding:8px;border-radius:8px;border:1px solid var(--border)">POST ${Sec.escapeHtml(webhookUrl)}</div>
          </div>
        </div>
      </div>

      <div class="card mt16">
        <div class="card-head"><h3 class="card-title">Recent Biometric Punch Stream</h3></div>
        <div style="overflow-x:auto"><table class="table">
          <thead><tr><th>Punch ID</th><th>Device</th><th>Biometric ID</th><th>Mapped Employee</th><th>Type / Mode</th><th>Time</th></tr></thead>
          <tbody>
            ${db.biometricPunches.slice(0, 10).map(p => `<tr>
              <td class="mono tiny">${p.id}</td>
              <td><b>${Sec.escapeHtml(p.deviceCode)}</b></td>
              <td class="mono">${Sec.escapeHtml(p.biometricUserId)}</td>
              <td>${Sec.escapeHtml(p.employeeName)}</td>
              <td><span class="badge ${p.punchType === 'IN' ? 'b-green' : 'b-amber'}">${p.punchType}</span> <span class="tiny muted">${Sec.escapeHtml(p.verificationMode)}</span></td>
              <td class="mono tiny">${p.timeDisplay}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;
  }

  function adminSecurity() {
    const sp = db.securityPolicy;
    return `
      <div class="grid g-1-2">
        <div class="card">
          <div class="card-head"><h3 class="card-title">Security Policy &amp; Supabase Cloud Sync</h3></div>
          <div class="card-body">
            <form id="secPolicyForm">
              <div class="kv"><span>Enforce 2FA OTP on Login</span><button type="button" class="switch ${sp.enforce2FA ? 'on' : ''}" id="toggle2faBtn"></button></div>
              <div class="field" style="margin-top:10px"><label>Inactivity Auto-Lock (Minutes)</label><input class="input" type="number" min="2" max="120" id="spTimeout" value="${sp.sessionTimeoutMins}"></div>
              <div class="field"><label>Max Failed Logins Before Lockout</label><input class="input" type="number" min="3" max="15" id="spMaxFail" value="${sp.maxLoginAttempts}"></div>
              <div class="divider"></div>
              <div class="field"><label>Supabase Project URL (Optional Cloud Sync)</label><input class="input mono" id="spSupaUrl" value="${Sec.escapeHtml(sp.supabaseUrl || '')}" placeholder="https://xxxx.supabase.co"></div>
              <div class="field"><label>Supabase Anon Key</label><input class="input mono" type="password" id="spSupaKey" value="${Sec.escapeHtml(sp.supabaseAnonKey || '')}" placeholder="eyJhbGci..."></div>
              <button class="btn btn-primary" style="width:100%;justify-content:center" type="submit">${svgIcon('shield')} Save Security Settings</button>
            </form>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <div><h3 class="card-title">Immutable SHA-256 Hash-Chained Audit Log</h3><p class="card-sub">Tamper-evident ledger of all logins, edits, stage changes &amp; vault actions</p></div>
            <div style="display:flex;gap:6px">
              <button class="btn btn-ghost btn-sm" id="verifyChainBtn">${svgIcon('check')} Verify Chain</button>
              <button class="btn btn-ghost btn-sm" id="exportAuditBtn">${svgIcon('download')} JSON</button>
            </div>
          </div>
          <div style="overflow-x:auto;max-height:460px;overflow-y:auto"><table class="table">
            <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>SHA-256 Hash</th></tr></thead>
            <tbody>
              ${db.auditLogs.slice(0, 40).map(a => `<tr>
                <td class="mono tiny">${new Date(a.timestamp).toLocaleTimeString()}</td>
                <td><b>${Sec.escapeHtml(a.actorName)}</b></td>
                <td><span class="badge ${a.severity === 'CRITICAL' ? 'b-red' : a.severity === 'WARN' ? 'b-amber' : 'b-indigo'}">${Sec.escapeHtml(a.action)}</span></td>
                <td class="tiny">${Sec.escapeHtml(a.target)}</td>
                <td class="mono tiny muted" title="${a.entryHash}">${a.entryHash.slice(0, 14)}…</td>
              </tr>`).join('')}
            </tbody>
          </table></div>
        </div>
      </div>`;
  }

  /* =====================================================================
     MODALS (EMPLOYEE CRUD, CANDIDATE, SHIFT, TASK, MAIL, RULE, BIOMETRIC)
     ===================================================================== */
  function openEmployeeModal(empId = null) {
    if (!can('editEmployees')) { toast('Only Admins can edit employees'); return; }
    const e = empId ? db.employees.find(x => x.id === empId) : null;
    openModal(e ? `Edit Employee — ${Sec.escapeHtml(e.name)}` : 'Create New Employee Account', `
      <form id="empModalForm">
        <div class="form-row">
          <div class="field"><label>Full Name</label><input class="input" id="emName" required value="${Sec.escapeHtml(e?.name || '')}"></div>
          <div class="field"><label>Work Email (Login ID)</label><input class="input" type="email" id="emEmail" required value="${Sec.escapeHtml(e?.email || '')}"></div>
        </div>
        <div class="form-row">
          <div class="field"><label>${e ? 'Reset Password (leave blank to keep)' : 'Initial Password'}</label><input class="input" type="password" id="emPass" ${e ? '' : 'required'} placeholder="${e ? '•••••••• (unchanged)' : 'Set strong password'}"></div>
          <div class="field"><label>Access Role (RBAC)</label>
            <select class="select" id="emRoleKey">${Object.entries(db.roles).map(([rk, r]) => `<option value="${rk}" ${(e?.roleKey || 'employee') === rk ? 'selected' : ''}>${Sec.escapeHtml(r.name)}</option>`).join('')}</select>
          </div>
        </div>
        <div class="form-row">
          <div class="field"><label>Job Position / Title</label><input class="input" id="emTitle" required value="${Sec.escapeHtml(e?.role || '')}"></div>
          <div class="field"><label>Department</label><input class="input" id="emDept" required value="${Sec.escapeHtml(e?.dept || 'Engineering')}"></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Location</label><input class="input" id="emLoc" value="${Sec.escapeHtml(e?.loc || 'Bengaluru')}"></div>
          <div class="field"><label>Assigned Shift</label>
            <select class="select" id="emShift">${db.shifts.map(s => `<option value="${Sec.escapeHtml(s.name)}" ${(e?.shift || 'General') === s.name ? 'selected' : ''}>${Sec.escapeHtml(s.name)}</option>`).join('')}</select>
          </div>
        </div>
        <div class="form-row">
          <div class="field"><label>Annual CTC (INR)</label><input class="input" type="number" id="emCtc" value="${e?.ctc || 1000000}"></div>
          <div class="field"><label>Biometric Machine User ID</label><input class="input mono" id="emBio" value="${Sec.escapeHtml(e?.biometricId || '')}" placeholder="e.g. 1099"></div>
        </div>
        <div class="field"><label>Employment Status</label>
          <select class="select" id="emStatus">${['Active','On leave','Probation','Notice','Inactive'].map(s => `<option value="${s}" ${(e?.status || 'Active') === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
          ${e && e.id !== state.user.id ? `<button type="button" class="btn btn-danger" id="delEmpBtn" style="margin-right:auto">Delete</button>` : ''}
          <button type="button" class="btn btn-ghost" id="cancelModBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">${e ? 'Save Changes' : 'Create Account'}</button>
        </div>
      </form>`);
    document.getElementById('cancelModBtn').onclick = closeModal;
    if (document.getElementById('delEmpBtn')) {
      document.getElementById('delEmpBtn').onclick = async () => {
        db.employees = db.employees.filter(x => x.id !== e.id);
        await addAudit('EMPLOYEE_DELETED', `${e.name} (${e.id})`, 'CRITICAL');
        Store.save(db); closeModal(); toast('Employee removed'); renderApp();
      };
    }
    document.getElementById('empModalForm').onsubmit = async (ev) => {
      ev.preventDefault();
      const name = document.getElementById('emName').value.trim();
      const email = document.getElementById('emEmail').value.trim().toLowerCase();
      const pw = document.getElementById('emPass').value;
      const roleKey = document.getElementById('emRoleKey').value;
      const role = document.getElementById('emTitle').value.trim();
      const dept = document.getElementById('emDept').value.trim();
      const loc = document.getElementById('emLoc').value.trim();
      const shift = document.getElementById('emShift').value;
      const ctc = Number(document.getElementById('emCtc').value) || 800000;
      const biometricId = document.getElementById('emBio').value.trim();
      const status = document.getElementById('emStatus').value;

      if (e) {
        Object.assign(e, { name, email, roleKey, role, dept, loc, shift, ctc, biometricId, status });
        if (pw) {
          const hp = await Sec.hashPassword(pw);
          e.passwordHash = hp.hash; e.passwordSalt = hp.salt;
          await addAudit('PASSWORD_RESET_BY_ADMIN', `${e.email}`, 'WARN');
        }
        await addAudit('EMPLOYEE_UPDATED', `${e.name} (${e.id})`, 'INFO');
        toast('Employee updated');
      } else {
        const hp = await Sec.hashPassword(pw);
        const newId = 'NX-' + (1100 + db.employees.length);
        db.employees.push({
          id: newId, name, email, passwordHash: hp.hash, passwordSalt: hp.salt,
          roleKey, role, dept, loc, shift, ctc, biometricId: biometricId || String(1100 + db.employees.length),
          status, mgr: state.user.name, joined: 'Dec 2026', locked: false, failedAttempts: 0
        });
        await addAudit('EMPLOYEE_CREATED', `${name} (${email})`, 'INFO');
        toast(`Employee ${name} created`);
      }
      Store.save(db); closeModal(); renderApp();
    };
  }

  /* =====================================================================
     EVENT BINDING (DYNAMIC + DRAG & DROP + MODALS)
     ===================================================================== */
  function bindDynamicEvents() {
    // Navigation & Tabs
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.onclick = () => { state.route = el.dataset.nav; renderApp(); };
    });
    document.querySelectorAll('[data-tab]').forEach(el => {
      el.onclick = () => { const [r, id] = el.dataset.tab.split(':'); state.tab[r] = id; renderApp(); };
    });

    // Topbar Theme, Logout, Mobile menu, Search
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) themeBtn.onclick = () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('nexora_user_theme', next);
      toast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
    };
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.onclick = async () => {
      await addAudit('LOGOUT', state.user.email, 'INFO');
      state.user = null; clearTimeout(idleTimer); renderApp();
    };
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const scrim = document.getElementById('scrim');
    if (menuBtn && sidebar && scrim) {
      menuBtn.onclick = () => { sidebar.classList.toggle('open'); scrim.classList.toggle('show'); };
      scrim.onclick = () => { sidebar.classList.remove('open'); scrim.classList.remove('show'); };
    }
    document.querySelectorAll('[data-search]').forEach(inp => {
      inp.oninput = () => {
        const q = inp.value.trim().toLowerCase();
        document.querySelectorAll('[data-row]').forEach(r => {
          r.style.display = r.dataset.row.toLowerCase().includes(q) ? '' : 'none';
        });
      };
    });

    // Directory filter & Employee Edit/Add
    document.querySelectorAll('[data-dir-filter]').forEach(c => {
      c.onclick = () => { state.dirFilter = c.dataset.dirFilter; renderApp(); };
    });
    document.querySelectorAll('[data-edit-emp]').forEach(b => {
      b.onclick = () => openEmployeeModal(b.dataset.editEmp);
    });
    document.querySelectorAll('[data-unlock-emp]').forEach(b => {
      b.onclick = async () => {
        const emp = db.employees.find(x => x.id === b.dataset.unlockEmp);
        if (emp) { emp.locked = false; emp.failedAttempts = 0; await addAudit('ACCOUNT_UNLOCKED', emp.email, 'INFO'); Store.save(db); toast('Account unlocked'); renderApp(); }
      };
    });
    if (document.getElementById('openAddEmpBtn')) document.getElementById('openAddEmpBtn').onclick = () => openEmployeeModal(null);
    if (document.getElementById('adminAddEmpBtn')) document.getElementById('adminAddEmpBtn').onclick = () => openEmployeeModal(null);

    // DRAG AND DROP FOR RECRUITMENT KANBAN
    document.querySelectorAll('[data-drag-cand]').forEach(card => {
      card.ondragstart = (e) => {
        state.dragCandidateId = card.dataset.dragCand;
        e.dataTransfer.setData('text/plain', card.dataset.dragCand);
      };
    });
    document.querySelectorAll('[data-drop-stage]').forEach(col => {
      col.ondragover = (e) => { e.preventDefault(); col.classList.add('drag-over'); };
      col.ondragleave = () => col.classList.remove('drag-over');
      col.ondrop = async (e) => {
        e.preventDefault();
        col.classList.remove('drag-over');
        if (!can('manageRecruitment')) { toast('No recruitment permission'); return; }
        const cid = e.dataTransfer.getData('text/plain') || state.dragCandidateId;
        const newStage = col.dataset.dropStage;
        const cand = db.candidates.find(c => c.id === cid);
        if (cand && cand.stage !== newStage) {
          const oldStage = cand.stage;
          cand.stage = newStage;
          cand.days = 'Today';
          await addAudit('RECRUITMENT_STAGE_CHANGED', `${cand.name}: ${oldStage} → ${newStage}`, 'INFO');
          await triggerAutoRule('STAGE_CHANGE', { name: cand.name, stage: newStage }, cand.email || 'candidate@example.com');
          Store.save(db);
          toast(`Moved ${cand.name} to ${newStage} (Auto-email triggered)`);
          renderApp();
        }
      };
    });

    // Add Candidate
    if (document.getElementById('addCandBtn')) {
      document.getElementById('addCandBtn').onclick = () => {
        openModal('Add Candidate', `<form id="candForm">
          <div class="field"><label>Candidate Name</label><input class="input" id="cName" required></div>
          <div class="form-row">
            <div class="field"><label>Email</label><input class="input" type="email" id="cEmail" required></div>
            <div class="field"><label>Role Applied</label><input class="input" id="cRole" required placeholder="SDE II"></div>
          </div>
          <div class="form-row">
            <div class="field"><label>Source</label><input class="input" id="cSrc" value="LinkedIn"></div>
            <div class="field"><label>Initial Stage</label><select class="select" id="cStage"><option>Applied</option><option>Screening</option><option>Interview</option><option>Offer</option></select></div>
          </div>
          <button class="btn btn-primary" type="submit">Add to Pipeline</button>
        </form>`);
        document.getElementById('candForm').onsubmit = async (ev) => {
          ev.preventDefault();
          db.candidates.unshift({
            id: 'CND-' + Sec.randomHex(3).toUpperCase(),
            name: document.getElementById('cName').value.trim(),
            email: document.getElementById('cEmail').value.trim(),
            role: document.getElementById('cRole').value.trim(),
            source: document.getElementById('cSrc').value.trim(),
            stage: document.getElementById('cStage').value,
            days: 'Today', ctc: '—'
          });
          await addAudit('CANDIDATE_ADDED', document.getElementById('cName').value.trim(), 'INFO');
          Store.save(db); closeModal(); toast('Candidate added'); renderApp();
        };
      };
    }

    // Onboarding checkbox toggle
    document.querySelectorAll('[data-onb-toggle]').forEach(cb => {
      cb.onchange = () => {
        const [oid, idx] = cb.dataset.onbToggle.split(':');
        const h = db.onboarding.find(x => x.id === oid);
        if (h) { h.tasks[Number(idx)].ok = cb.checked; Store.save(db); renderApp(); }
      };
    });

    // Attendance Clock In / Out
    if (document.getElementById('clockInBtn')) {
      document.getElementById('clockInBtn').onclick = async () => {
        const todayKey = new Date().toISOString().slice(0, 10);
        const nowStr = new Date().toTimeString().slice(0, 5);
        db.attendanceLogs.unshift({ id: 'ATT-' + Sec.randomHex(3).toUpperCase(), empId: state.user.id, empName: state.user.name, date: todayKey, checkIn: nowStr, checkOut: '—', status: 'Present', source: 'Web' });
        await addAudit('CHECK_IN', state.user.name, 'INFO');
        Store.save(db); toast(`Checked in at ${nowStr}`); renderApp();
      };
    }
    if (document.getElementById('clockOutBtn')) {
      document.getElementById('clockOutBtn').onclick = async () => {
        const todayKey = new Date().toISOString().slice(0, 10);
        const nowStr = new Date().toTimeString().slice(0, 5);
        const log = db.attendanceLogs.find(l => l.empId === state.user.id && l.date === todayKey);
        if (log) { log.checkOut = nowStr; await addAudit('CHECK_OUT', state.user.name, 'INFO'); Store.save(db); toast(`Checked out at ${nowStr}`); renderApp(); }
      };
    }

    // Leave Apply & Approve/Reject
    const openLeaveModal = () => {
      openModal('Apply for Leave', `<form id="lvForm">
        <div class="form-row">
          <div class="field"><label>Leave Type</label><select class="select" id="lvType"><option>Casual leave</option><option>Sick leave</option><option>Earned leave</option><option>Work from home</option></select></div>
          <div class="field"><label>Duration</label><input class="input" id="lvDays" value="1 day" required></div>
        </div>
        <div class="field"><label>Dates</label><input class="input" id="lvDates" placeholder="e.g. 20 – 21 Dec" required></div>
        <div class="field"><label>Reason</label><input class="input" id="lvReason" required></div>
        <button class="btn btn-primary" type="submit">Submit Request</button>
      </form>`);
      document.getElementById('lvForm').onsubmit = async (ev) => {
        ev.preventDefault();
        db.leaveRequests.unshift({
          id: 'LV-' + Sec.randomHex(3).toUpperCase(), empId: state.user.id, empName: state.user.name,
          type: document.getElementById('lvType').value, days: document.getElementById('lvDays').value,
          dates: document.getElementById('lvDates').value, reason: document.getElementById('lvReason').value, status: 'Pending'
        });
        Store.save(db); closeModal(); toast('Leave request submitted'); renderApp();
      };
    };
    if (document.getElementById('applyLeaveBtn')) document.getElementById('applyLeaveBtn').onclick = openLeaveModal;
    if (document.getElementById('essApplyLeaveBtn')) document.getElementById('essApplyLeaveBtn').onclick = openLeaveModal;

    document.querySelectorAll('[data-leave-act]').forEach(b => {
      b.onclick = async () => {
        const [id, st] = b.dataset.leaveAct.split(':');
        const lv = db.leaveRequests.find(x => x.id === id);
        if (lv) { lv.status = st; await addAudit('LEAVE_' + st.toUpperCase(), `${lv.empName} (${lv.dates})`, 'INFO'); Store.save(db); toast(`Leave ${st}`); renderApp(); }
      };
    });

    // Shift Assignment, New Shift & Shift Swap
    document.querySelectorAll('[data-assign-shift]').forEach(sel => {
      sel.onchange = async () => {
        const emp = db.employees.find(e => e.id === sel.dataset.assignShift);
        if (emp) {
          emp.shift = sel.value;
          await addAudit('SHIFT_ASSIGNED', `${emp.name} → ${sel.value}`, 'INFO');
          await triggerAutoRule('TASK_ASSIGNED', { name: emp.name, title: `Shift changed to ${sel.value}`, due: 'Effective Immediately' }, emp.email);
          Store.save(db); toast(`${emp.name} moved to ${sel.value} shift`); renderApp();
        }
      };
    });
    if (document.getElementById('addShiftBtn')) {
      document.getElementById('addShiftBtn').onclick = () => {
        openModal('Create New Shift', `<form id="shForm">
          <div class="field"><label>Shift Name</label><input class="input" id="shName" required placeholder="Evening Ops"></div>
          <div class="form-row">
            <div class="field"><label>Timing</label><input class="input" id="shTime" required placeholder="15:00 – 24:00"></div>
            <div class="field"><label>Grace Mins</label><input class="input" type="number" id="shGrace" value="15"></div>
          </div>
          <button class="btn btn-primary" type="submit">Create Shift</button>
        </form>`);
        document.getElementById('shForm').onsubmit = (ev) => {
          ev.preventDefault();
          db.shifts.push({ id: 'SH-' + Sec.randomHex(2).toUpperCase(), name: document.getElementById('shName').value.trim(), time: document.getElementById('shTime').value.trim(), grace: Number(document.getElementById('shGrace').value) || 15, tone: 'b-indigo' });
          Store.save(db); closeModal(); toast('Shift created'); renderApp();
        };
      };
    }
    const openSwapModal = () => {
      openModal('Request Shift Swap', `<form id="swForm">
        <div class="form-row">
          <div class="field"><label>Target Shift</label><select class="select" id="swTo">${db.shifts.map(s => `<option>${Sec.escapeHtml(s.name)}</option>`).join('')}</select></div>
          <div class="field"><label>Date</label><input class="input" type="date" id="swDate" required></div>
        </div>
        <div class="field"><label>Reason</label><input class="input" id="swReason" required></div>
        <button class="btn btn-primary" type="submit">Submit Swap Request</button>
      </form>`);
      document.getElementById('swForm').onsubmit = (ev) => {
        ev.preventDefault();
        db.shiftSwaps.unshift({ id: 'SW-' + Sec.randomHex(2).toUpperCase(), empId: state.user.id, empName: state.user.name, fromShift: state.user.shift, toShift: document.getElementById('swTo').value, date: document.getElementById('swDate').value, reason: document.getElementById('swReason').value, status: 'Pending' });
        Store.save(db); closeModal(); toast('Shift swap requested'); renderApp();
      };
    };
    if (document.getElementById('reqSwapBtn')) document.getElementById('reqSwapBtn').onclick = openSwapModal;
    if (document.getElementById('essSwapShiftBtn')) document.getElementById('essSwapShiftBtn').onclick = openSwapModal;

    document.querySelectorAll('[data-swap-act]').forEach(b => {
      b.onclick = async () => {
        const [id, st] = b.dataset.swapAct.split(':');
        const sw = db.shiftSwaps.find(x => x.id === id);
        if (sw) {
          sw.status = st;
          if (st === 'Approved') {
            const emp = db.employees.find(e => e.id === sw.empId);
            if (emp) emp.shift = sw.toShift;
          }
          await addAudit('SHIFT_SWAP_' + st.toUpperCase(), `${sw.empName} → ${sw.toShift}`, 'INFO');
          Store.save(db); toast(`Shift swap ${st}`); renderApp();
        }
      };
    });

    // Tasks
    document.querySelectorAll('[data-task-filter]').forEach(c => {
      c.onclick = () => { state.taskFilter = c.dataset.taskFilter; renderApp(); };
    });
    document.querySelectorAll('[data-task-status]').forEach(sel => {
      sel.onchange = async () => {
        const t = db.tasks.find(x => x.id === sel.dataset.taskStatus);
        if (t) { t.status = sel.value; await addAudit('TASK_STATUS_UPDATED', `${t.title} → ${t.status}`, 'INFO'); Store.save(db); toast('Task status updated'); renderApp(); }
      };
    });
    if (document.getElementById('newTaskBtn')) {
      document.getElementById('newTaskBtn').onclick = () => {
        openModal('Assign New Task', `<form id="tskForm">
          <div class="field"><label>Task Title</label><input class="input" id="tkTitle" required></div>
          <div class="form-row">
            <div class="field"><label>Assign To</label><select class="select" id="tkEmp">${db.employees.map(e => `<option value="${e.id}">${Sec.escapeHtml(e.name)} (${Sec.escapeHtml(e.dept)})</option>`).join('')}</select></div>
            <div class="field"><label>Priority</label><select class="select" id="tkPrio"><option>Low</option><option selected>Medium</option><option>High</option><option>Critical</option></select></div>
          </div>
          <div class="field"><label>Due Date</label><input class="input" type="date" id="tkDue" required></div>
          <div class="field"><label>Instructions / Notes</label><textarea class="textarea" id="tkNotes"></textarea></div>
          <button class="btn btn-primary" type="submit">Assign &amp; Notify via Email</button>
        </form>`);
        document.getElementById('tskForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const emp = db.employees.find(e => e.id === document.getElementById('tkEmp').value);
          const title = document.getElementById('tkTitle').value.trim();
          const dueDate = document.getElementById('tkDue').value;
          db.tasks.unshift({
            id: 'TSK-' + Sec.randomHex(2).toUpperCase(), title,
            assignedTo: emp.id, assignedToName: emp.name, assignedBy: state.user.name,
            priority: document.getElementById('tkPrio').value, status: 'To Do', dueDate,
            notes: document.getElementById('tkNotes').value.trim()
          });
          await triggerAutoRule('TASK_ASSIGNED', { name: emp.name, title, due: dueDate }, emp.email);
          await addAudit('TASK_ASSIGNED', `${title} → ${emp.name}`, 'INFO');
          Store.save(db); closeModal(); toast('Task assigned & email dispatched'); renderApp();
        };
      };
    }

    // Payroll Run
    if (document.getElementById('runPayrollBtn')) {
      document.getElementById('runPayrollBtn').onclick = async () => {
        db.payrollStatus = 'Disbursed';
        await triggerAutoRule('PAYSLIP_DISPATCH', { name: 'Team Member', month: 'December 2026' }, 'all-staff@nexora.io');
        await addAudit('PAYROLL_DISBURSED', `${db.employees.length} employees processed`, 'CRITICAL');
        Store.save(db); toast('Payroll disbursed & automated payslip emails queued!'); renderApp();
      };
    }

    // Team Chat
    document.querySelectorAll('[data-chat-ch]').forEach(b => {
      b.onclick = () => { state.activeChannel = b.dataset.chatCh; renderApp(); };
    });
    document.querySelectorAll('[data-chat-dm]').forEach(b => {
      b.onclick = () => {
        const [dmId, name] = b.dataset.chatDm.split(':');
        if (!db.chatChannels.find(c => c.id === dmId)) {
          db.chatChannels.push({ id: dmId, name: '@' + name, type: 'dm', desc: `Direct Message with ${name}` });
        }
        state.activeChannel = dmId; renderApp();
      };
    });
    if (document.getElementById('chatSendForm')) {
      const box = document.getElementById('chatMsgsBox');
      if (box) box.scrollTop = box.scrollHeight;
      document.getElementById('chatSendForm').onsubmit = (ev) => {
        ev.preventDefault();
        const body = document.getElementById('chatInput').value.trim();
        if (!body) return;
        db.chatMessages.push({
          id: 'M-' + Sec.randomHex(3).toUpperCase(), channelId: state.activeChannel,
          sender: state.user.name, time: new Date().toTimeString().slice(0, 5), body
        });
        Store.save(db); renderApp();
      };
    }
    if (document.getElementById('newChannelBtn')) {
      document.getElementById('newChannelBtn').onclick = () => {
        openModal('Create Chat Channel', `<form id="chForm">
          <div class="field"><label>Channel Name</label><input class="input" id="chName" required placeholder="#finance-ops"></div>
          <div class="field"><label>Description</label><input class="input" id="chDesc" required></div>
          <button class="btn btn-primary" type="submit">Create Channel</button>
        </form>`);
        document.getElementById('chForm').onsubmit = (ev) => {
          ev.preventDefault();
          let nm = document.getElementById('chName').value.trim();
          if (!nm.startsWith('#')) nm = '#' + nm;
          const id = 'CH-' + Sec.randomHex(2);
          db.chatChannels.push({ id, name: nm, type: 'channel', desc: document.getElementById('chDesc').value.trim() });
          state.activeChannel = id; Store.save(db); closeModal(); toast('Channel created'); renderApp();
        };
      };
    }

    // Mail Compose / Schedule & Automation Rules
    if (document.getElementById('composeMailBtn')) {
      document.getElementById('composeMailBtn').onclick = () => {
        openModal('Compose or Schedule Future Mail', `<form id="mailForm">
          <div class="form-row">
            <div class="field"><label>To Email</label><input class="input" type="email" id="mTo" required placeholder="employee@nexora.io"></div>
            <div class="field"><label>Sender Vault Account</label><select class="select" id="mPurp">${db.mailAccounts.map(a => `<option value="${Sec.escapeHtml(a.purpose)}">${Sec.escapeHtml(a.label)} (${Sec.escapeHtml(a.email)})</option>`).join('')}</select></div>
          </div>
          <div class="field"><label>Subject</label><input class="input" id="mSubj" required></div>
          <div class="field"><label>Message Body</label><textarea class="textarea" id="mBody" required></textarea></div>
          <div class="field"><label>Future Schedule Date &amp; Time (Leave blank to send immediately)</label><input class="input" type="datetime-local" id="mSched"></div>
          <button class="btn btn-primary" type="submit">Send / Schedule</button>
        </form>`);
        document.getElementById('mailForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const sched = document.getElementById('mSched').value;
          await dispatchMail({
            to: document.getElementById('mTo').value.trim(),
            subject: document.getElementById('mSubj').value.trim(),
            body: document.getElementById('mBody').value.trim(),
            purpose: document.getElementById('mPurp').value,
            scheduledFor: sched ? sched.replace('T', ' ') : null
          });
          closeModal(); toast(sched ? 'Mail scheduled for future delivery' : 'Mail dispatched'); renderApp();
        };
      };
    }
    if (document.getElementById('newRuleBtn')) {
      document.getElementById('newRuleBtn').onclick = () => {
        openModal('Create Automated Mail Rule (Future Criteria)', `<form id="ruleForm">
          <div class="field"><label>Rule Name</label><input class="input" id="rName" required placeholder="Annual Appraisal Reminder"></div>
          <div class="form-row">
            <div class="field"><label>Trigger Event</label><select class="select" id="rTrig"><option value="SCHEDULED_FUTURE">Future Scheduled Broadcast</option><option value="PAYSLIP_DISPATCH">Payroll Disbursed</option><option value="TASK_ASSIGNED">Task / Shift Assigned</option><option value="STAGE_CHANGE">Recruitment Stage Changed</option><option value="2FA_OTP">2FA Login OTP</option></select></div>
            <div class="field"><label>Sender Purpose</label><select class="select" id="rPurp"><option>HR & Onboarding</option><option>Payroll</option><option>Authenticator</option><option>Shifts & Tasks</option><option>General</option></select></div>
          </div>
          <div class="field"><label>Future Schedule Criteria (e.g. Monthly 1st 09:00 or 2027-03-31 10:00)</label><input class="input" id="rSched" required placeholder="2027-04-01 09:00 (Annual)"></div>
          <div class="field"><label>Subject Template</label><input class="input" id="rSubj" required value="Update from {{company}}"></div>
          <div class="field"><label>Body Template</label><textarea class="textarea" id="rBody" required>Hello {{name}}, this is an automated notification from {{company}}.</textarea></div>
          <button class="btn btn-primary" type="submit">Save Automation Rule</button>
        </form>`);
        document.getElementById('ruleForm').onsubmit = async (ev) => {
          ev.preventDefault();
          db.mailRules.unshift({
            id: 'MR-' + Sec.randomHex(2).toUpperCase(), name: document.getElementById('rName').value.trim(),
            trigger: document.getElementById('rTrig').value, purpose: document.getElementById('rPurp').value,
            schedule: document.getElementById('rSched').value.trim(), subject: document.getElementById('rSubj').value.trim(),
            body: document.getElementById('rBody').value.trim(), enabled: true
          });
          await addAudit('MAIL_RULE_CREATED', document.getElementById('rName').value.trim(), 'INFO');
          Store.save(db); closeModal(); toast('Automation rule saved'); renderApp();
        };
      };
    }
    document.querySelectorAll('[data-rule-toggle]').forEach(b => {
      b.onclick = () => {
        const r = db.mailRules.find(x => x.id === b.dataset.ruleToggle);
        if (r) { r.enabled = !r.enabled; Store.save(db); renderApp(); }
      };
    });
    document.querySelectorAll('[data-rule-run]').forEach(b => {
      b.onclick = async () => {
        const r = db.mailRules.find(x => x.id === b.dataset.ruleRun);
        if (r) {
          await dispatchMail({ to: state.user.email, subject: r.subject.replace(/\{\{company\}\}/g, db.branding.companyName), body: r.body.replace(/\{\{company\}\}/g, db.branding.companyName), purpose: r.purpose });
          toast(`Test executed: ${r.name}`); renderApp();
        }
      };
    });

    // OKRs, Learning, Engagement, Offboarding, CSV Export
    document.querySelectorAll('[data-okr-slide]').forEach(sl => {
      sl.onchange = () => { const o = db.okrs.find(x => x.id === sl.dataset.okrSlide); if (o) { o.pct = Number(sl.value); Store.save(db); renderApp(); } };
    });
    if (document.getElementById('addOkrBtn')) {
      document.getElementById('addOkrBtn').onclick = () => {
        openModal('Add Company OKR', `<form id="okrF"><div class="field"><label>Objective</label><input class="input" id="okT" required></div><div class="field"><label>Key Results Summary</label><input class="input" id="okK" value="0 of 5 KRs"></div><button class="btn btn-primary" type="submit">Add OKR</button></form>`);
        document.getElementById('okrF').onsubmit = (ev) => { ev.preventDefault(); db.okrs.unshift({ id: 'OKR-' + Sec.randomHex(2), title: document.getElementById('okT').value.trim(), owner: state.user.name, pct: 10, kr: document.getElementById('okK').value.trim() }); Store.save(db); closeModal(); renderApp(); };
      };
    }
    document.querySelectorAll('[data-course-done]').forEach(b => {
      b.onclick = () => { const c = db.courses.find(x => x.id === b.dataset.courseDone); if (c) { c.pct = 100; c.due = 'Completed'; Store.save(db); toast('Course completed!'); renderApp(); } };
    });
    document.querySelectorAll('[data-resolve-tk]').forEach(b => {
      b.onclick = () => { const t = db.tickets.find(x => x.id === b.dataset.resolveTk); if (t) { t.status = 'Resolved'; Store.save(db); toast('Ticket resolved'); renderApp(); } };
    });
    document.querySelectorAll('[data-kudos]').forEach(b => {
      b.onclick = () => { const r = db.recognitions.find(x => x.id === b.dataset.kudos); if (r) { r.kudos++; Store.save(db); toast('Kudos sent!'); renderApp(); } };
    });
    if (document.getElementById('newTicketBtn')) {
      document.getElementById('newTicketBtn').onclick = () => {
        openModal('Raise HR Helpdesk Ticket', `<form id="tkF"><div class="field"><label>Subject</label><input class="input" id="tSub" required></div><div class="form-row"><div class="field"><label>Category</label><select class="select" id="tCat"><option>Payroll</option><option>Leave</option><option>Documents</option><option>IT Asset</option></select></div><div class="field"><label>Priority</label><select class="select" id="tPrio"><option>Low</option><option selected>Medium</option><option>High</option></select></div></div><button class="btn btn-primary" type="submit">Submit Ticket</button></form>`);
        document.getElementById('tkF').onsubmit = (ev) => { ev.preventDefault(); db.tickets.unshift({ id: 'HD-' + Math.floor(2300 + Math.random() * 600), empName: state.user.name, subject: document.getElementById('tSub').value.trim(), cat: document.getElementById('tCat').value, priority: document.getElementById('tPrio').value, status: 'Open', age: 'Just now' }); Store.save(db); closeModal(); toast('Ticket raised'); renderApp(); };
      };
    }
    document.querySelectorAll('[data-clr-toggle]').forEach(cb => {
      cb.onchange = () => { const c = db.clearanceChecklist.find(x => x.id === cb.dataset.clrToggle); if (c) { c.ok = cb.checked; Store.save(db); renderApp(); } };
    });
    if (document.getElementById('exportCsvBtn')) {
      document.getElementById('exportCsvBtn').onclick = () => {
        const rows = [['ID','Name','Email','Role','Department','Location','Shift','BiometricID','Status','AnnualCTC']];
        db.employees.forEach(e => rows.push([e.id, e.name, e.email, e.role, e.dept, e.loc, e.shift, e.biometricId, e.status, e.ctc]));
        const csv = rows.map(r => r.map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n');
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'nexora-workforce-report.csv'; a.click();
        toast('CSV report downloaded');
      };
    }

    // ================= ADMIN PANEL HANDLERS =================
    if (document.getElementById('brandingForm')) {
      const fileInp = document.getElementById('brLogoFile');
      fileInp.onchange = () => {
        const file = fileInp.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          document.getElementById('brLogoUrl').value = reader.result;
          document.getElementById('brLogoType').value = 'image';
          toast('Logo image loaded — click Save & Apply');
        };
        reader.readAsDataURL(file);
      };
      document.getElementById('brandingForm').onsubmit = async (ev) => {
        ev.preventDefault();
        db.branding.companyName = document.getElementById('brName').value.trim();
        db.branding.companySubtitle = document.getElementById('brSub').value.trim();
        db.branding.legalEntity = document.getElementById('brLegal').value.trim();
        db.branding.cinNumber = document.getElementById('brCin').value.trim();
        db.branding.logoType = document.getElementById('brLogoType').value;
        db.branding.logoText = document.getElementById('brLogoText').value.trim() || 'N';
        db.branding.logoUrl = document.getElementById('brLogoUrl').value.trim();
        db.branding.accentColor = document.getElementById('brAccent').value;
        db.branding.accentSecondary = document.getElementById('brAccent2').value;
        db.branding.defaultTheme = document.getElementById('brTheme').value;
        db.branding.payrollCycleDay = Number(document.getElementById('brPayDay').value) || 28;
        localStorage.setItem('nexora_user_theme', db.branding.defaultTheme);
        await addAudit('BRANDING_UPDATED', `${db.branding.companyName} (${db.branding.accentColor})`, 'INFO');
        Store.save(db); applyBranding(); toast('Company branding & theme applied live!'); renderApp();
      };
    }

    // Admin RBAC Matrix Toggles
    document.querySelectorAll('[data-rbac]').forEach(sw => {
      sw.onclick = async () => {
        const [rk, pk] = sw.dataset.rbac.split(':');
        db.roles[rk].perms[pk] = !db.roles[rk].perms[pk];
        await addAudit('RBAC_RIGHT_MODIFIED', `${db.roles[rk].name} -> ${pk}: ${db.roles[rk].perms[pk]}`, 'CRITICAL');
        Store.save(db); toast('Permission right updated'); renderApp();
      };
    });

    // Admin Multi-Email & AES-256-GCM App Password Vault
    if (document.getElementById('addMailAccBtn')) {
      document.getElementById('addMailAccBtn').onclick = () => {
        openModal('Add Email & App Password to Encrypted Vault', `<form id="mvForm">
          <div class="form-row">
            <div class="field"><label>Account Label</label><input class="input" id="mvLabel" required placeholder="Payment Notifications"></div>
            <div class="field"><label>Purpose Category</label><select class="select" id="mvPurp"><option>Authenticator</option><option>Payroll</option><option>HR & Onboarding</option><option>Shifts & Tasks</option><option>General</option></select></div>
          </div>
          <div class="field"><label>Email Address</label><input class="input" type="email" id="mvEmail" required placeholder="payments@company.io"></div>
          <div class="form-row">
            <div class="field"><label>SMTP Host</label><input class="input mono" id="mvHost" value="smtp.gmail.com" required></div>
            <div class="field"><label>SMTP Port</label><input class="input mono" type="number" id="mvPort" value="465" required></div>
          </div>
          <div class="field"><label>App Password (Will be AES-256-GCM Encrypted)</label><input class="input mono" type="password" id="mvPass" required placeholder="16-char Google/SMTP App Password"></div>
          <button class="btn btn-primary" type="submit">${svgIcon('lock')} Encrypt &amp; Save to Vault</button>
        </form>`);
        document.getElementById('mvForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const enc = await Sec.encryptSecret(document.getElementById('mvPass').value.trim());
          db.mailAccounts.push({
            id: 'MA-' + Sec.randomHex(2).toUpperCase(), label: document.getElementById('mvLabel').value.trim(),
            purpose: document.getElementById('mvPurp').value, email: document.getElementById('mvEmail').value.trim(),
            smtpHost: document.getElementById('mvHost').value.trim(), smtpPort: Number(document.getElementById('mvPort').value) || 465,
            cipher: enc.cipher, iv: enc.iv, active: true
          });
          await addAudit('MAIL_VAULT_ADDED', document.getElementById('mvEmail').value.trim(), 'CRITICAL');
          Store.save(db); closeModal(); toast('Email & App Password encrypted in vault'); renderApp();
        };
      };
    }
    document.querySelectorAll('[data-mailacc-reveal]').forEach(b => {
      b.onclick = async () => {
        const acc = db.mailAccounts.find(x => x.id === b.dataset.mailaccReveal);
        const span = document.getElementById('pw_' + acc.id);
        if (!acc || !span) return;
        if (span.dataset.shown === '1') {
          span.textContent = '••••••••••••••••'; span.dataset.shown = '0'; b.textContent = 'Reveal';
        } else {
          span.textContent = await Sec.decryptSecret(acc.cipher, acc.iv);
          span.dataset.shown = '1'; b.textContent = 'Hide';
          await addAudit('VAULT_SECRET_REVEALED', acc.email, 'WARN');
        }
      };
    });
    document.querySelectorAll('[data-mailacc-toggle]').forEach(b => {
      b.onclick = () => { const a = db.mailAccounts.find(x => x.id === b.dataset.mailaccToggle); if (a) { a.active = !a.active; Store.save(db); renderApp(); } };
    });
    document.querySelectorAll('[data-mailacc-del]').forEach(b => {
      b.onclick = async () => { db.mailAccounts = db.mailAccounts.filter(x => x.id !== b.dataset.mailaccDel); await addAudit('MAIL_VAULT_DELETED', b.dataset.mailaccDel, 'CRITICAL'); Store.save(db); toast('Mail account removed'); renderApp(); };
    });

    // Admin Biometrics
    if (document.getElementById('addBioDevBtn')) {
      document.getElementById('addBioDevBtn').onclick = () => {
        openModal('Register Biometric Hardware Terminal', `<form id="bioF">
          <div class="form-row">
            <div class="field"><label>Device Code</label><input class="input mono" id="bdCode" required placeholder="BIO-DEL-03"></div>
            <div class="field"><label>Vendor</label><select class="select" id="bdVend"><option>ZKTeco</option><option>eSSL</option><option>Mantra</option><option>Hikvision</option><option>Realtime</option><option>Generic REST</option></select></div>
          </div>
          <div class="field"><label>Device Name</label><input class="input" id="bdName" required placeholder="Delhi Branch Lobby"></div>
          <div class="form-row">
            <div class="field"><label>Location</label><input class="input" id="bdLoc" required placeholder="Delhi"></div>
            <div class="field"><label>Local IP Address</label><input class="input mono" id="bdIp" placeholder="192.168.1.50"></div>
          </div>
          <button class="btn btn-primary" type="submit">Register &amp; Generate API Key</button>
        </form>`);
        document.getElementById('bioF').onsubmit = async (ev) => {
          ev.preventDefault();
          const res = await Bio.registerDevice(db, {
            deviceCode: document.getElementById('bdCode').value,
            deviceName: document.getElementById('bdName').value,
            vendor: document.getElementById('bdVend').value,
            location: document.getElementById('bdLoc').value,
            ipAddress: document.getElementById('bdIp').value
          });
          await addAudit('BIOMETRIC_DEVICE_ADDED', res.device.deviceCode, 'CRITICAL');
          Store.save(db); closeModal();
          openModal('Device Registered — Copy API Key Once', `<p class="tiny muted">Store this device API key in your biometric push middleware:</p><div class="mono" style="padding:12px;background:var(--panel-soft);border:1px solid var(--border);border-radius:10px;word-break:break-all">${res.rawApiKey}</div>`);
          renderApp();
        };
      };
    }
    document.querySelectorAll('[data-bio-del]').forEach(b => {
      b.onclick = async () => { db.biometricDevices = db.biometricDevices.filter(x => x.id !== b.dataset.bioDel); Store.save(db); toast('Biometric device removed'); renderApp(); };
    });
    if (document.getElementById('simPunchForm')) {
      document.getElementById('simPunchForm').onsubmit = async (ev) => {
        ev.preventDefault();
        const p = Bio.processPunch(db, {
          deviceCode: document.getElementById('simDev').value,
          biometricUserId: document.getElementById('simBioId').value,
          punchType: document.getElementById('simType').value,
          verificationMode: document.getElementById('simMode').value
        });
        await addAudit('BIOMETRIC_PUNCH', `${p.employeeName} (${p.punchType} via ${p.verificationMode})`, 'INFO');
        Store.save(db); toast(`Biometric ${p.punchType} recorded for ${p.employeeName}`); renderApp();
      };
    }

    // Admin Security Policy & Audit Verification
    if (document.getElementById('toggle2faBtn')) {
      document.getElementById('toggle2faBtn').onclick = (e) => e.currentTarget.classList.toggle('on');
    }
    if (document.getElementById('secPolicyForm')) {
      document.getElementById('secPolicyForm').onsubmit = async (ev) => {
        ev.preventDefault();
        db.securityPolicy.enforce2FA = document.getElementById('toggle2faBtn').classList.contains('on');
        db.securityPolicy.sessionTimeoutMins = Number(document.getElementById('spTimeout').value) || 15;
        db.securityPolicy.maxLoginAttempts = Number(document.getElementById('spMaxFail').value) || 5;
        db.securityPolicy.supabaseUrl = document.getElementById('spSupaUrl').value.trim();
        db.securityPolicy.supabaseAnonKey = document.getElementById('spSupaKey').value.trim();
        await addAudit('SECURITY_POLICY_UPDATED', `2FA=${db.securityPolicy.enforce2FA}, Timeout=${db.securityPolicy.sessionTimeoutMins}m`, 'CRITICAL');
        Store.save(db); resetIdleTimer(); toast('Security policy updated'); renderApp();
      };
    }
    if (document.getElementById('verifyChainBtn')) {
      document.getElementById('verifyChainBtn').onclick = async () => {
        const res = await Sec.verifyAuditChain(db.auditLogs);
        toast(res.valid ? `Audit Chain Verified: All ${res.checked} SHA-256 hashes intact!` : `Integrity Breach detected at ${res.brokenAt}!`);
      };
    }
    if (document.getElementById('exportAuditBtn')) {
      document.getElementById('exportAuditBtn').onclick = () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(db.auditLogs, null, 2)], { type: 'application/json' }));
        a.download = 'nexora-audit-log.json'; a.click();
        toast('Audit log exported as JSON');
      };
    }
    if (document.getElementById('resetDemoDbBtn')) {
      document.getElementById('resetDemoDbBtn').onclick = async () => {
        db = await Store.reset(); state.user = null; toast('Demo database reset'); renderApp();
      };
    }
  }

  // Global activity listener for auto-lock & Cmd+K search
  ['mousemove', 'keydown', 'click'].forEach(ev => document.addEventListener(ev, resetIdleTimer, { passive: true }));
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); const s = document.querySelector('[data-search]'); if (s) s.focus();
    }
    if (e.key === 'Escape') closeModal();
  });

  // Boot
  (async function boot() {
    db = await Store.load();
    applyBranding();
    renderApp();
  })();
})();
