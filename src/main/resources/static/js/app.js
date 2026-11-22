/* =====================================================================
   Employee Management System - frontend logic (vanilla JavaScript)
   Talks to the Spring Boot REST API using the Fetch API.
   Every number, row and statistic shown comes from MySQL via the API.
   ===================================================================== */
(() => {
  'use strict';

  const API_BASE = '/api/v1/employees';
  const PAGE_TITLES = {
    dashboard: 'Dashboard',
    employees: 'All Employees',
    form: 'Add Employee',
    reports: 'Reports',
    about: 'About Project'
  };

  const state = {
    employees: [],      // all employees fetched from the backend
    editingId: null,    // Empno being edited (null = add mode)
    pendingDeleteId: null,
    viewingId: null,
    currentPage: 'dashboard',
    loadError: null
  };

  const $ = (id) => document.getElementById(id);

  /* ----------------------------------------------------------- helpers */

  /** Escape text before putting it into innerHTML (prevents HTML injection). */
  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  const moneyFmt = new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2
  });
  const formatMoney = (n) => moneyFmt.format(Number(n));

  /** "2022-03-10" -> "10 Mar 2022" (parsed by hand to avoid time-zone shifts). */
  function formatDate(iso) {
    if (!iso) return '';
    const [y, m, d] = String(iso).split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function todayISO() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function yearsOfService(iso) {
    const [y, m, d] = String(iso).split('-').map(Number);
    const now = new Date();
    let years = now.getFullYear() - y;
    if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) years -= 1;
    return Math.max(years, 0);
  }

  function initials(name) {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    return ((parts[0][0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  }

  const avatarClass = (empNo) => 'av-' + (Math.abs(Number(empNo) || 0) % 4);

  function genderBadge(gender) {
    const cls = gender === 'Male' ? 'g-male' : gender === 'Female' ? 'g-female' : 'g-other';
    return `<span class="badge-gender ${cls}">${esc(gender)}</span>`;
  }

  /** Inline SVG icons for the critical row buttons, so they still show if the icon font is blocked. */
  const SVG = (inner) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICON = {
    view: SVG('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),
    edit: SVG('<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>'),
    remove: SVG('<path d="M3 6h18"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>')
  };

  const show = (el, visible) => el.classList.toggle('d-none', !visible);

  /* ------------------------------------------------------ notifications */

  function toast(message, type = 'success') {
    const icon = type === 'success' ? 'bi-check-circle-fill' : type === 'danger' ? 'bi-exclamation-octagon-fill' : 'bi-info-circle-fill';
    const el = document.createElement('div');
    el.className = `toast toast-${type} align-items-center border-0`;
    el.setAttribute('role', type === 'danger' ? 'alert' : 'status');
    el.innerHTML = `<div class="d-flex"><div class="toast-body"><i class="bi ${icon}"></i><span>${esc(message)}</span></div>` +
      '<button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>';
    $('toastContainer').appendChild(el);
    if (typeof bootstrap !== 'undefined') {
      const t = new bootstrap.Toast(el, { delay: type === 'danger' ? 6000 : 3500 });
      el.addEventListener('hidden.bs.toast', () => el.remove());
      t.show();
    } else {
      el.classList.add('show');
      setTimeout(() => el.remove(), 4000);
    }
  }

  function modal(id) {
    return typeof bootstrap !== 'undefined' ? bootstrap.Modal.getOrCreateInstance($(id)) : null;
  }

  /* ----------------------------------------------------------- API layer */

  class ApiError extends Error {
    constructor(status, message, errors) {
      super(message);
      this.status = status;
      this.errors = errors || {};
    }
  }

  /**
   * One wrapper for every fetch() call.
   *  - 204 No Content (DELETE) has no body, so we never call response.json() on it
   *  - for errors we read the JSON { message, errors } sent by GlobalExceptionHandler
   */
  async function request(path, options = {}) {
    const opts = { method: 'GET', headers: { Accept: 'application/json' }, ...options };
    if (opts.body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(opts.body);
    }

    let response;
    try {
      response = await fetch(path, opts);
    } catch (networkError) {
      throw new ApiError(0, 'Cannot reach the server. Check that the Spring Boot application is running.');
    }

    if (response.status === 204) return null;

    const text = await response.text();
    let data = null;
    if (text) {
      try { data = JSON.parse(text); } catch (e) { data = null; }
    }

    if (!response.ok) {
      throw new ApiError(
        response.status,
        (data && data.message) || `Request failed (HTTP ${response.status})`,
        data && data.errors
      );
    }
    return data;
  }

  const api = {
    list: () => request(API_BASE),
    get: (id) => request(`${API_BASE}/${id}`),
    create: (payload) => request(API_BASE, { method: 'POST', body: payload }),
    update: (id, payload) => request(`${API_BASE}/${id}`, { method: 'PUT', body: payload }),
    remove: (id) => request(`${API_BASE}/${id}`, { method: 'DELETE' }),
    report: (kind, params) => request(`${API_BASE}/reports/${kind}?${new URLSearchParams(params).toString()}`)
  };

  function setApiStatus(ok, text) {
    const box = $('apiStatus');
    box.classList.toggle('ok', ok);
    box.classList.toggle('fail', !ok);
    $('apiStatusText').textContent = text;
  }

  /* ------------------------------------------------------ load + render */

  async function loadEmployees() {
    state.loadError = null;
    renderTable(true);
    try {
      state.employees = await api.list();
      setApiStatus(true, 'Connected to database');
    } catch (err) {
      state.employees = [];
      state.loadError = err.message;
      setApiStatus(false, 'Server unreachable');
    }
    renderAll();
  }

  function renderAll() {
    renderStats();
    renderDashboardPanels();
    renderTable(false);
  }

  function renderStats() {
    const list = state.employees;
    const total = list.length;
    const male = list.filter((e) => e.gender === 'Male').length;
    const female = list.filter((e) => e.gender === 'Female').length;
    const other = total - male - female;
    const avg = total ? list.reduce((sum, e) => sum + Number(e.bsalary), 0) / total : null;

    $('statTotal').textContent = state.loadError ? '–' : total;
    $('statAvg').textContent = avg === null ? '–' : formatMoney(avg);
    $('statMale').textContent = state.loadError ? '–' : male;
    $('statFemale').textContent = state.loadError ? '–' : female;
    $('statTotalNote').textContent = other > 0 ? `Includes ${other} other` : '';
  }

  function renderDashboardPanels() {
    const list = state.employees;

    // Recent joiners: 5 newest by date of joining
    const recent = [...list].sort((a, b) => (b.doj > a.doj ? 1 : b.doj < a.doj ? -1 : b.empNo - a.empNo)).slice(0, 5);
    $('recentList').innerHTML = recent.length
      ? recent.map((e) => `
          <li>
            <span class="avatar ${avatarClass(e.empNo)}">${esc(initials(e.empName))}</span>
            <div>
              <div class="recent-name">${esc(e.empName)}</div>
              <div class="recent-meta">Empno ${esc(e.empNo)} · ${esc(e.gender)}</div>
            </div>
            <span class="recent-date">${esc(formatDate(e.doj))}</span>
          </li>`).join('')
      : '<li class="muted-empty">No employees yet.</li>';

    // Gender split
    const total = list.length;
    const count = (g) => list.filter((e) => e.gender === g).length;
    const male = count('Male');
    const female = count('Female');
    const other = total - male - female;
    if (!total) {
      $('genderSplit').innerHTML = '<p class="muted-empty">Add employees to see the gender split.</p>';
    } else {
      const pct = (n) => ((n / total) * 100).toFixed(2);
      $('genderSplit').innerHTML =
        `<div class="split-bar" role="img" aria-label="Gender split">` +
        `<span class="seg-male" style="width:${pct(male)}%"></span>` +
        `<span class="seg-female" style="width:${pct(female)}%"></span>` +
        `<span class="seg-other" style="width:${pct(other)}%"></span></div>` +
        `<div class="split-legend">` +
        `<span><i class="seg-male"></i>Male ${male}</span>` +
        `<span><i class="seg-female"></i>Female ${female}</span>` +
        (other ? `<span><i class="seg-other"></i>Other ${other}</span>` : '') +
        `</div>`;
    }

    // Joined per year (latest 6 years that have joiners)
    const perYear = {};
    list.forEach((e) => {
      const y = String(e.doj).slice(0, 4);
      perYear[y] = (perYear[y] || 0) + 1;
    });
    const years = Object.keys(perYear).sort().slice(-6);
    const max = Math.max(1, ...years.map((y) => perYear[y]));
    $('yearBars').innerHTML = years.length
      ? years.map((y) => `
          <div class="year-row">
            <span class="year">${esc(y)}</span>
            <div class="year-track"><span style="width:${(perYear[y] / max) * 100}%"></span></div>
            <span class="year-count">${perYear[y]}</span>
          </div>`).join('')
      : '<p class="muted-empty">No joining dates to show yet.</p>';
  }

  function filteredEmployees() {
    const q = $('searchInput').value.trim().toLowerCase();
    if (!q) return state.employees;
    return state.employees.filter((e) => {
      const haystack = [e.empNo, e.empName, e.gender, e.doj, formatDate(e.doj), e.bsalary].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderTable(loading) {
    const wrap = $('employeeTableWrap');
    show($('tableLoading'), !!loading);
    show($('tableError'), false);
    show($('tableEmpty'), false);
    show(wrap, false);
    if (loading) return;

    if (state.loadError) {
      $('tableErrorText').textContent = state.loadError;
      show($('tableError'), true);
      $('employeeCount').textContent = 'Records unavailable';
      return;
    }

    const rows = filteredEmployees();
    const total = state.employees.length;
    const searching = $('searchInput').value.trim() !== '';
    $('employeeCount').textContent = searching
      ? `${rows.length} of ${total} ${total === 1 ? 'record' : 'records'}`
      : `${total} ${total === 1 ? 'record' : 'records'}`;

    if (!rows.length) {
      $('tableEmptyText').textContent = searching
        ? 'No employees match your search. Try a different name or number.'
        : 'No employees yet. Add your first employee to get started.';
      show($('tableEmpty'), true);
      return;
    }

    $('empTbody').innerHTML = rows.map((e) => `
      <tr>
        <td class="emp-id">${esc(e.empNo)}</td>
        <td><div class="emp-cell"><span class="avatar ${avatarClass(e.empNo)}">${esc(initials(e.empName))}</span>${esc(e.empName)}</div></td>
        <td>${esc(formatDate(e.doj))}</td>
        <td>${genderBadge(e.gender)}</td>
        <td class="text-end salary">${esc(formatMoney(e.bsalary))}</td>
        <td class="text-end">
          <div class="row-actions">
            <button type="button" class="act-btn" data-action="view" data-id="${esc(e.empNo)}" title="View employee" aria-label="View ${esc(e.empName)}">${ICON.view}</button>
            <button type="button" class="act-btn act-edit" data-action="edit" data-id="${esc(e.empNo)}" title="Edit employee" aria-label="Edit ${esc(e.empName)}">${ICON.edit}</button>
            <button type="button" class="act-btn act-delete" data-action="delete" data-id="${esc(e.empNo)}" title="Delete employee" aria-label="Delete ${esc(e.empName)}">${ICON.remove}</button>
          </div>
        </td>
      </tr>`).join('');
    show(wrap, true);
  }

  /* ---------------------------------------------------------- navigation */

  function showPage(name) {
    if (!PAGE_TITLES[name]) name = 'dashboard';

    // Leaving the form page cancels edit mode
    if (name !== 'form' && state.editingId !== null) {
      state.editingId = null;
      resetForm();
    }
    state.currentPage = name;
    if (name === 'form' && state.editingId === null) setFormMode(false);

    document.querySelectorAll('.page').forEach((p) => show(p, p.id === `page-${name}`));

    const editing = name === 'form' && state.editingId !== null;
    const activeNav = editing ? 'employees' : name;
    document.querySelectorAll('.nav-item').forEach((a) => a.classList.toggle('active', a.dataset.page === activeNav));

    $('pageTitle').textContent = editing ? 'Edit Employee' : PAGE_TITLES[name];
    document.title = `${editing ? 'Edit Employee' : PAGE_TITLES[name]} · Employee Management`;
    closeSidebar();
    window.scrollTo({ top: 0 });
  }

  function go(name) {
    if (location.hash === `#${name}`) showPage(name);
    else location.hash = name;
  }

  function onHashChange() {
    showPage(location.hash.replace('#', '') || 'dashboard');
  }

  function openSidebar() {
    $('sidebar').classList.add('open');
    $('sidebarBackdrop').classList.add('show');
  }

  function closeSidebar() {
    $('sidebar').classList.remove('open');
    $('sidebarBackdrop').classList.remove('show');
  }

  /* ------------------------------------------------------ add / edit form */

  const FIELD_IDS = { empName: 'fEmpName', doj: 'fDoj', gender: 'fGender', bsalary: 'fBsalary' };

  function setFieldError(field, message) {
    const input = $(FIELD_IDS[field]);
    const feedback = $(`err-${field}`);
    if (!input || !feedback) return;
    input.classList.add('is-invalid');
    feedback.textContent = message;
    // Bootstrap shows .invalid-feedback only when the invalid input is its previous sibling;
    // for the salary input group we force-display it.
    feedback.style.display = 'block';
  }

  function clearFieldErrors() {
    Object.keys(FIELD_IDS).forEach((field) => {
      $(FIELD_IDS[field]).classList.remove('is-invalid');
      const fb = $(`err-${field}`);
      fb.textContent = '';
      fb.style.display = '';
    });
  }

  /** Same rules as the backend, so the user gets instant feedback. */
  function validateForm() {
    clearFieldErrors();
    let ok = true;

    const name = $('fEmpName').value.trim();
    if (!name) { setFieldError('empName', 'Employee name is required'); ok = false; }
    else if (name.length > 100) { setFieldError('empName', 'Employee name must not exceed 100 characters'); ok = false; }

    const doj = $('fDoj').value;
    if (!doj) { setFieldError('doj', 'Date of joining is required'); ok = false; }
    else if (doj > todayISO()) { setFieldError('doj', 'Date of joining cannot be in the future'); ok = false; }

    if (!$('fGender').value) { setFieldError('gender', 'Please select a gender'); ok = false; }

    const salaryText = $('fBsalary').value.trim();
    if (!salaryText) { setFieldError('bsalary', 'Basic salary is required'); ok = false; }
    else if (!/^\d+(\.\d{1,2})?$/.test(salaryText)) {
      setFieldError('bsalary', 'Enter a positive amount with up to 2 decimal places'); ok = false;
    } else if (Number(salaryText) <= 0) {
      setFieldError('bsalary', 'Basic salary must be greater than zero'); ok = false;
    } else if (Number(salaryText) > 99999999.99) {
      setFieldError('bsalary', 'Basic salary cannot exceed 99,999,999.99'); ok = false;
    }
    return ok;
  }

  function resetForm() {
    $('employeeForm').reset();
    clearFieldErrors();
  }

  function setFormMode(editing, empNo) {
    $('formTitle').textContent = editing ? `Edit employee #${empNo}` : 'Add employee';
    $('formSub').textContent = editing
      ? 'Update the details and save your changes.'
      : 'Fill in the details below. All fields are required.';
    $('saveBtnText').textContent = editing ? 'Update employee' : 'Save employee';
  }

  function startAdd() {
    state.editingId = null;
    resetForm();
    setFormMode(false);
    go('form');
  }

  async function startEdit(id) {
    try {
      const emp = await api.get(id);          // GET /api/v1/employees/{empNo}
      state.editingId = emp.empNo;
      resetForm();
      $('fEmpName').value = emp.empName;
      $('fDoj').value = emp.doj;
      $('fGender').value = emp.gender;
      $('fBsalary').value = emp.bsalary;
      setFormMode(true, emp.empNo);
      go('form');
    } catch (err) {
      toast(err.message, 'danger');
      if (err.status === 404) loadEmployees();
    }
  }

  async function onSubmitForm(event) {
    event.preventDefault();
    if (!validateForm()) {
      const firstBad = document.querySelector('#employeeForm .is-invalid');
      if (firstBad) firstBad.focus();
      return;
    }

    const payload = {
      empName: $('fEmpName').value.trim(),
      doj: $('fDoj').value,
      gender: $('fGender').value,
      bsalary: Number($('fBsalary').value)
    };
    const editing = state.editingId !== null;
    const btn = $('saveBtn');
    btn.disabled = true;

    try {
      const saved = editing
        ? await api.update(state.editingId, payload)   // PUT  -> 200
        : await api.create(payload);                   // POST -> 201
      toast(editing ? `${saved.empName} was updated` : `${saved.empName} was added (Empno ${saved.empNo})`);
      state.editingId = null;
      resetForm();
      setFormMode(false);
      await loadEmployees();
      go('employees');
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length) {
        Object.entries(err.errors).forEach(([field, msg]) => setFieldError(field, msg));
      }
      toast(err.message, 'danger');
      if (err.status === 404) { state.editingId = null; loadEmployees(); }
    } finally {
      btn.disabled = false;
    }
  }

  /* --------------------------------------------------- view + delete */

  function openView(id) {
    const emp = state.employees.find((e) => e.empNo === Number(id));
    if (!emp) return;
    state.viewingId = emp.empNo;
    const av = $('viewAvatar');
    av.className = `avatar avatar-lg ${avatarClass(emp.empNo)}`;
    av.textContent = initials(emp.empName);
    $('viewName').textContent = emp.empName;
    $('viewEmpNo').textContent = `Empno ${emp.empNo}`;
    $('viewDoj').textContent = formatDate(emp.doj);
    const yrs = yearsOfService(emp.doj);
    $('viewService').textContent = yrs === 1 ? '1 year' : `${yrs} years`;
    $('viewGender').textContent = emp.gender;
    $('viewSalary').textContent = formatMoney(emp.bsalary);
    const m = modal('viewModal');
    if (m) m.show();
  }

  function askDelete(id) {
    const emp = state.employees.find((e) => e.empNo === Number(id));
    if (!emp) return;
    state.pendingDeleteId = emp.empNo;
    $('deleteModalText').textContent = `${emp.empName} (Empno ${emp.empNo}) will be permanently removed from the database.`;
    const m = modal('deleteModal');
    if (m) m.show();
    else if (window.confirm(`Delete ${emp.empName}?`)) confirmDelete();
  }

  async function confirmDelete() {
    const id = state.pendingDeleteId;
    if (id === null) return;
    const btn = $('confirmDeleteBtn');
    btn.disabled = true;
    try {
      await api.remove(id);                      // DELETE -> 204 (no body)
      toast('Employee deleted');
    } catch (err) {
      toast(err.message, 'danger');
    } finally {
      btn.disabled = false;
      state.pendingDeleteId = null;
      const m = modal('deleteModal');
      if (m) m.hide();
      await loadEmployees();
    }
  }

  /* ------------------------------------------------------------ reports */

  function setReportError(id, inputId, message) {
    const fb = $(id);
    const input = $(inputId);
    if (message) { input.classList.add('is-invalid'); fb.textContent = message; fb.style.display = 'block'; }
    else { input.classList.remove('is-invalid'); fb.textContent = ''; fb.style.display = ''; }
  }

  function renderReport(title, subtitle, data) {
    $('reportTitle').textContent = title;
    $('reportSubtitle').textContent = subtitle;
    $('reportCount').textContent = `${data.length} ${data.length === 1 ? 'result' : 'results'}`;
    show($('reportLoading'), false);
    if (!data.length) {
      show($('reportEmpty'), true);
      show($('reportTableWrap'), false);
      return;
    }
    show($('reportEmpty'), false);
    $('reportTbody').innerHTML = data.map((e) => `
      <tr>
        <td class="emp-id">${esc(e.empNo)}</td>
        <td><div class="emp-cell"><span class="avatar ${avatarClass(e.empNo)}">${esc(initials(e.empName))}</span>${esc(e.empName)}</div></td>
        <td>${esc(formatDate(e.doj))}</td>
        <td>${genderBadge(e.gender)}</td>
        <td class="text-end salary">${esc(formatMoney(e.bsalary))}</td>
      </tr>`).join('');
    show($('reportTableWrap'), true);
  }

  async function runReport(kind, params, title, subtitle, errorTarget) {
    show($('reportResults'), true);
    show($('reportLoading'), true);
    show($('reportEmpty'), false);
    show($('reportTableWrap'), false);
    $('reportTitle').textContent = title;
    $('reportSubtitle').textContent = subtitle;
    $('reportCount').textContent = '…';
    try {
      const data = await api.report(kind, params);
      renderReport(title, subtitle, data);
    } catch (err) {
      show($('reportResults'), false);
      setReportError(errorTarget.feedback, errorTarget.input, err.message);
      toast(err.message, 'danger');
    }
  }

  function clearReportErrors() {
    setReportError('err-prefix', 'prefixLetter', '');
    setReportError('err-experience', 'experienceYears', '');
    setReportError('err-salary', 'minSalary', '');
  }

  function onPrefixSubmit(event) {
    event.preventDefault();
    clearReportErrors();
    const letter = $('prefixLetter').value.trim();
    if (!/^[A-Za-z]$/.test(letter)) {
      setReportError('err-prefix', 'prefixLetter', 'Enter a single letter from A to Z');
      return;
    }
    runReport('prefix', { letter }, `Names starting with “${letter.toUpperCase()}”`,
      'Case-insensitive match on the employee name',
      { feedback: 'err-prefix', input: 'prefixLetter' });
  }

  function onExperienceSubmit(event) {
    event.preventDefault();
    clearReportErrors();
    const text = $('experienceYears').value.trim();
    const years = Number(text);
    if (!/^\d+$/.test(text) || years > 100) {
      setReportError('err-experience', 'experienceYears', 'Enter a whole number from 0 to 100');
      return;
    }
    runReport('experience', { years: text }, `More than ${years} ${years === 1 ? 'year' : 'years'} of service`,
      'Employees whose date of joining is before today minus this many years',
      { feedback: 'err-experience', input: 'experienceYears' });
  }

  function onSalarySubmit(event) {
    event.preventDefault();
    clearReportErrors();
    const text = $('minSalary').value.trim();
    if (!text || !/^\d+(\.\d{1,2})?$/.test(text)) {
      setReportError('err-salary', 'minSalary', 'Enter zero or a positive amount (up to 2 decimals)');
      return;
    }
    runReport('salary', { minSalary: text }, `Basic salary of ${formatMoney(text)} or more`,
      'Salary greater than or equal to the amount entered',
      { feedback: 'err-salary', input: 'minSalary' });
  }

  function clearReports() {
    ['prefixLetter', 'experienceYears', 'minSalary'].forEach((id) => { $(id).value = ''; });
    clearReportErrors();
    show($('reportResults'), false);
    $('reportTbody').innerHTML = '';
  }

  /* ---------------------------------------------------------- start up */

  function bindEvents() {
    window.addEventListener('hashchange', onHashChange);

    $('menuToggle').addEventListener('click', openSidebar);
    $('sidebarBackdrop').addEventListener('click', closeSidebar);

    // Sidebar "Add Employee" always opens an empty form
    $('navAdd').addEventListener('click', (event) => { event.preventDefault(); startAdd(); });

    // Any button marked data-action="go-add"
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-action="go-add"]');
      if (trigger) startAdd();
    });

    // Table row buttons (event delegation)
    $('empTbody').addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.action === 'view') openView(id);
      else if (btn.dataset.action === 'edit') startEdit(id);
      else if (btn.dataset.action === 'delete') askDelete(id);
    });

    $('searchInput').addEventListener('input', () => renderTable(false));
    $('refreshBtn').addEventListener('click', async () => {
      await loadEmployees();
      if (!state.loadError) toast('Records refreshed', 'info');
    });
    $('retryBtn').addEventListener('click', loadEmployees);

    $('employeeForm').addEventListener('submit', onSubmitForm);
    $('resetBtn').addEventListener('click', () => {
      // Reset returns an edit form to the saved values, or empties the add form
      if (state.editingId !== null) startEdit(state.editingId);
      else resetForm();
    });
    $('cancelBtn').addEventListener('click', () => {
      state.editingId = null;
      resetForm();
      setFormMode(false);
      go('employees');
    });

    $('viewEditBtn').addEventListener('click', () => {
      const m = modal('viewModal');
      if (m) m.hide();
      startEdit(state.viewingId);
    });
    $('confirmDeleteBtn').addEventListener('click', confirmDelete);

    $('prefixForm').addEventListener('submit', onPrefixSubmit);
    $('experienceForm').addEventListener('submit', onExperienceSubmit);
    $('salaryForm').addEventListener('submit', onSalarySubmit);
    $('clearReportsBtn').addEventListener('click', clearReports);
  }

  function init() {
    if (typeof bootstrap === 'undefined') show($('bootstrapWarning'), true);
    $('todayLabel').textContent = new Date().toLocaleDateString('en-IN',
      { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    $('fDoj').max = todayISO();      // the date picker cannot select a future date
    bindEvents();
    onHashChange();
    loadEmployees();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
