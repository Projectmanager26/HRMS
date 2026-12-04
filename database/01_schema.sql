-- ============================================================================
-- NEXORA HRMS ENTERPRISE — POSTGRESQL / SUPABASE DATABASE SCHEMA
-- Government-Grade Security, Dynamic Branding, RBAC, Chat, Mail & Biometrics
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. COMPANY BRANDING & SYSTEM SETTINGS (Editable only by Admin)
CREATE TABLE IF NOT EXISTS company_settings (
    id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    company_name TEXT NOT NULL DEFAULT 'Nexora HRMS',
    company_subtitle TEXT NOT NULL DEFAULT 'People Ops',
    legal_entity TEXT DEFAULT 'Nexora Labs Pvt. Ltd.',
    cin_number TEXT DEFAULT 'U72900KA2019PTC123456',
    logo_type TEXT NOT NULL DEFAULT 'text' CHECK (logo_type IN ('text', 'image')),
    logo_text TEXT DEFAULT 'N',
    logo_url TEXT DEFAULT '',
    accent_color TEXT NOT NULL DEFAULT '#4f46e5',
    accent_secondary TEXT NOT NULL DEFAULT '#7c6cf6',
    default_theme TEXT NOT NULL DEFAULT 'light' CHECK (default_theme IN ('light', 'dark')),
    session_timeout_mins INTEGER NOT NULL DEFAULT 15,
    enforce_2fa BOOLEAN NOT NULL DEFAULT TRUE,
    max_login_attempts INTEGER NOT NULL DEFAULT 5,
    payroll_cycle_day INTEGER NOT NULL DEFAULT 28,
    work_week TEXT DEFAULT 'Mon - Fri · 5 days',
    head_office TEXT DEFAULT 'Bengaluru, KA',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID
);

-- 2. ROLES & PERMISSIONS MATRIX (Admin-only assignment)
CREATE TABLE IF NOT EXISTS roles_permissions (
    role_key TEXT PRIMARY KEY,
    role_name TEXT NOT NULL,
    description TEXT,
    can_view_directory BOOLEAN NOT NULL DEFAULT TRUE,
    can_edit_employees BOOLEAN NOT NULL DEFAULT FALSE,
    can_view_payroll BOOLEAN NOT NULL DEFAULT FALSE,
    can_run_payroll BOOLEAN NOT NULL DEFAULT FALSE,
    can_approve_leave BOOLEAN NOT NULL DEFAULT FALSE,
    can_manage_recruitment BOOLEAN NOT NULL DEFAULT FALSE,
    can_manage_shifts BOOLEAN NOT NULL DEFAULT FALSE,
    can_assign_tasks BOOLEAN NOT NULL DEFAULT FALSE,
    can_access_analytics BOOLEAN NOT NULL DEFAULT FALSE,
    can_manage_mail_automation BOOLEAN NOT NULL DEFAULT FALSE,
    can_manage_biometrics BOOLEAN NOT NULL DEFAULT FALSE,
    can_access_admin_panel BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. EMPLOYEES (No self-signup; Admin creates & edits everything)
CREATE TABLE IF NOT EXISTS employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    emp_code TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    role_key TEXT NOT NULL REFERENCES roles_permissions(role_key) DEFAULT 'employee',
    job_title TEXT NOT NULL,
    department TEXT NOT NULL,
    location TEXT NOT NULL DEFAULT 'Bengaluru',
    manager_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'On leave', 'Probation', 'Notice', 'Inactive')),
    joined_date DATE NOT NULL DEFAULT CURRENT_DATE,
    ctc_annual NUMERIC(14,2) NOT NULL DEFAULT 800000,
    basic_monthly NUMERIC(12,2) NOT NULL DEFAULT 35000,
    hra_monthly NUMERIC(12,2) NOT NULL DEFAULT 15000,
    allowance_monthly NUMERIC(12,2) NOT NULL DEFAULT 12000,
    biometric_user_id TEXT UNIQUE, -- Maps directly to ZKTeco/eSSL/Mantra terminal User ID
    shift_id UUID,
    two_fa_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    failed_login_attempts INTEGER NOT NULL DEFAULT 0,
    locked_until TIMESTAMPTZ,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_employees_biometric ON employees(biometric_user_id);
