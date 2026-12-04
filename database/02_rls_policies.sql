-- ============================================================================
-- NEXORA HRMS — GOVERNMENT-GRADE ROW LEVEL SECURITY (RLS) POLICIES
-- Enforces: Only Admins can create/edit employees, assign rights, or alter vault
-- ============================================================================

ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE mail_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE biometric_devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE payroll_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE payslips ENABLE ROW LEVEL SECURITY;

-- Helper function: checks if current authenticated JWT user has Admin role
CREATE OR REPLACE FUNCTION is_nexora_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM employees
        WHERE id = auth.uid()
          AND role_key IN ('super_admin', 'hr_admin')
          AND status = 'Active'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Company Branding: Everyone can read; ONLY Admins can update
CREATE POLICY "company_settings_read_all" ON company_settings FOR SELECT USING (TRUE);
CREATE POLICY "company_settings_admin_write" ON company_settings FOR UPDATE USING (is_nexora_admin());

-- Roles & Permissions: Everyone can read; ONLY Admins can modify rights
CREATE POLICY "roles_read_all" ON roles_permissions FOR SELECT USING (TRUE);
CREATE POLICY "roles_admin_all" ON roles_permissions FOR ALL USING (is_nexora_admin());

-- Employees: Everyone can read directory; ONLY Admins can INSERT/UPDATE/DELETE
CREATE POLICY "employees_read_directory" ON employees FOR SELECT USING (TRUE);
CREATE POLICY "employees_admin_insert" ON employees FOR INSERT WITH CHECK (is_nexora_admin());
CREATE POLICY "employees_admin_update" ON employees FOR UPDATE USING (is_nexora_admin());
CREATE POLICY "employees_admin_delete" ON employees FOR DELETE USING (is_nexora_admin());

-- Mail Accounts (Encrypted App Passwords): ONLY Admins can view or modify
CREATE POLICY "mail_accounts_admin_only" ON mail_accounts FOR ALL USING (is_nexora_admin());

-- Biometric Devices: ONLY Admins can manage devices
CREATE POLICY "biometric_devices_admin_only" ON biometric_devices FOR ALL USING (is_nexora_admin());

-- Payslips: Employees see ONLY their own; Admins see all
CREATE POLICY "payslips_self_or_admin" ON payslips FOR SELECT
USING (employee_id = auth.uid() OR is_nexora_admin());
CREATE POLICY "payslips_admin_write" ON payslips FOR INSERT WITH CHECK (is_nexora_admin());

-- Audit Logs: Append-only for authenticated users; Read-only for Admins
CREATE POLICY "audit_logs_insert" ON audit_logs FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "audit_logs_admin_read" ON audit_logs FOR SELECT USING (is_nexora_admin());
