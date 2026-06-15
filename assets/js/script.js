const icons = [
  'bi-shield-lock', 'bi-map', 'bi-mortarboard', 'bi-book', 'bi-people', 'bi-building',
  'bi-person-vcard', 'bi-calendar-check', 'bi-cash-stack', 'bi-file-earmark-check', 'bi-bell', 'bi-bar-chart'
];

const roles = [
  ['University Admin', 'Central monitoring'], ['College Admin', 'Campus operations'], ['Faculty', 'Academic workspace'], ['Students', 'Self-service portal'],
  ['Employees', 'Profile & payroll'], ['HR Department', 'Employee lifecycle'], ['Payroll Team', 'Salary processing'], ['Examination Cell', 'Exam workflows'],
  ['Admission Cell', 'Merit & allotment'], ['Document Team', 'Verification queue'], ['Fee Cell', 'Student accounts'], ['Alert Admin', 'Notifications']
];

const stats = [
  ['Total Universities', 24, 'bi-building-fill'], ['Total Colleges', 486, 'bi-bank'], ['Total Students', 42860, 'bi-people-fill'], ['Total Employees', 3240, 'bi-person-badge-fill'],
  ['Active Admissions', 12940, 'bi-ui-checks'], ['Exams Scheduled', 128, 'bi-calendar2-week'], ['Payroll Processed', 98, 'bi-cash-coin'], ['Notifications Sent', 18400, 'bi-megaphone-fill']
];

const modules = [
  ['User Management & Role-Based Access', 'Role creation, feature mapping, and user-to-role authorization.', 'bi-shield-check'],
  ['Masters Management', 'Backend configuration for locations, courses, HR, payroll, schemes, grants, colleges, and universities.', 'bi-sliders2'],
  ['Employee Directory Management', 'Employee registration, verification, data change, official updates, ID cards, attendance, and reports.', 'bi-person-vcard'],
  ['Academics Management', 'Lectures, resources, attendance, leave, study material, transfer, student diary, syllabus, and calendar.', 'bi-journal-bookmark'],
  ['Community & Discussion Forum', 'Topic master and discussion chat box for faculty-student collaboration.', 'bi-chat-square-text'],
  ['Fee & Financial Management', 'Student accounts, installment plans, fee structure, payment status, and receipts.', 'bi-wallet2'],
  ['Admission Management System', 'Registration, document upload, choice filling, verification, merit, seat allocation, allotment, and admission fee.', 'bi-person-plus'],
  ['Student Directory', 'Profile lock, auto promote, transfer certificate, enrollment reports, and student details.', 'bi-person-lines-fill'],
  ['Student Management System', 'Achievements, migration certificate, scheme application, and student reports.', 'bi-award'],
  ['Payroll Management', 'Salary heads, attendance, salary generation, salary slips, gratuity, leave encashment, and reports.', 'bi-cash-stack'],
  ['Exam Management', 'Exam setup, schedule, question paper, exam form, admit card, evaluator, result, marksheet, and duplicate marksheet.', 'bi-patch-check'],
  ['Notification & Alert System', 'Admission alerts, fee reminders, exam updates, result notices, and general announcements.', 'bi-bell']
];

const masterGroups = [
  ['User Management', ['Role Creation', 'Role Wise Feature Mapping', 'User to Role Mapping']],
  ['Location Master', ['State', 'Division', 'District', 'Tahsil', 'Block']],
  ['Course Master', ['Category', 'Level', 'Course', 'Course Department', 'Stream', 'Exam Type', 'Mode of Education']],
  ['Subject Master', ['Subject Details', 'Branch Master', 'Subject Category', 'Credit Structure']],
  ['Faculty Master', ['Faculty', 'Faculty Status', 'Office Type', 'Department']],
  ['University & College Master', ['University Type', 'University Category', 'College Type', 'College Category']],
  ['HR Master', ['Post', 'Class', 'Designation Type', 'Designation', 'Section', 'Pay Commission', 'Pay Scale', 'Grade Pay', 'Level', 'Basic Pay', 'Appointment Department', 'Religion', 'Caste', 'Qualification']],
  ['Payroll Master', ['Earning & Deduction', 'Optional Head', 'Loan', 'Policy', 'Challan']],
  ['Scheme & Grant Master', ['Scheme', 'Scheme Type', 'Scheme Category', 'Grant Type', 'Grant Category', 'Eligibility & Approval Process']]
];

const admissionFlow = ['Registration', 'Document Upload', 'Choice Filling', 'Verification', 'Merit List', 'Seat Allocation', 'Allotment Letter', 'Fee Payment', 'Confirmation'];
const payrollFlow = ['Employee Data', 'Salary Heads', 'Attendance', 'Generate Salary', 'Salary Slip', 'Reports'];
const examFlow = ['Exam Setup', 'Schedule', 'Question Paper', 'Exam Form', 'Admit Card', 'Evaluator', 'Result', 'Marksheet', 'Duplicate Marksheet'];

const admissionCards = ['Fill Registration Form', 'Edit Registration Form', 'Configure Document Requirement', 'Upload Documents', 'Seat Availability Updates', 'Fill Choices by Priority', 'Student Preferences Report', 'Document Verification', 'Candidate Rank', 'Generate Merit List', 'Seat Allocation Per Course', 'Accept / Reject Allocation', 'Generate Allotment Letters', 'Set Admission Fee', 'Payment Verification', 'Payment History & Receipt'];
const academicCards = ['Offline Lectures', 'Lecture Resources', 'Attendance Policies', 'Mark Attendance', 'View Attendance Records', 'Request Leave', 'Attendance Reports', 'Add Study Materials', 'Saved Notes and Videos', 'College Transfer', 'Student Diary', 'Event & Holiday Calendar'];
const employeeCards = ['Employee Registration', 'Employee Verification', 'Data Change Request', 'Official Details Update', 'Exam Wise Employee Enrollment', 'Approve Employee ID Card', 'Employee ID Card Generate', 'University Wise ID Card', 'College Wise ID Card', 'Employee Attendance', 'Verification Statistic Report', 'Employee Attendance Report'];
const payrollCards = ['Earning and Deduction', 'Salary Head', 'Salary Optional Head', 'Salary Monthly Head', 'Insurance Policy', 'Loan Information', 'Set Attendance', 'Generate Salary', 'Monthly Pay Bill Sheet', 'Employee Wise Salary Slip', 'Salary Status Report', 'Gratuity', 'Leave Encashment', 'Employee Salary Ledger'];
const examCards = ['Exam Type', 'Add Exam', 'Schedule Exam', 'Question Paper Pattern', 'Fill Exam Form', 'Forward Forms Principal', 'Generate Admit Cards', 'Admit Card Verification', 'Apply as Evaluator', 'Select Evaluators', 'Marks Entry', 'Result Compilation', 'Result Publication', 'Marksheet Printing', 'Apply Revaluation', 'Duplicate Marksheet'];
const studentCards = ['Profile Lock', 'Auto Promote Student', 'Auto Promote Date for Classes', 'Print Transfer Certificate', 'Generate TC', 'Student Statistics Report', 'University/College Wise Enrollment Report', 'Student Pool List Report', 'Achievement Tracking', 'Migration Certificate', 'Apply For Scheme', 'Scheme Wise Generated List'];

