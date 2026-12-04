# Nexora HRMS — Enterprise People Operations Platform

A complete, publish-ready, white-label HRMS web application featuring **Admin-Controlled Branding**, **Strict RBAC**, **Government-Grade Security**, **Drag-and-Drop Recruitment Kanban**, **Shift & Task Management**, **Inbuilt Team Chat**, **Automated Multi-Email Engine**, and **Biometric Machine Integration**.

---

## Quick Start (Works Immediately!)

1. **Unzip** `nexora-hrms-enterprise.zip`.
2. **Open `index.html`** directly in Chrome/Edge (or run `npx serve .`).
3. Log in with any of the pre-configured demo accounts (2FA OTP is shown in the secure banner for local testing):
   - **Super Admin:** `admin@nexora.io` / `Admin@123` (Full control: Branding, Employee Passwords, Rights, Mail Vault, Biometrics, Audit Log)
   - **HR Admin:** `ananya@nexora.io` / `HrAdmin@123`
   - **Shift Manager:** `rohit@nexora.io` / `Manager@123`
   - **Employee:** `aarav@nexora.io` / `Emp@123`

> **Note:** Public "Create Account" is disabled by design. Only Admins can create employees, reset passwords, or assign permissions.

---

## Deploying to Production (GitHub + Vercel + Supabase)

### Step 1: Set up Supabase Database
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run the 3 SQL files in order:
   1. `database/01_schema.sql`
   2. `database/02_rls_policies.sql`
   3. `database/03_seed.sql`
3. Copy your **Project URL** and **Anon Key** from **Project Settings → API**.

### Step 2: Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into [vercel.com](https://vercel.com) and click **Deploy**.
3. Add the environment variables from `.env.example` in **Vercel → Project Settings → Environment Variables**.
4. Log in to your deployed app as Super Admin → open **Admin Panel → Database & Security** → paste your Supabase URL & Anon Key (or edit `js/config.js`) to enable live cloud sync.

### Step 3: Enable Real Emails (App Passwords)
1. Go to **Admin Panel → Multi-Email & App Password Vault**.
2. Add separate emails + App Passwords for **Authenticator (2FA)**, **Payroll**, **HR & Onboarding**, and **Shifts & Tasks**.
3. All App Passwords are encrypted with **AES-256-GCM** using the Web Crypto API. When deployed on Vercel, `/api/send-mail` dispatches live SMTP emails automatically.

### Step 4: Connect Biometric Machines
See **`BIOMETRIC_SETUP.md`** for connecting ZKTeco, eSSL, Mantra, or Hikvision terminals to `/api/biometric-webhook`.
