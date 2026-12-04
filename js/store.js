/* =====================================================================
   NEXORA HRMS ENTERPRISE — DYNAMIC DATA STORE & PERSISTENCE LAYER
   ===================================================================== */
window.NexoraStore = (function () {
  const DB_KEY = 'nexora_hrms_enterprise_db_v2';

  async function buildInitialDB() {
    const Sec = window.NexoraSecurity;
    const mkPass = async (pw) => await Sec.hashPassword(pw);

    const pAdmin = await mkPass('Admin@123');
    const pHr = await mkPass('HrAdmin@123');
    const pMgr = await mkPass('Manager@123');
    const pEmp = await mkPass('Emp@123');

    const vAuth = await Sec.encryptSecret('xxxx-auth-app-pass-9812');
    const vPay = await Sec.encryptSecret('xxxx-payroll-app-pass-4421');
    const vHr = await Sec.encryptSecret('xxxx-hrops-app-pass-7730');

    const genesisAudit = await Sec.createAuditEntry(
      null,
      'System',
      'SYSTEM_INITIALIZED',
      'Nexora HRMS Enterprise v2.0 provisioned',
      'INFO'
    );

    return {
      branding: {
        companyName: 'Nexora HRMS',
        companySubtitle: 'People Ops',
        legalEntity: 'Nexora Labs Pvt. Ltd.',
        cinNumber: 'U72900KA2019PTC123456',
        logoType: 'text', // 'text' | 'image'
        logoText: 'N',
        logoUrl: '',
        accentColor: '#4f46e5',
        accentSecondary: '#7c6cf6',
        defaultTheme: 'light',
        workWeek: 'Mon – Fri · 5 days',
        headOffice: 'Bengaluru, KA',
        payrollCycleDay: 28
      },
      securityPolicy: {
        enforce2FA: true,
        sessionTimeoutMins: 15,
        maxLoginAttempts: 5,
        supabaseUrl: window.NEXORA_CONFIG?.SUPABASE_URL || '',
        supabaseAnonKey: window.NEXORA_CONFIG?.SUPABASE_ANON_KEY || ''
      },
      roles: {
        super_admin: {
          name: 'Super Admin',
          perms: {
            viewDirectory: true, editEmployees: true, viewPayroll: true, runPayroll: true,
            approveLeave: true, manageRecruitment: true, manageShifts: true, assignTasks: true,
            accessAnalytics: true, manageMailAutomation: true, manageBiometrics: true, accessAdminPanel: true
          }
        },
        hr_admin: {
          name: 'HR Admin',
          perms: {
            viewDirectory: true, editEmployees: true, viewPayroll: true, runPayroll: true,
            approveLeave: true, manageRecruitment: true, manageShifts: true, assignTasks: true,
            accessAnalytics: true, manageMailAutomation: true, manageBiometrics: false, accessAdminPanel: true
          }
        },
        shift_manager: {
          name: 'Shift Manager',
          perms: {
            viewDirectory: true, editEmployees: false, viewPayroll: false, runPayroll: false,
            approveLeave: true, manageRecruitment: false, manageShifts: true, assignTasks: true,
            accessAnalytics: false, manageMailAutomation: false, manageBiometrics: false, accessAdminPanel: false
          }
        },
        employee: {
          name: 'Employee',
          perms: {
            viewDirectory: true, editEmployees: false, viewPayroll: false, runPayroll: false,
            approveLeave: false, manageRecruitment: false, manageShifts: false, assignTasks: false,
            accessAnalytics: false, manageMailAutomation: false, manageBiometrics: false, accessAdminPanel: false
          }
        }
      },
      employees: [
        { id: 'NX-1000', name: 'Vikram Shah', email: 'admin@nexora.io', passwordHash: pAdmin.hash, passwordSalt: pAdmin.salt, roleKey: 'super_admin', role: 'Chief Executive Officer', dept: 'Executive', loc: 'Bengaluru', status: 'Active', mgr: 'Board', joined: 'Jan 2019', ctc: 4800000, shift: 'General', biometricId: '1000', locked: false, failedAttempts: 0 },
        { id: 'NX-1001', name: 'Ananya Rao', email: 'ananya@nexora.io', passwordHash: pHr.hash, passwordSalt: pHr.salt, roleKey: 'hr_admin', role: 'Head of People', dept: 'People', loc: 'Bengaluru', status: 'Active', mgr: 'Vikram Shah', joined: 'Mar 2019', ctc: 2800000, shift: 'General', biometricId: '1001', locked: false, failedAttempts: 0 },
        { id: 'NX-1002', name: 'Rohit Menon', email: 'rohit@nexora.io', passwordHash: pMgr.hash, passwordSalt: pMgr.salt, roleKey: 'shift_manager', role: 'VP Engineering & Shift Lead', dept: 'Engineering', loc: 'Bengaluru', status: 'Active', mgr: 'Vikram Shah', joined: 'Jun 2019', ctc: 3200000, shift: 'General', biometricId: '1002', locked: false, failedAttempts: 0 },
        { id: 'NX-1042', name: 'Aarav Sharma', email: 'aarav@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Senior Frontend Engineer', dept: 'Engineering', loc: 'Bengaluru', status: 'Active', mgr: 'Rohit Menon', joined: 'Mar 2022', ctc: 1650000, shift: 'General', biometricId: '1042', locked: false, failedAttempts: 0 },
        { id: 'NX-1055', name: 'Diya Kapoor', email: 'diya@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Product Designer', dept: 'Design', loc: 'Pune', status: 'Active', mgr: 'Rohit Menon', joined: 'Jul 2021', ctc: 1400000, shift: 'Flexible', biometricId: '1055', locked: false, failedAttempts: 0 },
        { id: 'NX-1067', name: 'Rohan Verma', email: 'rohan@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Backend Engineer', dept: 'Engineering', loc: 'Bengaluru', status: 'On leave', mgr: 'Rohit Menon', joined: 'Jan 2023', ctc: 1500000, shift: 'General', biometricId: '1067', locked: false, failedAttempts: 0 },
        { id: 'NX-1010', name: 'Meera Iyer', email: 'meera@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'HR Business Partner', dept: 'People', loc: 'Mumbai', status: 'Active', mgr: 'Ananya Rao', joined: 'Sep 2019', ctc: 1250000, shift: 'General', biometricId: '1010', locked: false, failedAttempts: 0 },
        { id: 'NX-1021', name: 'Kabir Singh', email: 'kabir@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Sales Manager', dept: 'Sales', loc: 'Delhi', status: 'Active', mgr: 'Vikram Shah', joined: 'Feb 2020', ctc: 1800000, shift: 'Morning', biometricId: '1021', locked: false, failedAttempts: 0 },
        { id: 'NX-1078', name: 'Ananya Nair', email: 'ananya.n@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Data Analyst', dept: 'Analytics', loc: 'Remote', status: 'Active', mgr: 'Vikram Shah', joined: 'Nov 2023', ctc: 1150000, shift: 'Flexible', biometricId: '1078', locked: false, failedAttempts: 0 },
        { id: 'NX-1091', name: 'Ishaan Gupta', email: 'ishaan@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'QA Engineer', dept: 'Engineering', loc: 'Hyderabad', status: 'Probation', mgr: 'Rohit Menon', joined: 'Aug 2026', ctc: 950000, shift: 'General', biometricId: '1091', locked: false, failedAttempts: 0 },
        { id: 'NX-1033', name: 'Sara Khan', email: 'sara@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Content Strategist', dept: 'Marketing', loc: 'Remote', status: 'Active', mgr: 'Ananya Rao', joined: 'May 2021', ctc: 1050000, shift: 'Flexible', biometricId: '1033', locked: false, failedAttempts: 0 },
        { id: 'NX-1015', name: 'Vivaan Patel', email: 'vivaan@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Finance Executive', dept: 'Finance', loc: 'Ahmedabad', status: 'Active', mgr: 'Ananya Rao', joined: 'Dec 2018', ctc: 1300000, shift: 'General', biometricId: '1015', locked: false, failedAttempts: 0 },
        { id: 'NX-1044', name: 'Tara Menon', email: 'tara@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Customer Success Lead', dept: 'Support', loc: 'Bengaluru', status: 'Active', mgr: 'Ananya Rao', joined: 'Jun 2020', ctc: 1200000, shift: 'Support Rot.', biometricId: '1044', locked: false, failedAttempts: 0 },
        { id: 'NX-1059', name: 'Arjun Reddy', email: 'arjun@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'DevOps Engineer', dept: 'Engineering', loc: 'Hyderabad', status: 'Active', mgr: 'Rohit Menon', joined: 'Oct 2022', ctc: 1750000, shift: 'Night', biometricId: '1059', locked: false, failedAttempts: 0 },
        { id: 'NX-1086', name: 'Nisha Bhatt', email: 'nisha@nexora.io', passwordHash: pEmp.hash, passwordSalt: pEmp.salt, roleKey: 'employee', role: 'Talent Acquisition', dept: 'People', loc: 'Mumbai', status: 'Active', mgr: 'Ananya Rao', joined: 'Apr 2024', ctc: 1000000, shift: 'General', biometricId: '1086', locked: false, failedAttempts: 0 }
      ],
      shifts: [
        { id: 'SH-1', name: 'General', time: '09:00 – 18:00', grace: 15, tone: 'b-green' },
        { id: 'SH-2', name: 'Morning', time: '06:00 – 15:00', grace: 10, tone: 'b-cyan' },
        { id: 'SH-3', name: 'Night', time: '22:00 – 07:00', grace: 15, tone: 'b-indigo' },
        { id: 'SH-4', name: 'Support Rot.', time: '14:00 – 23:00', grace: 15, tone: 'b-amber' },
        { id: 'SH-5', name: 'Flexible', time: '10:00 – 19:00', grace: 60, tone: 'b-purple' }
      ],
      shiftSwaps: [
        { id: 'SW-1', empId: 'NX-1059', empName: 'Arjun Reddy', fromShift: 'Night', toShift: 'General', date: '2026-12-08', reason: 'Family event', status: 'Pending' },
        { id: 'SW-2', empId: 'NX-1044', empName: 'Tara Menon', fromShift: 'Support Rot.', toShift: 'Morning', date: '2026-12-10', reason: 'Client overlap', status: 'Approved' }
      ],
      attendanceLogs: [
        { id: 'ATT-1', empId: 'NX-1042', empName: 'Aarav Sharma', date: new Date().toISOString().slice(0, 10), checkIn: '09:04', checkOut: '—', status: 'Present', source: 'Biometric (Fingerprint)' },
        { id: 'ATT-2', empId: 'NX-1055', empName: 'Diya Kapoor', date: new Date().toISOString().slice(0, 10), checkIn: '09:12', checkOut: '—', status: 'Present', source: 'Web' },
        { id: 'ATT-3', empId: 'NX-1078', empName: 'Ananya Nair', date: new Date().toISOString().slice(0, 10), checkIn: '08:58', checkOut: '—', status: 'WFH', source: 'Web' },
        { id: 'ATT-4', empId: 'NX-1091', empName: 'Ishaan Gupta', date: new Date().toISOString().slice(0, 10), checkIn: '09:31', checkOut: '—', status: 'Present', source: 'Biometric (FaceID)' },
        { id: 'ATT-5', empId: 'NX-1059', empName: 'Arjun Reddy', date: new Date().toISOString().slice(0, 10), checkIn: '10:22', checkOut: '—', status: 'Late', source: 'Web' }
      ],
      leaveRequests: [
        { id: 'LV-1', empId: 'NX-1067', empName: 'Rohan Verma', type: 'Casual leave', days: '2 days', dates: '14 – 15 Dec', reason: 'Personal travel', status: 'Pending' },
        { id: 'LV-2', empId: 'NX-1033', empName: 'Sara Khan', type: 'Work from home', days: '1 day', dates: '18 Dec', reason: 'Home delivery', status: 'Pending' },
        { id: 'LV-3', empId: 'NX-1059', empName: 'Arjun Reddy', type: 'Sick leave', days: '1 day', dates: '09 Dec', reason: 'Fever', status: 'Approved' },
        { id: 'LV-4', empId: 'NX-1055', empName: 'Diya Kapoor', type: 'Earned leave', days: '5 days', dates: '24 – 28 Dec', reason: 'Year-end vacation', status: 'Approved' }
      ],
      tasks: [
        { id: 'TSK-101', title: 'Finalize Q4 Payroll Reconciliation', assignedTo: 'NX-1015', assignedToName: 'Vivaan Patel', assignedBy: 'Ananya Rao', priority: 'High', status: 'In Progress', dueDate: '2026-12-16', notes: 'Verify PF and TDS deductions for new joiners.' },
        { id: 'TSK-102', title: 'Deploy Biometric Push Middleware at BLR HQ', assignedTo: 'NX-1059', assignedToName: 'Arjun Reddy', assignedBy: 'Rohit Menon', priority: 'Critical', status: 'To Do', dueDate: '2026-12-10', notes: 'Connect ZKTeco BIO-BLR-01 to /api/biometric-webhook.' },
        { id: 'TSK-103', title: 'Update 2027 Leave Policy Handbook', assignedTo: 'NX-1010', assignedToName: 'Meera Iyer', assignedBy: 'Ananya Rao', priority: 'Medium', status: 'Review', dueDate: '2026-12-12', notes: 'Add hybrid work guidelines.' },
        { id: 'TSK-104', title: 'UI Polish for Self-Service Portal', assignedTo: 'NX-1042', assignedToName: 'Aarav Sharma', assignedBy: 'Rohit Menon', priority: 'Medium', status: 'Done', dueDate: '2026-12-05', notes: 'Completed dark theme contrast fixes.' }
      ],
      candidates: [
        { id: 'CND-1', name: 'Rhea Malhotra', email: 'rhea.m@example.com', role: 'SDE II', source: 'Referral', stage: 'Offer', days: '1d', ctc: '₹28,00,000' },
        { id: 'CND-2', name: 'Sameer Joshi', email: 'sameer.j@example.com', role: 'SDE II', source: 'LinkedIn', stage: 'Applied', days: '3d', ctc: '—' },
        { id: 'CND-3', name: 'Priyanka Das', email: 'priyanka.d@example.com', role: 'Product Designer', source: 'Naukri', stage: 'Applied', days: '5d', ctc: '—' },
        { id: 'CND-4', name: 'Ankit Bhatia', email: 'ankit.b@example.com', role: 'SDE II', source: 'Careers page', stage: 'Screening', days: '1d', ctc: '—' },
        { id: 'CND-5', name: 'Farah Sheikh', email: 'farah.s@example.com', role: 'Data Analyst', source: 'Referral', stage: 'Screening', days: '2d', ctc: '—' },
        { id: 'CND-6', name: 'Nikhil Rao', email: 'nikhil.r@example.com', role: 'SDE II', source: 'LinkedIn', stage: 'Interview', days: '4d', ctc: '₹26,50,000' },
        { id: 'CND-7', name: 'Ira Kulkarni', email: 'ira.k@example.com', role: 'Product Designer', source: 'Dribbble', stage: 'Interview', days: '6d', ctc: '₹22,00,000' },
        { id: 'CND-8', name: 'Dev Malhotra', email: 'dev.m@example.com', role: 'Account Exec', source: 'Referral', stage: 'Interview', days: '2d', ctc: '₹18,40,000' },
        { id: 'CND-9', name: 'Ishaan Gupta', email: 'ishaan@nexora.io', role: 'QA Engineer', source: 'Direct', stage: 'Hired', days: '—', ctc: '₹9,50,000' }
      ],
      onboarding: [
        { id: 'ONB-1', name: 'Ishaan Gupta', role: 'QA Engineer', date: 'Joins 18 Dec', tasks: [
          { t: 'Offer letter signed', ok: true }, { t: 'Documents uploaded', ok: true },
          { t: 'Laptop allocated (IT)', ok: true }, { t: 'Biometric ID enrolled', ok: false }
        ]},
        { id: 'ONB-2', name: 'Rhea Malhotra', role: 'SDE II', date: 'Joins 22 Dec', tasks: [
          { t: 'Offer letter signed', ok: true }, { t: 'Documents uploaded', ok: false },
          { t: 'Laptop allocated (IT)', ok: false }, { t: 'Biometric ID enrolled', ok: false }
        ]}
      ],
      payrollStatus: 'Draft',
      okrs: [
        { id: 'OKR-1', title: 'Ship v3 design system to production', owner: 'Aarav Sharma', pct: 82, kr: '8 of 10 KRs' },
        { id: 'OKR-2', title: 'Reduce API p95 latency to under 200ms', owner: 'Arjun Reddy', pct: 64, kr: '5 of 8 KRs' },
        { id: 'OKR-3', title: 'Grow enterprise ARR by 30%', owner: 'Kabir Singh', pct: 47, kr: '3 of 7 KRs' },
        { id: 'OKR-4', title: 'Cut onboarding time to 14 days', owner: 'Nisha Bhatt', pct: 93, kr: '6 of 6 KRs' }
      ],
      courses: [
        { id: 'CRS-1', title: 'Information Security Level 2', cat: 'Compliance', pct: 78, due: '31 Dec 2026' },
        { id: 'CRS-2', title: 'Advanced React Patterns', cat: 'Engineering', pct: 45, due: 'Open' },
        { id: 'CRS-3', title: 'Manager Essentials', cat: 'Leadership', pct: 100, due: 'Completed' },
        { id: 'CRS-4', title: 'POSH Awareness', cat: 'Compliance', pct: 100, due: 'Completed' }
      ],
      recognitions: [
        { id: 'REC-1', to: 'Aarav Sharma', badge: 'Engineering Excellence', msg: 'For shipping the design system ahead of schedule.', by: 'Rohit Menon', kudos: 14 },
        { id: 'REC-2', to: 'Tara Menon', badge: 'Customer Hero', msg: 'Resolved 42 tickets with a 4.9 CSAT this month.', by: 'Ananya Rao', kudos: 11 },
        { id: 'REC-3', to: 'Vivaan Patel', badge: 'Accuracy Star', msg: 'Zero errors across 3 payroll cycles.', by: 'Ananya Rao', kudos: 9 }
      ],
      tickets: [
        { id: 'HD-2241', empName: 'Tara Menon', subject: 'Salary slip mismatch — Nov', cat: 'Payroll', priority: 'High', status: 'Open', age: '2h' },
        { id: 'HD-2240', empName: 'Aarav Sharma', subject: 'Request for experience letter', cat: 'Documents', priority: 'Low', status: 'In progress', age: '5h' },
        { id: 'HD-2239', empName: 'Sara Khan', subject: 'Leave balance not updated', cat: 'Leave', priority: 'Medium', status: 'In progress', age: '1d' },
        { id: 'HD-2237', empName: 'Diya Kapoor', subject: 'Laptop replacement request', cat: 'IT Asset', priority: 'Low', status: 'Resolved', age: '3d' }
      ],
      exits: [
        { id: 'EX-1', name: 'Karan Rao', role: 'SDE II', dept: 'Engineering', lwd: '24 Dec 2026', pct: 80, stage: 'Clearance' },
        { id: 'EX-2', name: 'Priya Desai', role: 'Sales Exec', dept: 'Sales', lwd: '31 Dec 2026', pct: 45, stage: 'Notice period' }
      ],
      clearanceChecklist: [
        { id: 'CL-1', label: 'IT — Laptop returned', ok: true },
        { id: 'CL-2', label: 'IT — Access & Biometric ID revoked', ok: true },
        { id: 'CL-3', label: 'Finance — Advances settled', ok: false },
        { id: 'CL-4', label: 'Admin — ID card returned', ok: true },
        { id: 'CL-5', label: 'Manager — Handover completed', ok: false },
        { id: 'CL-6', label: 'HR — Exit interview completed', ok: false }
      ],
      chatChannels: [
        { id: 'CH-general', name: '#general', type: 'channel', desc: 'Company-wide announcements & chat' },
        { id: 'CH-engineering', name: '#engineering', type: 'channel', desc: 'Product, deployments & tech ops' },
        { id: 'CH-hr', name: '#hr-announcements', type: 'channel', desc: 'Official HR updates' },
        { id: 'CH-shifts', name: '#shift-handover', type: 'channel', desc: 'Shift transitions & urgent tasks' }
      ],
      chatMessages: [
        { id: 'M-1', channelId: 'CH-general', sender: 'Ananya Rao', time: '09:15', body: 'Welcome everyone! December payroll inputs lock on the 18th.' },
        { id: 'M-2', channelId: 'CH-general', sender: 'Vikram Shah', time: '09:22', body: 'Biometric terminals are ready for HQ rollout. Check Admin Panel for device IDs.' },
        { id: 'M-3', channelId: 'CH-shifts', sender: 'Rohit Menon', time: '09:40', body: 'Night shift handover completed smoothly. Arjun is monitoring the BLR webhook.' }
      ],
      mailAccounts: [
        { id: 'MA-1', label: 'Auth & 2FA Mailer', purpose: 'Authenticator', email: 'auth@nexora.io', smtpHost: 'smtp.gmail.com', smtpPort: 465, cipher: vAuth.cipher, iv: vAuth.iv, active: true },
        { id: 'MA-2', label: 'Payroll & Payslips', purpose: 'Payroll', email: 'payroll@nexora.io', smtpHost: 'smtp.gmail.com', smtpPort: 465, cipher: vPay.cipher, iv: vPay.iv, active: true },
        { id: 'MA-3', label: 'HR & Operations', purpose: 'HR & Onboarding', email: 'hr@nexora.io', smtpHost: 'smtp.gmail.com', smtpPort: 465, cipher: vHr.cipher, iv: vHr.iv, active: true }
      ],
      mailRules: [
        { id: 'MR-1', name: '2FA Security OTP Dispatch', trigger: '2FA_OTP', purpose: 'Authenticator', schedule: 'Immediate (On Login)', subject: 'Your {{company}} Login Verification Code', body: 'Your one-time security code is {{otp}}. Valid for 5 minutes.', enabled: true },
        { id: 'MR-2', name: 'Monthly Payslip Auto-Mailer', trigger: 'PAYSLIP_DISPATCH', purpose: 'Payroll', schedule: 'Monthly · 28th at 09:00', subject: 'Payslip for {{month}} — {{company}}', body: 'Hi {{name}}, your payslip has been generated and is ready in your portal.', enabled: true },
        { id: 'MR-3', name: 'Shift & Task Assignment Alert', trigger: 'TASK_ASSIGNED', purpose: 'HR & Onboarding', schedule: 'Immediate (On Assignment)', subject: 'New Task/Shift Assigned: {{title}}', body: 'Hi {{name}}, you have been assigned: {{title}}. Due: {{due}}.', enabled: true },
        { id: 'MR-4', name: 'Recruitment Stage Update', trigger: 'STAGE_CHANGE', purpose: 'HR & Onboarding', schedule: 'Immediate (On Drag & Drop)', subject: 'Application Update: {{stage}} Stage', body: 'Hi {{name}}, your application has moved to the {{stage}} stage.', enabled: true },
        { id: 'MR-5', name: 'Future Scheduled: New Year Policy Broadcast', trigger: 'SCHEDULED_FUTURE', purpose: 'HR & Onboarding', schedule: '2027-01-01 09:00 (Future Scheduled)', subject: 'Welcome to 2027 — Updated Leave Calendar', body: 'Wishing all team members a great year ahead! Please review the 2027 holiday calendar.', enabled: true }
      ],
      mailMessages: [
        { id: 'EM-1', folder: 'inbox', from: 'rohit@nexora.io', to: 'admin@nexora.io', subject: 'Biometric Device BIO-BLR-01 Online', body: 'HQ Main Entrance ZKTeco unit is synced and pushing punches.', purpose: 'General', date: 'Today, 09:30' },
        { id: 'EM-2', folder: 'sent', from: 'payroll@nexora.io', to: 'all-staff@nexora.io', subject: 'November 2026 Payslips Published', body: 'All November payslips are now available for download.', purpose: 'Payroll', date: '01 Dec, 10:00' },
        { id: 'EM-3', folder: 'scheduled', from: 'hr@nexora.io', to: 'all-staff@nexora.io', subject: 'Welcome to 2027 — Updated Leave Calendar', body: 'Scheduled automated broadcast for 2027-01-01 09:00.', purpose: 'HR & Onboarding', date: 'Scheduled: 2027-01-01 09:00' }
      ],
      biometricDevices: [
        { id: 'DEV-1', deviceCode: 'BIO-BLR-01', deviceName: 'HQ Main Entrance', vendor: 'ZKTeco', location: 'Bengaluru', ipAddress: '192.168.10.21', apiKeyHash: 'sha256_demo_01', apiKeyPreview: 'BIOKEY_91A4••••', status: 'Online', lastSyncAt: new Date().toISOString() },
        { id: 'DEV-2', deviceCode: 'BIO-MUM-02', deviceName: 'Mumbai Ops Gate', vendor: 'eSSL', location: 'Mumbai', ipAddress: '192.168.20.14', apiKeyHash: 'sha256_demo_02', apiKeyPreview: 'BIOKEY_44C8••••', status: 'Online', lastSyncAt: new Date().toISOString() }
      ],
      biometricPunches: [
        { id: 'PUNCH-01', deviceCode: 'BIO-BLR-01', deviceName: 'HQ Main Entrance', biometricUserId: '1042', employeeId: 'NX-1042', employeeName: 'Aarav Sharma', punchTime: new Date().toISOString(), timeDisplay: '09:04', punchType: 'IN', verificationMode: 'Fingerprint', mapped: true }
      ],
      auditLogs: [genesisAudit]
    };
  }

  async function load() {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch (e) {
        console.warn('Corrupt local store, rebuilding...');
      }
    }
    const fresh = await buildInitialDB();
    save(fresh);
    return fresh;
  }

  function save(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  async function reset() {
    localStorage.removeItem(DB_KEY);
    const fresh = await buildInitialDB();
    save(fresh);
    return fresh;
  }

  return { load, save, reset };
})();