CREATE INDEX IF NOT EXISTS idx_employees_dept ON employees(department);
CREATE INDEX IF NOT EXISTS idx_employees_role ON employees(role_key);

-- 4. SHIFTS & ROSTER
CREATE TABLE IF NOT EXISTS shifts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    grace_minutes INTEGER NOT NULL DEFAULT 15,
    color_tone TEXT DEFAULT 'b-green',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS shift_swaps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requester_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    target_shift_id UUID NOT NULL REFERENCES shifts(id),
    swap_date DATE NOT NULL,
    reason TEXT,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
    reviewed_by UUID REFERENCES employees(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. BIOMETRIC DEVICES & RAW PUNCH LOGS (Hardware-Ready Integration)
CREATE TABLE IF NOT EXISTS biometric_devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_code TEXT UNIQUE NOT NULL,
    device_name TEXT NOT NULL,
    vendor TEXT NOT NULL CHECK (vendor IN ('ZKTeco', 'eSSL', 'Mantra', 'Hikvision', 'Realtime', 'Generic REST')),
    location TEXT NOT NULL,
    ip_address TEXT,
    api_key_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Online' CHECK (status IN ('Online', 'Offline', 'Maintenance')),
    last_sync_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS biometric_punches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID REFERENCES biometric_devices(id) ON DELETE SET NULL,
    biometric_user_id TEXT NOT NULL,
    employee_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    punch_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    punch_type TEXT NOT NULL DEFAULT 'IN' CHECK (punch_type IN ('IN', 'OUT', 'BREAK_IN', 'BREAK_OUT')),
    verification_mode TEXT DEFAULT 'Fingerprint' CHECK (verification_mode IN ('Fingerprint', 'FaceID', 'RFID', 'PIN', 'Web')),
    raw_payload JSONB,
    processed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_biometric_punches_time ON biometric_punches(punch_time DESC);

-- 6. DAILY ATTENDANCE & LEAVE MANAGEMENT
CREATE TABLE IF NOT EXISTS attendance_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    work_date DATE NOT NULL DEFAULT CURRENT_DATE,
    check_in TIMESTAMPTZ,
    check_out TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'Present' CHECK (status IN ('Present', 'WFH', 'Late', 'On leave', 'Absent', 'Holiday')),
    source TEXT NOT NULL DEFAULT 'Web' CHECK (source IN ('Web', 'Biometric', 'Admin')),
    notes TEXT,
    UNIQUE(employee_id, work_date)
);

CREATE TABLE IF NOT EXISTS leave_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    leave_type TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    days_count NUMERIC(4,1) NOT NULL DEFAULT 1,
    reason TEXT,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
    reviewed_by UUID REFERENCES employees(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. TASK ASSIGNMENT ENGINE
CREATE TABLE IF NOT EXISTS tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    assigned_to UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES employees(id) ON DELETE SET NULL,
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High', 'Critical')),
    status TEXT NOT NULL DEFAULT 'To Do' CHECK (status IN ('To Do', 'In Progress', 'Review', 'Done')),
    due_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. RECRUITMENT PIPELINE (Drag & Drop Kanban) & ONBOARDING
CREATE TABLE IF NOT EXISTS candidates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT,
    role_applied TEXT NOT NULL,
    source TEXT DEFAULT 'Direct',
    stage TEXT NOT NULL DEFAULT 'Applied' CHECK (stage IN ('Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected')),
    ctc_offered NUMERIC(14,2),
    notes TEXT,
    stage_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS onboarding_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    task_title TEXT NOT NULL,
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_at TIMESTAMPTZ
);