const highlights = ['Role-Based Access', 'Smart Admission Tracking', 'Document Verification Queue', 'Exam Readiness', 'Payroll Automation', 'Real-Time Notifications', 'Reports & Analytics', 'Multi-College Monitoring'];
const capability = {
  'Admission Automation': ['Registration Form', 'Document Upload', 'Choice Filling', 'Merit List', 'Seat Allocation', 'Allotment Letter'],
  'Academic Management': ['Lectures', 'Attendance Policies', 'Study Material', 'Student Diary', 'Transfer Approval', 'Academic Calendar'],
  'Employee Management': ['Registration', 'Verification', 'ID Card', 'Attendance', 'Enrollment Report', 'Data Change Request'],
  'Payroll Processing': ['Salary Head', 'Attendance', 'Generate Salary', 'Salary Slip', 'Gratuity', 'Leave Encashment'],
  'Exam Management': ['Exam Master', 'Schedule', 'Question Papers', 'Admit Card', 'Evaluator', 'Result & Marksheet'],
  'Student Services': ['Profile Lock', 'Auto Promote', 'Transfer Certificate', 'Migration Certificate', 'Achievement', 'Scheme Apply'],
  'Reports & Analytics': ['Admission Reports', 'Attendance Reports', 'Payroll Reports', 'Exam Reports', 'Student Reports', 'Verification Reports'],
  'Notification System': ['Admission Alerts', 'Fee Reminders', 'Exam Alerts', 'Payroll Alerts', 'Result Notifications', 'Announcements']
};
const chips = ['Role Creation', 'User Mapping', 'State Master', 'Course Master', 'Faculty Master', 'College Master', 'Employee Registration', 'ID Card', 'Attendance', 'Lectures', 'Study Material', 'Student Diary', 'Fee Plans', 'Registration', 'Choice Filling', 'Document Verification', 'Merit List', 'Seat Allocation', 'Allotment Letter', 'Student Profile', 'Auto Promote', 'Transfer Certificate', 'Salary Process', 'Salary Slip', 'Exam Schedule', 'Admit Card', 'Result', 'Marksheet', 'Duplicate Marksheet', 'Notification System'];
const packages = [
  ['Starter Campus', 'For single college rollout', ['Core masters', 'Student directory', 'Basic admission', 'Academic calendar']],
  ['Professional University', 'For university-level operations', ['All core modules', 'Admission automation', 'Employee & payroll', 'Exam lifecycle']],
  ['Enterprise Multi-College', 'For multi-college ecosystems', ['Multi-campus monitoring', 'Role-based workflows', 'Advanced reports', 'Notification engine']],
  ['Government / Custom Deployment', 'For department-wide rollout', ['Custom integrations', 'Approval workflows', 'Data migration', 'Dedicated support']]
];

function iconFor(index) { return icons[index % icons.length]; }
function renderRoles() {
  const el = document.getElementById('roleGrid');
  el.innerHTML = roles.map((r, i) => `<div class="role-card"><i class="bi ${iconFor(i)}"></i><h6>${r[0]}</h6><small>${r[1]}</small></div>`).join('');
}
function renderStats() {
  const el = document.getElementById('statsGrid');
  el.innerHTML = stats.map(([label, value, icon]) => `<div class="stat-card"><i class="bi ${icon}"></i><strong class="counter" data-target="${value}">0</strong><span>${label}</span></div>`).join('');
}
function renderModules() {
  const el = document.getElementById('moduleCards');
  el.innerHTML = modules.map(([title, desc, icon]) => `<div class="col-md-6 col-xl-4"><div class="module-card"><div class="module-icon"><i class="bi ${icon}"></i></div><h5>${title}</h5><p>${desc}</p><a href="#capability" class="learn">Learn more <i class="bi bi-arrow-right"></i></a></div></div>`).join('');
}
function renderMasters() {
  const el = document.getElementById('masterGrid');
  el.innerHTML = masterGroups.map(([title, items], i) => `<div class="detail-card"><i class="bi ${iconFor(i)}"></i><h5>${title}</h5><ul>${items.map(item => `<li>${item}</li>`).join('')}</ul></div>`).join('');
}
function renderFlow(id, data) {
  const el = document.getElementById(id);
  el.innerHTML = data.map((name, i) => `<div class="workflow-step"><div class="number">${i + 1}</div><h6>${name}</h6></div>`).join('');
}
function renderCompact(id, data, baseIcon = 'bi-check2-circle') {
  const el = document.getElementById(id);
  el.innerHTML = data.map((name, i) => `<div class="compact-card"><i class="bi ${i % 3 === 0 ? baseIcon : iconFor(i)}"></i><h6>${name}</h6><p>Manage, track, approve, and report with role-wise access.</p></div>`).join('');
}
function renderHighlights() {
  const el = document.getElementById('highlightGrid');
  el.innerHTML = highlights.map((h, i) => `<div class="highlight-mini"><i class="bi ${iconFor(i)}"></i><span>${h}</span></div>`).join('');
}
function renderCapability() {
  const el = document.getElementById('capabilityAccordion');
  el.innerHTML = Object.entries(capability).map(([title, items], i) => `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button ${i ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#cap${i}">${title}</button>
      </h2>
      <div id="cap${i}" class="accordion-collapse collapse ${i ? '' : 'show'}" data-bs-parent="#capabilityAccordion">
        <div class="accordion-body"><div class="check-list">${items.map(item => `<span><i class="bi bi-check-circle-fill"></i>${item}</span>`).join('')}</div></div>
      </div>
    </div>`).join('');
}
function renderChips() {
  document.getElementById('featureChips').innerHTML = chips.map(c => `<span>${c}</span>`).join('');
}
function renderPackages() {
  const el = document.getElementById('packageCards');
  el.innerHTML = packages.map((p, i) => `<div class="col-md-6 col-xl-3"><div class="package-card"><span class="badge mb-3">${i === 1 ? 'Popular' : 'Package'}</span><h5>${p[0]}</h5><p class="text-muted">${p[1]}</p><a href="#contact" class="btn btn-sm ums-btn-outline">Contact for Demo</a><ul>${p[2].map(x => `<li><i class="bi bi-check2"></i>${x}</li>`).join('')}</ul></div></div>`).join('');
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = 'true';
      const target = Number(entry.target.dataset.target);
      const duration = 1300;
      const start = performance.now();
      const update = now => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(target * progress);
        entry.target.textContent = value.toLocaleString('en-IN') + (target === 98 ? '%' : '+');
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    });
  }, { threshold: .45 });
  counters.forEach(c => observer.observe(c));
}

