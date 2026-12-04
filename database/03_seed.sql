-- ============================================================================
-- NEXORA HRMS — INITIAL SEED DATA
-- ============================================================================

INSERT INTO company_settings (id, company_name, company_subtitle, logo_type, logo_text, accent_color, accent_secondary, default_theme)
VALUES (1, 'Nexora HRMS', 'People Ops', 'text', 'N', '#4f46e5', '#7c6cf6', 'light')
ON CONFLICT (id) DO NOTHING;

INSERT INTO roles_permissions (
    role_key, role_name, description,
    can_view_directory, can_edit_employees, can_view_payroll, can_run_payroll,
    can_approve_leave, can_manage_recruitment, can_manage_shifts, can_assign_tasks,
    can_access_analytics, can_manage_mail_automation, can_manage_biometrics, can_access_admin_panel
) VALUES
('super_admin',   'Super Admin',   'Full system control, branding, vault, RBAC & biometrics', TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE),
('hr_admin',      'HR Admin',      'People operations, recruitment, payroll & onboarding',    TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, FALSE, TRUE),
('shift_manager', 'Shift Manager', 'Attendance, rosters, shift swaps & task assignment',      TRUE, FALSE, FALSE, FALSE, TRUE, FALSE, TRUE, TRUE, FALSE, FALSE, FALSE, FALSE),
('employee',      'Employee',      'Self-service portal, chat, mail, tasks & attendance',     TRUE, FALSE, FALSE, FALSE, FALSE, FALSE, FALSE, FALSE, FALSE, FALSE, FALSE, FALSE)
ON CONFLICT (role_key) DO NOTHING;

INSERT INTO shifts (name, start_time, end_time, grace_minutes, color_tone) VALUES
('General',      '09:00', '18:00', 15, 'b-green'),
('Morning',      '06:00', '15:00', 10, 'b-cyan'),
('Night',        '22:00', '07:00', 15, 'b-indigo'),
('Support Rot.', '14:00', '23:00', 15, 'b-amber'),
('Flexible',     '10:00', '19:00', 60, 'b-purple')
ON CONFLICT (name) DO NOTHING;

INSERT INTO chat_channels (name, channel_type, description) VALUES
('#general',          'channel', 'Company-wide updates and collaboration'),
('#engineering',      'channel', 'Product, infrastructure & releases'),
('#hr-announcements', 'channel', 'Official HR policies and announcements'),
('#shift-handover',   'channel', 'Daily shift handover notes & escalations')
ON CONFLICT (name) DO NOTHING;

INSERT INTO biometric_devices (device_code, device_name, vendor, location, ip_address, api_key_hash, status) VALUES
('BIO-BLR-01', 'HQ Main Entrance', 'ZKTeco', 'Bengaluru', '192.168.10.21', 'demo_sha256_hash_01', 'Online'),
('BIO-MUM-02', 'Mumbai Ops Gate',  'eSSL',   'Mumbai',    '192.168.20.14', 'demo_sha256_hash_02', 'Online')
ON CONFLICT (device_code) DO NOTHING;