-- 9. PAYROLL & PAYSLIPS
CREATE TABLE IF NOT EXISTS payroll_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cycle_label TEXT NOT NULL UNIQUE,
    total_employees INTEGER NOT NULL DEFAULT 0,
    total_gross NUMERIC(16,2) NOT NULL DEFAULT 0,
    total_deductions NUMERIC(16,2) NOT NULL DEFAULT 0,
    total_net NUMERIC(16,2) NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Locked', 'Disbursed')),
    run_by UUID REFERENCES employees(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payslips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payroll_run_id UUID NOT NULL REFERENCES payroll_runs(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    gross_pay NUMERIC(12,2) NOT NULL,
    pf_deduction NUMERIC(12,2) NOT NULL DEFAULT 1800,
    pt_deduction NUMERIC(12,2) NOT NULL DEFAULT 200,
    tds_deduction NUMERIC(12,2) NOT NULL DEFAULT 0,
    net_pay NUMERIC(12,2) NOT NULL,
    dispatched_via_mail BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. INBUILT TEAM CHAT
CREATE TABLE IF NOT EXISTS chat_channels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    channel_type TEXT NOT NULL DEFAULT 'channel' CHECK (channel_type IN ('channel', 'dm')),
    description TEXT,
    created_by UUID REFERENCES employees(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    channel_id UUID NOT NULL REFERENCES chat_channels(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_channel ON chat_messages(channel_id, created_at);

-- 11. MULTI-EMAIL VAULT (AES-256-GCM Encrypted App Passwords) & AUTOMATED MAILING
CREATE TABLE IF NOT EXISTS mail_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    label TEXT NOT NULL,
    purpose TEXT NOT NULL CHECK (purpose IN ('Authenticator', 'Payroll', 'HR & Onboarding', 'Shifts & Tasks', 'General')),
    email_address TEXT NOT NULL,
    smtp_host TEXT NOT NULL DEFAULT 'smtp.gmail.com',
    smtp_port INTEGER NOT NULL DEFAULT 465,
    encrypted_app_password TEXT NOT NULL,
    encryption_iv TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_by UUID REFERENCES employees(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mail_automation_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rule_name TEXT NOT NULL,
    trigger_event TEXT NOT NULL, -- e.g., '2FA_OTP', 'PAYSLIP_DISPATCH', 'SHIFT_ASSIGNED', 'TASK_ASSIGNED', 'STAGE_CHANGE', 'SCHEDULED_FUTURE'
    mail_account_id UUID REFERENCES mail_accounts(id) ON DELETE SET NULL,
    subject_template TEXT NOT NULL,
    body_template TEXT NOT NULL,
    schedule_criteria TEXT, -- e.g., 'Monthly 28th 09:00', '2027-01-01 09:00', 'Immediate'
    is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    last_triggered_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mail_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    folder TEXT NOT NULL DEFAULT 'sent' CHECK (folder IN ('inbox', 'sent', 'scheduled', 'failed')),
    from_email TEXT NOT NULL,
    to_email TEXT NOT NULL,
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    purpose TEXT DEFAULT 'General',
    scheduled_for TIMESTAMPTZ,
    sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. PERFORMANCE, LEARNING, HELPDESK & OFFBOARDING
CREATE TABLE IF NOT EXISTS okrs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    owner_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    progress_pct INTEGER NOT NULL DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
    key_results_label TEXT,
    quarter TEXT DEFAULT 'Q4 FY27',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    progress_pct INTEGER NOT NULL DEFAULT 0,
    due_label TEXT DEFAULT 'Open'
);

CREATE TABLE IF NOT EXISTS helpdesk_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_code TEXT UNIQUE NOT NULL,
    employee_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    subject TEXT NOT NULL,
    category TEXT NOT NULL,
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High')),
    status TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'In progress', 'Resolved')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS offboarding_cases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    last_working_day DATE NOT NULL,
    stage TEXT NOT NULL DEFAULT 'Notice period',
    clearance_pct INTEGER NOT NULL DEFAULT 0,
    fnf_net_payable NUMERIC(12,2) DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. IMMUTABLE HASH-CHAINED AUDIT LOG (Government-Level Integrity)
CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGSERIAL PRIMARY KEY,
    actor_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    actor_name TEXT NOT NULL,
    action TEXT NOT NULL,
    target TEXT,
    severity TEXT NOT NULL DEFAULT 'INFO' CHECK (severity IN ('INFO', 'WARN', 'CRITICAL')),
    prev_hash TEXT NOT NULL,
    entry_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Prevent UPDATE or DELETE on audit_logs (Tamper-Evident WORM Table)
CREATE OR REPLACE FUNCTION prevent_audit_tampering()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Audit logs are immutable and cannot be modified or deleted.';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_audit_immutable ON audit_logs;
CREATE TRIGGER trg_audit_immutable
BEFORE UPDATE OR DELETE ON audit_logs
FOR EACH ROW EXECUTE FUNCTION prevent_audit_tampering();