function revealOnScroll() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('active'));
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initNavbar() {
  const nav = document.getElementById('mainNavbar');
  const links = document.querySelectorAll('.nav-link');
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', update);
  update();
  links.forEach(link => link.addEventListener('click', () => {
    const collapse = document.querySelector('.navbar-collapse.show');
    if (collapse) bootstrap.Collapse.getInstance(collapse).hide();
  }));
}

function initThemeToggle() {
  const themeOptions = document.querySelectorAll('.theme-option');
  const themeLabel = document.getElementById('themeLabel');

  const applyTheme = (theme, label) => {
    document.body.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = label;
    themeOptions.forEach(option => {
      option.classList.toggle('active', option.dataset.theme === theme);
    });
  };

  themeOptions.forEach(option => {
    option.addEventListener('click', () => {
      applyTheme(option.dataset.theme, option.dataset.label);
    });
  });

  const currentTheme = document.body.getAttribute('data-theme') || 'ocean';
  const activeOption = [...themeOptions].find(option => option.dataset.theme === currentTheme) || themeOptions[0];
  if (activeOption) applyTheme(activeOption.dataset.theme, activeOption.dataset.label);
}


function init() {
  renderRoles();
  renderStats();
  renderModules();
  renderMasters();
  renderFlow('admissionFlow', admissionFlow);
  renderFlow('payrollFlow', payrollFlow);
  renderFlow('examFlow', examFlow);
  renderCompact('admissionCards', admissionCards, 'bi-ui-checks');
  renderCompact('academicCards', academicCards, 'bi-journal-bookmark');
  renderCompact('employeeCards', employeeCards, 'bi-person-vcard');
  renderCompact('payrollCards', payrollCards, 'bi-cash-stack');
  renderCompact('examCards', examCards, 'bi-patch-check');
  renderCompact('studentCards', studentCards, 'bi-person-lines-fill');
  renderHighlights();
  renderCapability();
  renderChips();
  initNavbar();
  initThemeToggle();
  animateCounters();
  revealOnScroll();
}

document.addEventListener('DOMContentLoaded', init);


// Hybrid hero live data fade-in/fade-out animation
function initHeroLiveData() {
  const changingValues = document.querySelectorAll('.fade-value');
  changingValues.forEach(el => {
    const values = (el.dataset.values || el.textContent).split('|');
    let index = 0;
    setInterval(() => {
      el.classList.add('is-changing');
      setTimeout(() => {
        index = (index + 1) % values.length;
        el.textContent = values[index];
        el.classList.remove('is-changing');
      }, 350);
    }, 2100 + Math.random() * 900);
  });
}

document.addEventListener('DOMContentLoaded', initHeroLiveData);

// Final refinement: premium go-to-top button
function initBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;
  const toggle = () => button.classList.toggle('show', window.scrollY > 420);
  window.addEventListener('scroll', toggle, { passive: true });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  toggle();
}

document.addEventListener('DOMContentLoaded', initBackToTop);


/* ===== ERP Added Screens JS ===== */

/* ===== Shared theme + ERP interactive prototype ===== */
(function () {
  const themeLabels = { ocean: "Ocean Blue", violet: "Royal Violet", emerald: "Emerald Mint", sunset: "Sunset Gold" };

  const moduleData = [
    {
      id: "core", title: "Core Administrative Services", desc: "Masters, roles, permissions, configuration, grants, and schemes.", icon: "bi-mortarboard", category: "Favourite", color: "#e11d48", soft: "#fff1f2",
      children: [
        { id: "user-management", title: "User Management", desc: "Manage users, roles, role permissions, and user assignments.", icon: "bi-person-gear", color: "#2563eb", soft: "#eff6ff", children: [
          { id: "users-page", title: "User", desc: "Manage users", icon: "bi-person", page: "user-management", tab: "user" },
          { id: "roles-page", title: "Role", desc: "Manage roles", icon: "bi-clipboard2-data", page: "user-management", tab: "role" },
          { id: "permissions-page", title: "Role Permissions", desc: "Manage role permissions mapping", icon: "bi-key", page: "user-management", tab: "permissions" },
          { id: "assignments-page", title: "User Assignment", desc: "Manage user role assignments", icon: "bi-person-badge", page: "user-management", tab: "assignments" }
        ]},
        { title: "Location Management", desc: "Manage countries, states, divisions, districts, tehsils, and blocks.", icon: "bi-geo-alt", color: "#2563eb", soft: "#eff6ff", children: ["State Master","Division Master","District Master","Tahsil Master","Block Master"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-map" })) },
        { title: "Course Management", desc: "Category, level, course, stream, exam type, and education mode.", icon: "bi-book", color: "#7c3aed", soft: "#f5f3ff", children: ["Category","Level","Course","Course Department","Stream","Exam Type","Mode of Education"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-journal" })) },
        { title: "Subject Management", desc: "Manage subject, categories, and more.", icon: "bi-book", color: "#7c3aed", soft: "#f5f3ff", children: ["Subject Details","Branch Master","Subject Category","Credit Structure"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-book" })) },
        { title: "Faculty Admin", desc: "Manage office types, departments, and designations.", icon: "bi-buildings", color: "#10b981", soft: "#ecfdf5", children: ["Faculty","Faculty Status","Office Type","Department"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-building" })) },
        { title: "Human Resource", desc: "Manage office types, departments, and designations.", icon: "bi-building-fill-gear", color: "#e11d48", soft: "#fff1f2", children: ["Post","Class","Designation Type","Designation","Section","Pay Commission","Pay Scale","Grade Pay","Level","Basic Pay","Appointment Department","Religion","Caste","Qualification"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-sliders" })) },
        { title: "College", desc: "Manage college types and category.", icon: "bi-mortarboard", color: "#6366f1", soft: "#eef2ff", children: ["University Type","University Category","College Type","College Category"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-bank" })) },
        { title: "Other Masters", desc: "Manage masters.", icon: "bi-mortarboard", color: "#6366f1", soft: "#eef2ff", children: ["Payroll Master","Scheme Master","Grant Master"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-sliders" })) },
        { title: "Grant", desc: "Manage grant types and categories.", icon: "bi-award", color: "#7c3aed", soft: "#f5f3ff", children: ["Grant Type","Grant Category","Apply Grants"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-award" })) },
        { title: "Scheme", desc: "Manage scheme types and categories.", icon: "bi-clipboard-check", color: "#0891b2", soft: "#ecfeff", children: ["Scheme","Scheme Type","Scheme Category"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-card-checklist" })) }
      ]
    },
    { id: "employee", title: "Employee Services", desc: "Employee lifecycle, verification, ID card, attendance, and reports.", icon: "bi-people-fill", category: "HR", color: "#e11d48", soft: "#fff1f2", children: ["Employee Registration","Employee Verification","Employee Data Change Request","Official Details Update","Exam Wise Employee Enrollment","Employee ID Card Approval","Employee ID Card Generate","University Wise ID Card","College Wise ID Card","Employee Attendance","Employee Reports"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-person-vcard" })) },
    { id: "academics", title: "Academics", desc: "Lectures, attendance, resources, transfer, diary, and academic calendar.", icon: "bi-grid-3x3-gap", category: "Academics", color: "#7c3aed", soft: "#f5f3ff", children: ["Offline Lectures","Lecture Resources","Attendance Policies","Mark Attendance","View Attendance Records","Request Leave","Attendance Reports","Add Study Materials","Saved Notes and Videos","View Study Materials","College Transfer","Student Diary","Syllabus","Academic Calendar","Event & Holiday Calendar"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-journal-bookmark" })) },
    { id: "affiliation", title: "Affiliation Management System", desc: "University and college affiliation workflows and status tracking.", icon: "bi-people-fill", category: "Operation", color: "#e11d48", soft: "#fff1f2", children: ["Affiliation Application","Inspection Setup","Affiliation Status","Affiliation Reports"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-building-check" })) },
    { id: "admission", title: "Admission Management", desc: "Registration, documents, choice filling, verification, merit, allotment, and fee.", icon: "bi-person-plus", category: "Academics", color: "#2563eb", soft: "#eff6ff", children: ["Registration Form","Upload Document","Choice Filling","Document Verification","Merit List","Seat Allocation","Allotment Letter","Admission Fee","Payment Verification","Payment History & Receipt","Admission Reports"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-ui-checks" })) },
    { id: "student-directory", title: "Student Directory", desc: "Student profile, promotion, TC, statistics, enrollment, and reports.", icon: "bi-person-lines-fill", category: "Academics", color: "#10b981", soft: "#ecfdf5", children: ["Student Profile","Auto Promote Students","Transfer Certificate","Student Statistics Report","Enrollment Report","Admission Report","Student Details Report"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-person-lines-fill" })) },
    { id: "student-management", title: "Student Management", desc: "Achievements, migration certificate, scheme application, and reports.", icon: "bi-award", category: "Academics", color: "#f59e0b", soft: "#fffbeb", children: ["Achievement Tracking","Migration Certificate","Apply Scheme","Scheme Wise Generated List"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-award" })) },
    { id: "fee", title: "Fee & Financial Management", desc: "Student accounts, installments, fee tracking, receipts, and reports.", icon: "bi-wallet2", category: "Finance", color: "#f59e0b", soft: "#fffbeb", children: ["Student Accounts","Installment Plans","Fee Structure","Payment Status","Receipt Download","Payment Report"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-wallet2" })) },
    { id: "payroll", title: "Payroll", desc: "Salary heads, salary process, slips, reports, gratuity, and leave encashment.", icon: "bi-cash-stack", category: "Finance", color: "#10b981", soft: "#ecfdf5", children: ["Payroll Baseline Data","Salary Head","Salary Optional Head","Salary Monthly Head","Insurance Policy","Loan Information","Set Attendance","Generate Salary","Salary Process","Salary Slip","Payroll Reports","Gratuity","Leave Encashment"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-cash-stack" })) },
    { id: "exam", title: "Exam Management", desc: "Exam setup, schedule, question paper, form, admit card, result, and marksheet.", icon: "bi-patch-check", category: "Academics", color: "#7c3aed", soft: "#f5f3ff", children: ["Exam Master","Exam Schedule","Question Papers","Exam Form","Admit Card","Evaluator","Marks Entry","Result Compilation","Result Publication","Marksheet Generation","Revaluation","Retotaling","Duplicate Marksheet"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-patch-check" })) },
    { id: "alerts", title: "Notification & Alert System", desc: "Admission, exam, fee, attendance, payroll, verification, and result alerts.", icon: "bi-bell", category: "Operation", color: "#e11d48", soft: "#fff1f2", children: ["Admission Alerts","Exam Alerts","Fee Reminders","Attendance Notifications","Payroll Alerts","Document Verification Updates","Result Notifications","General Announcements"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-bell" })) },
    { id: "community", title: "Community & Discussion Forum", desc: "Topic master and discussion chat box for campus collaboration.", icon: "bi-chat-dots", category: "Operation", color: "#0891b2", soft: "#ecfeff", children: ["Topic Master","Discussion Chat Box"].map(n => ({ title: n, desc: `Manage ${n.toLowerCase()}`, icon: "bi-chat-dots" })) }
  ];

  let currentStack = [];
  let userRows = [
    ["EMP20260608100032", "Nayan", "Rajput", "nayan@gmail.com", "Active"],
    ["58745", "Aman", "Sharma", "amansharma5467@gmail.com", "Active"],
    ["testuser", "", "", "test@test.com", "Active"],
    ["Arx", "", "", "arx.test.com", "Active"],
    ["admin@universityerp.com", "", "", "admin@universityerp.com", "Active"],
    ["admin", "", "", "admin@university.edu", "Active"],
    ["faculty", "", "", "faculty@university.edu", "Active"],
    ["E0001", "Rahul", "Singh", "rahulsingh013@gmail.com", "Active"]
  ];
  let roleRows = ["Admins", "Administrator", "Faculty", "Student", "Employee", "SIS", "HOD Manager", "Principal", "Exam Cell", "Payroll Admin"];
  let selectedRole = "Admins";

  function setTheme(theme, label) {
    document.body.dataset.theme = theme;
    localStorage.setItem("umsTheme", theme);
    document.querySelectorAll(".theme-label").forEach(el => el.textContent = label || themeLabels[theme] || "Ocean Blue");
    document.querySelectorAll(".theme-option").forEach(btn => btn.classList.toggle("active", btn.dataset.theme === theme));
  }

  function initTheme() {
    const stored = localStorage.getItem("umsTheme") || document.body.dataset.theme || "ocean";
    setTheme(stored, themeLabels[stored]);
    document.querySelectorAll(".theme-option").forEach(btn => {
      btn.addEventListener("click", () => {
        setTheme(btn.dataset.theme, btn.dataset.label);
        closeMenus();
      });
    });
  }

  function closeMenus() {
    document.querySelectorAll(".action-menu.show").forEach(menu => menu.classList.remove("show"));
  }

  function initHeaderActions() {
    const toggles = [
      ["themeBtn", "themePanel"],
      ["helpBtn", "helpPanel"],
      ["notifyBtn", "notificationPanel"],
      ["quickMenuBtn", "quickMenuPanel"],
      ["profileBtn", "profilePanel"]
    ];
    toggles.forEach(([btnId, panelId]) => {
      const btn = document.getElementById(btnId);
      const panel = document.getElementById(panelId);
      if (!btn || !panel) return;
      btn.addEventListener("click", e => {
        e.stopPropagation();
        document.querySelectorAll(".action-menu.show").forEach(menu => menu !== panel && menu.classList.remove("show"));
        panel.classList.toggle("show");
      });
    });
    document.addEventListener("click", closeMenus);

    const darkBtn = document.getElementById("darkModeBtn");
    if (darkBtn) {
      darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("erp-dark");
        darkBtn.innerHTML = document.body.classList.contains("erp-dark") ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
      });
    }

    document.querySelectorAll("[data-shortcut]").forEach(btn => {
      btn.addEventListener("click", () => {
        const shortcut = btn.dataset.shortcut;
        closeMenus();
        if (shortcut === "home") {
          currentStack = [];
          showCards();
          return;
        }
        const map = { admission: "admission", academics: "academics", employee: "employee", payroll: "payroll", exam: "exam" };
        const item = moduleData.find(m => m.id === map[shortcut]);
        if (item) {
          currentStack = [item];
          showCards();
        } else {
          toast("Prototype shortcut opened.");
        }
      });
    });
  }

  function currentItems() {
    let items = moduleData;
    currentStack.forEach(item => items = item.children || []);
    return items.filter(item => item && typeof item === "object");
  }

  function activeFilter() {
    const btn = document.querySelector("#filterTabs button.active");
    return btn ? btn.dataset.filter : "Favourite";
  }

  function cardTemplate(item, index) {
    const color = item.color || ["#2563eb", "#7c3aed", "#10b981", "#f59e0b", "#e11d48", "#0891b2"][index % 6];
    const soft = item.soft || ["#eff6ff", "#f5f3ff", "#ecfdf5", "#fffbeb", "#fff1f2", "#ecfeff"][index % 6];
    return `<article class="service-card" style="--card-color:${color};--card-soft:${soft}" data-index="${index}">
      <div class="service-icon"><i class="bi ${item.icon || "bi-grid"}"></i></div>
      <div class="card-arrow"><i class="bi bi-arrow-up-right"></i></div>
      <h3>${item.title}</h3>
      <p>${item.desc || "Open and manage related records, approvals, and reports."}</p>
      <span class="badge-line">${item.children ? item.children.length + " Services" : "Open Page"}</span>
    </article>`;
  }

  function renderBreadcrumb(managementTab) {
    const row = document.getElementById("breadcrumbRow");
    if (!row) return;
    if (!currentStack.length && !managementTab) {
      row.classList.remove("show");
      row.innerHTML = "";
      return;
    }
    row.classList.add("show");
    let html = `<button data-level="-1">Home</button>`;
    if (managementTab) {
      html += `<i class="bi bi-chevron-right"></i><button data-management-home="true">Master</button><i class="bi bi-chevron-right"></i><button data-management-home="true">User Management</button><i class="bi bi-chevron-right"></i><button>${managementTitle(managementTab, true)}</button>`;
    } else {
      currentStack.forEach((item, i) => html += `<i class="bi bi-chevron-right"></i><button data-level="${i}">${item.title}</button>`);
    }
    row.innerHTML = html;
    row.querySelectorAll("[data-level]").forEach(btn => btn.addEventListener("click", () => {
      const level = Number(btn.dataset.level);
      currentStack = level === -1 ? [] : currentStack.slice(0, level + 1);
      showCards();
    }));
    row.querySelectorAll("[data-management-home]").forEach(btn => btn.addEventListener("click", () => {
      currentStack = [moduleData[0], moduleData[0].children[0]];
      showCards();
    }));
  }

  function showCards(filter = activeFilter()) {
    const isHome = currentStack.length === 0;
    const workspaceHero = document.getElementById("workspaceHero");
    const compactHead = document.getElementById("compactPageHead");
    const widgets = document.getElementById("dashboardWidgets");
    const serviceToolbar = document.getElementById("serviceToolbar");
    const filterTabs = document.getElementById("filterTabs");
    const grid = document.getElementById("serviceGrid");
    const management = document.getElementById("managementScreen");
    if (!grid) return;

    management.classList.remove("show");
    grid.style.display = "grid";
    serviceToolbar.style.display = "";
    workspaceHero.style.display = isHome ? "flex" : "none";
    compactHead.classList.toggle("show", !isHome);
    widgets.style.display = isHome ? "grid" : "none";
    filterTabs.style.display = isHome ? "flex" : "none";

    if (!isHome) {
      const last = currentStack[currentStack.length - 1];
      document.getElementById("compactTitle").textContent = last.title;
      document.getElementById("compactSubtitle").textContent = currentStack.length === 1 ? "Select a submodule to manage your workspace." : "Select a page to continue.";
      document.getElementById("servicesHeading").textContent = last.title;
    } else {
      document.getElementById("servicesHeading").textContent = "All Services";
    }

    let items = currentItems();
    if (isHome && filter && filter !== "All" && filter !== "Favourite") items = items.filter(item => item.category === filter);
    if (isHome && filter === "Favourite") items = items.slice(0, 4);

    grid.innerHTML = items.map(cardTemplate).join("");
    grid.querySelectorAll(".service-card").forEach(card => card.addEventListener("click", () => {
      const item = items[Number(card.dataset.index)];
      if (item.page === "user-management") {
        showManagement(item.tab || "user");
      } else if (item.children && item.children.length) {
        currentStack.push(item);
        showCards("All");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        toast(item.title + " page prototype.");
      }
    }));

    renderBreadcrumb();
  }

  function managementTitle(tab, plural) {
    const map = { user: plural ? "Users" : "User", role: plural ? "Roles" : "Role", permissions: "Role Permissions", assignments: "User Assignments" };
    return map[tab] || "User";
  }

  function showManagement(tab = "user") {
    document.getElementById("workspaceHero").style.display = "none";
    document.getElementById("compactPageHead").classList.remove("show");
    document.getElementById("dashboardWidgets").style.display = "none";
    document.getElementById("serviceToolbar").style.display = "none";
    document.getElementById("filterTabs").style.display = "none";
    document.getElementById("serviceGrid").style.display = "none";
    document.getElementById("managementScreen").classList.add("show");

    document.querySelectorAll("#managementTabs button").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tab));
    renderBreadcrumb(tab);

    const content = document.getElementById("managementContent");
    if (tab === "user") content.innerHTML = userTable();
    if (tab === "role") content.innerHTML = roleTable();
    if (tab === "permissions") content.innerHTML = permissionScreen();
    if (tab === "assignments") content.innerHTML = assignmentScreen();

    bindManagementActions(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function userTable() {
    return `<div class="page-title"><h1>User</h1><p>Manage the list of all users in the system.</p></div>
      <div class="table-card">
        <div class="table-toolbar"><input class="grid-search" placeholder="Search..." data-table-search><button class="erp-primary" data-create="user"><i class="bi bi-plus-lg"></i> Create</button></div>
        <table class="data-table"><thead><tr><th>S.No.</th><th>User Name ↕</th><th>First Name ↕</th><th>Last Name ↕</th><th>Email ↕</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${userRows.map((r, i) => `<tr><td>${i + 1}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="status-pill">${r[4]}</span></td><td><button class="action-mini" data-edit-user="${i}"><i class="bi bi-pencil"></i></button><button class="action-mini" data-delete-user="${i}"><i class="bi bi-trash"></i></button></td></tr>`).join("")}</tbody></table>
        <div class="pagination-row"><span>Showing 1-10 of 45 items</span><span>« ‹ <b>1</b> 2 3 › »</span></div>
      </div>`;
  }

  function roleTable() {
    return `<div class="page-title"><h1>Role</h1><p>Manage the list of all roles in the system.</p></div>
      <div class="table-card">
        <div class="table-toolbar"><input class="grid-search" placeholder="Search..." data-table-search><button class="erp-primary" data-create="role"><i class="bi bi-plus-lg"></i> Create</button></div>
        <table class="data-table"><thead><tr><th>S.No.</th><th>Role Name ↕</th><th>Description</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${roleRows.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td><td>${r} access group</td><td><span class="status-pill">Active</span></td><td><button class="action-mini" data-edit-role="${i}"><i class="bi bi-pencil"></i></button><button class="action-mini" data-delete-role="${i}"><i class="bi bi-trash"></i></button></td></tr>`).join("")}</tbody></table>
        <div class="pagination-row"><span>Showing 1-10 of ${roleRows.length} items</span><span>« ‹ <b>1</b> › »</span></div>
      </div>`;
  }

  function roleList() {
    return `<div class="side-panel"><div class="table-toolbar"><div><h3>Roles</h3><p>Select a role to manage access.</p></div><button class="erp-primary" data-create="role">+ Add</button></div>
      <input class="grid-search" placeholder="Search roles...">
      <div class="role-list">${roleRows.map(r => `<div class="role-item ${r === selectedRole ? "active" : ""}" data-select-role="${r}"><span><i class="bi bi-people"></i> ${r}</span><span><button class="action-mini"><i class="bi bi-pencil"></i></button><button class="action-mini"><i class="bi bi-trash"></i></button></span></div>`).join("")}</div>
      <small>Showing ${roleRows.length} of ${roleRows.length} roles</small></div>`;
  }

  function permissionScreen() {
    const modules = ["User", "Role", "Role Permissions", "User Assignment", "Admission", "Academics", "Exam", "Payroll"];
    return `<div class="page-title"><h1>Role Permissions</h1><p>Manage permission matrix for selected role.</p></div>
      <div class="split-layout">${roleList()}<div class="data-panel"><h3>${selectedRole} Permissions</h3><p>Set feature access by operation.</p>
      <div class="permission-grid">${modules.map(m => `<div class="permission-row"><b>${m}</b><label><input type="checkbox" checked> View</label><label><input type="checkbox" checked> Create</label><label><input type="checkbox"> Edit</label><label><input type="checkbox"> Delete</label><label><input type="checkbox"> Approve</label></div>`).join("")}</div>
      <div class="form-actions"><button class="erp-primary" data-save-permissions>Save Permissions</button></div></div></div>`;
  }

  function assignmentScreen() {
    return `<div class="page-title"><h1>User Assignments</h1><p>Manage user assignments in the system.</p></div>
      <div class="split-layout">${roleList()}<div class="data-panel"><div class="table-toolbar"><h3>User Assignments</h3><button class="erp-primary" data-create="assignment"><i class="bi bi-plus-lg"></i> Create</button></div>
      <input class="grid-search" placeholder="Search...">
      <table class="data-table"><thead><tr><th>User ↕</th><th>Role ↕</th><th>Domain ↕</th><th>Action</th></tr></thead><tbody><tr><td>admin</td><td>Administrator</td><td>GLOBAL</td><td><button class="action-mini" data-edit-assignment><i class="bi bi-pencil"></i></button><button class="action-mini"><i class="bi bi-trash"></i></button></td></tr></tbody></table>
      <div class="pagination-row"><span>Showing 1-1 of 1 items</span><span>« ‹ <b>1</b> › »</span></div></div></div>`;
  }

  function bindManagementActions(tab) {
    document.querySelectorAll("#managementTabs button").forEach(btn => btn.onclick = () => showManagement(btn.dataset.tab));
    document.querySelectorAll("[data-select-role]").forEach(el => el.onclick = () => { selectedRole = el.dataset.selectRole; showManagement(tab); });
    document.querySelectorAll("[data-create]").forEach(btn => btn.onclick = () => openForm(btn.dataset.create));
    document.querySelectorAll("[data-edit-user]").forEach(btn => btn.onclick = () => openForm("user", Number(btn.dataset.editUser)));
    document.querySelectorAll("[data-delete-user]").forEach(btn => btn.onclick = () => { userRows.splice(Number(btn.dataset.deleteUser), 1); showManagement("user"); toast("User deleted."); });
    document.querySelectorAll("[data-edit-role]").forEach(btn => btn.onclick = () => openForm("role", Number(btn.dataset.editRole)));
    document.querySelectorAll("[data-delete-role]").forEach(btn => btn.onclick = () => { roleRows.splice(Number(btn.dataset.deleteRole), 1); showManagement("role"); toast("Role deleted."); });
    document.querySelectorAll("[data-save-permissions]").forEach(btn => btn.onclick = () => toast("Permissions saved."));
    document.querySelectorAll("[data-table-search]").forEach(input => input.oninput = () => filterTable(input));
  }

  function filterTable(input) {
    const q = input.value.toLowerCase();
    const rows = input.closest(".table-card, .data-panel")?.querySelectorAll("tbody tr") || [];
    rows.forEach(row => row.style.display = row.textContent.toLowerCase().includes(q) ? "" : "none");
  }

  function openForm(type, index) {
    const modal = document.getElementById("formModal");
    const backdrop = document.getElementById("modalBackdrop");
    if (!modal || !backdrop) return;
    const isRole = type === "role";
    const title = index != null ? `Edit ${isRole ? "Role" : type === "assignment" ? "Assignment" : "User"}` : `Create ${isRole ? "Role" : type === "assignment" ? "Assignment" : "User"}`;
    modal.innerHTML = `<h3>${title}</h3>
      ${isRole ? `<label>Role Name</label><input value="${index != null ? roleRows[index] : ""}" id="formRoleName"><label>Description</label><input value="${index != null ? roleRows[index] + " access group" : ""}">`
        : type === "assignment" ? `<label>User</label><input value="admin"><label>Role</label><select><option>Administrator</option><option>Faculty</option><option>Student</option></select><label>Domain</label><input value="GLOBAL">`
        : `<label>User Name</label><input value="${index != null ? userRows[index][0] : ""}" id="formUserName"><label>First Name</label><input value="${index != null ? userRows[index][1] : ""}" id="formFirstName"><label>Last Name</label><input value="${index != null ? userRows[index][2] : ""}" id="formLastName"><label>Email</label><input value="${index != null ? userRows[index][3] : ""}" id="formEmail">`}
      <div class="form-actions"><button class="erp-outline" data-close-form>Cancel</button><button class="erp-primary" data-save-form>Save</button></div>`;
    modal.classList.add("show");
    backdrop.classList.add("show");
    modal.querySelector("[data-close-form]").onclick = closeForm;
    backdrop.onclick = closeForm;
    modal.querySelector("[data-save-form]").onclick = () => {
      if (isRole) {
        const name = modal.querySelector("#formRoleName").value || "New Role";
        if (index != null) roleRows[index] = name; else roleRows.unshift(name);
        closeForm(); showManagement("role"); toast("Role saved.");
      } else if (type === "assignment") {
        closeForm(); showManagement("assignments"); toast("Assignment saved.");
      } else {
        const row = [
          modal.querySelector("#formUserName").value || "newuser",
          modal.querySelector("#formFirstName").value || "New",
          modal.querySelector("#formLastName").value || "User",
          modal.querySelector("#formEmail").value || "newuser@university.edu",
          "Active"
        ];
        if (index != null) userRows[index] = row; else userRows.unshift(row);
        closeForm(); showManagement("user"); toast("User saved.");
      }
    };
  }

  function closeForm() {
    document.getElementById("formModal")?.classList.remove("show");
    document.getElementById("modalBackdrop")?.classList.remove("show");
  }

  function toast(message) {
    const el = document.getElementById("toastMsg");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2200);
  }

  function initFilters() {
    const tabs = document.getElementById("filterTabs");
    if (!tabs) return;
    tabs.addEventListener("click", e => {
      const btn = e.target.closest("button");
      if (!btn) return;
      tabs.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentStack = [];
      showCards(btn.dataset.filter);
    });
  }

  function initSearch() {
    const input = document.getElementById("erpSearch");
    if (!input) return;
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      document.querySelectorAll(".service-card").forEach(card => card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none");
    });
  }

  function initBack() {
    const btn = document.getElementById("backBtn");
    if (btn) btn.onclick = () => { currentStack.pop(); showCards(); };
  }

  function initBackTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;
    const update = () => btn.classList.toggle("show", window.scrollY > 420);
    window.addEventListener("scroll", update, { passive: true });
    btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    update();
  }

  function initLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;
    const toggle = document.getElementById("togglePassword");
    const input = document.getElementById("passwordInput");
    if (toggle && input) toggle.onclick = () => {
      input.type = input.type === "password" ? "text" : "password";
      toggle.innerHTML = input.type === "password" ? '<i class="bi bi-eye"></i>' : '<i class="bi bi-eye-slash"></i>';
    };
    form.addEventListener("submit", e => {
      e.preventDefault();
      const btn = document.getElementById("loginSubmit");
      btn.classList.add("loading");
      btn.disabled = true;
      setTimeout(() => { window.location.href = "erp.html"; }, 650);
    });
  }

  function initLandingNav() {
    const nav = document.querySelector(".landing-nav, .ums-navbar");
    if (!nav) return;
    const update = () => nav.classList.toggle("scrolled", window.scrollY > 20);
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLandingNav();
    initHeaderActions();
    initFilters();
    initSearch();
    initBack();
    initBackTop();
    initLogin();
    if (document.getElementById("serviceGrid")) showCards();
  });
})();


/* ===== Refinement pass JS overrides ===== */
(function () {
  function closeAllActionMenus() {
    document.querySelectorAll(".action-menu.show").forEach(menu => menu.classList.remove("show"));
  }

  function softToast(message) {
    const el = document.getElementById("toastMsg");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2200);
  }

  function setHomeFromAnywhere() {
    try {
      if (typeof currentStack !== "undefined") currentStack = [];
      if (typeof showCards === "function") showCards("Favourite");
    } catch (e) {
      window.location.href = "erp.html";
    }
  }

  function buildQuickMenu() {
    const panel = document.getElementById("quickMenuPanel");
    if (!panel) return;
    const favs = [
      ["core", "bi-card-list", "Core Administr..."],
      ["employee", "bi-people", "Employee Services"],
      ["academics", "bi-grid-3x3-gap", "Academics"],
      ["affiliation", "bi-people", "Affiliation Managem..."]
    ];
    const cats = [
      ["core", "bi-card-list", "Core Administrative Services", "Dashboard • Courses • Progress • Finance • Profile"],
      ["employee", "bi-people", "Employee Services", "Registration • Verification • ID Card • Attendance"],
      ["academics", "bi-journal-bookmark", "Academics", "Lectures • Attendance • Study Material • Calendar"],
      ["admission", "bi-person-plus", "Admission Management", "Registration • Merit • Seat Allocation • Fees"],
      ["payroll", "bi-cash-stack", "Payroll", "Salary • Slip • Reports • Gratuity"],
      ["exam", "bi-patch-check", "Exam Management", "Schedule • Admit Card • Result • Marksheet"],
      ["alerts", "bi-bell", "Notification System", "Alerts • Reminders • Announcements"]
    ];
    panel.innerHTML = `
      <div class="quick-panel-inner">
        <div class="quick-panel-head"><h3>Quick Links</h3><button class="quick-edit-btn" type="button"><i class="bi bi-pencil-square"></i> Edit</button></div>
        <div class="quick-section-label">Favorites</div>
        <div class="quick-favs">
          ${favs.map(([id, icon, label]) => `<button class="quick-fav-tile" data-quick-target="${id}" type="button"><i class="bi ${icon}"></i><span>${label}</span></button>`).join("")}
        </div>
        <div class="quick-section-label">Categories</div>
        <div class="quick-categories">
          ${cats.map(([id, icon, title, desc]) => `<button class="quick-category" data-quick-target="${id}" type="button"><i class="bi ${icon}"></i><span><b>${title}</b><small>${desc}</small></span><em class="bi bi-chevron-right"></em></button>`).join("")}
        </div>
        <button class="quick-view-all" data-quick-target="home" type="button">View All Services</button>
      </div>`;
  }

  function buildNotificationPanel() {
    const panel = document.getElementById("notificationPanel");
    if (!panel) return;
    const rows = [
      ["bi-person-plus", "Admission verification queue updated", "24 new applications need review", "2 min ago"],
      ["bi-calendar-check", "Exam schedule ready for review", "Semester exam draft generated", "18 min ago"],
      ["bi-wallet2", "Fee reminders sent to students", "1,240 reminders delivered", "1 hr ago"],
      ["bi-cash-coin", "Payroll processed for this month", "98% salary slips generated", "Today"]
    ];
    panel.innerHTML = `
      <div class="panel-header"><h3>Notifications</h3><button type="button" id="markReadBtn">Mark all read</button></div>
      <div class="notification-list">
        ${rows.map(([icon, title, text, time]) => `<div class="notification-item"><i class="bi ${icon}"></i><span><b>${title}</b><small>${text}</small><time>${time}</time></span></div>`).join("")}
      </div>`;
    const mark = document.getElementById("markReadBtn");
    if (mark) mark.addEventListener("click", () => softToast("All notifications marked as read."));
  }

  function buildHelpPanel() {
    const panel = document.getElementById("helpPanel");
    if (!panel) return;
    const rows = [
      ["bi-life-preserver", "Help Center", "Find guides and support articles"],
      ["bi-file-earmark-text", "Documentation", "Read ERP module documentation"],
      ["bi-headset", "Contact Support", "Raise a support request"],
      ["bi-keyboard", "Keyboard Shortcuts", "View productivity shortcuts"],
      ["bi-activity", "System Status", "Check service availability"]
    ];
    panel.innerHTML = `
      <div class="panel-header"><h3>Help & Support</h3></div>
      <div class="help-list">
        ${rows.map(([icon, title, desc]) => `<a href="#" class="help-item"><i class="bi ${icon}"></i><span><b>${title}</b><small>${desc}</small></span></a>`).join("")}
      </div>`;
  }

  function buildProfilePanel() {
    const panel = document.getElementById("profilePanel");
    if (!panel) return;
    panel.innerHTML = `
      <div class="profile-head"><span>A</span><div><b>admin</b><small>Administrator</small></div></div>
      <div class="profile-list">
        <a href="#"><i class="bi bi-person"></i> Profile</a>
        <a href="#"><i class="bi bi-gear"></i> Settings</a>
        <a href="#"><i class="bi bi-clock-history"></i> Activity Log</a>
        <a href="login.html"><i class="bi bi-box-arrow-right"></i> Logout</a>
      </div>`;
  }

  function navigateQuick(id) {
    closeAllActionMenus();
    // Use existing visible card mechanism if possible
    if (id === "home") return setHomeFromAnywhere();
    const cards = Array.from(document.querySelectorAll(".service-card"));
    const matched = cards.find(card => card.textContent.toLowerCase().includes(id.replace("-", " "))) ||
      cards.find(card => card.textContent.toLowerCase().includes({
        core: "core administrative",
        employee: "employee services",
        academics: "academics",
        affiliation: "affiliation",
        admission: "admission",
        payroll: "payroll",
        exam: "exam",
        alerts: "notification"
      }[id] || id));
    if (matched) matched.click();
    else {
      setHomeFromAnywhere();
      setTimeout(() => {
        const after = Array.from(document.querySelectorAll(".service-card")).find(card => card.textContent.toLowerCase().includes({
          core: "core administrative",
          employee: "employee services",
          academics: "academics",
          affiliation: "affiliation",
          admission: "admission",
          payroll: "payroll",
          exam: "exam",
          alerts: "notification"
        }[id] || id));
        if (after) after.click();
      }, 80);
    }
  }

  function improvePaginationMarkup() {
    document.querySelectorAll(".pagination-row").forEach(row => {
      const last = row.querySelector("span:last-child");
      if (!last || last.classList.contains("pager")) return;
      last.classList.add("pager");
      last.innerHTML = `<button type="button">«</button><button type="button">‹</button><b>1</b><button type="button">2</button><button type="button">3</button><button type="button">›</button><button type="button">»</button>`;
    });
  }

  function improveGlobalSearch() {
    const input = document.getElementById("erpSearch");
    if (!input) return;
    const old = input.cloneNode(true);
    input.parentNode.replaceChild(old, input);
    old.addEventListener("input", () => {
      const q = old.value.trim().toLowerCase();
      document.querySelectorAll(".no-result").forEach(el => el.remove());

      const cards = Array.from(document.querySelectorAll(".service-card")).filter(card => card.offsetParent !== null);
      if (cards.length) {
        let visible = 0;
        cards.forEach(card => {
          const match = card.textContent.toLowerCase().includes(q);
          card.style.display = !q || match ? "" : "none";
          if (!q || match) visible++;
        });
        const grid = document.getElementById("serviceGrid");
        if (q && visible === 0 && grid) grid.insertAdjacentHTML("beforeend", `<div class="no-result">No matching result found for “${old.value}”.</div>`);
        return;
      }

      const rows = Array.from(document.querySelectorAll(".data-table tbody tr"));
      if (rows.length) {
        let visible = 0;
        rows.forEach(row => {
          const match = row.textContent.toLowerCase().includes(q);
          row.style.display = !q || match ? "" : "none";
          if (!q || match) visible++;
        });
        const table = document.querySelector(".table-card, .data-panel");
        if (q && visible === 0 && table) table.insertAdjacentHTML("beforeend", `<div class="no-result">No matching result found for “${old.value}”.</div>`);
      }
    });
  }

  function observeManagementRenders() {
    const content = document.getElementById("managementContent");
    if (!content) return;
    const observer = new MutationObserver(() => {
      improvePaginationMarkup();
      improveGlobalSearch();
    });
    observer.observe(content, { childList: true, subtree: true });
  }

  function initRefinements() {
    buildQuickMenu();
    buildNotificationPanel();
    buildHelpPanel();
    buildProfilePanel();

    document.addEventListener("click", (e) => {
      const quick = e.target.closest("[data-quick-target]");
      if (quick) navigateQuick(quick.dataset.quickTarget);
    });

    const logo = document.getElementById("erpLogoHome");
    if (logo) logo.addEventListener("click", setHomeFromAnywhere);

    const newRecord = document.getElementById("newRecordBtn");
    if (newRecord) newRecord.addEventListener("click", () => softToast("New record action opened."));

    improvePaginationMarkup();
    improveGlobalSearch();
    observeManagementRenders();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRefinements);
  } else {
    initRefinements();
  }
})();


/* ===== Correction pass JS: notification vertical list, safer compact header ===== */
(function () {
  function rebuildCleanNotifications() {
    const panel = document.getElementById("notificationPanel");
    if (!panel) return;
    panel.innerHTML = `
      <div class="panel-header">
        <h3>Notifications</h3>
        <button type="button" id="markReadBtn">Mark all read</button>
      </div>
      <div class="notification-list">
        <div class="notification-item">
          <i class="bi bi-person-plus"></i>
          <span><b>Admission verification queue updated</b><small>24 new applications need review</small><time>2 min ago</time></span>
        </div>
        <div class="notification-item">
          <i class="bi bi-calendar-check"></i>
          <span><b>Exam schedule ready for review</b><small>Semester exam draft generated</small><time>18 min ago</time></span>
        </div>
        <div class="notification-item">
          <i class="bi bi-wallet2"></i>
          <span><b>Fee reminders sent to students</b><small>1,240 reminders delivered</small><time>1 hr ago</time></span>
        </div>
        <div class="notification-item">
          <i class="bi bi-cash-coin"></i>
          <span><b>Payroll processed for this month</b><small>98% salary slips generated</small><time>Today</time></span>
        </div>
      </div>`;
    const mark = document.getElementById("markReadBtn");
    if (mark) {
      mark.addEventListener("click", function () {
        const toast = document.getElementById("toastMsg");
        if (toast) {
          toast.textContent = "All notifications marked as read.";
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 1800);
        }
      });
    }
  }

  function forceWidgetIconVisibility() {
    document.querySelectorAll(".widget-card i").forEach(icon => {
      icon.style.backgroundImage = "none";
    });
  }

  function initCorrectionPass() {
    rebuildCleanNotifications();
    forceWidgetIconVisibility();

    const observerTarget = document.body;
    if (observerTarget) {
      const observer = new MutationObserver(() => {
        forceWidgetIconVisibility();
      });
      observer.observe(observerTarget, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCorrectionPass);
  } else {
    initCorrectionPass();
  }
})();
