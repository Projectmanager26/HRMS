# Biometric Hardware Integration Guide

Nexora HRMS is built to connect directly with **ZKTeco**, **eSSL**, **Mantra**, **Hikvision**, and **Realtime** biometric attendance machines.

## How It Works
1. **Register Device:** As Super Admin, go to **Admin Panel → Biometric Devices** and add your terminal (e.g., `BIO-BLR-01`). Copy the generated **Device Code** and **HMAC Secret**.
2. **Map Employee Biometric IDs:** Go to **Admin Panel → Employees** (or Core HR → Edit Employee) and set each employee's **Biometric User ID** (e.g., `1001`, `1002`) matching the ID enrolled on the fingerprint/face machine.
3. **Configure Push Webhook:** Point your biometric middleware / Push SDK to:
   `POST https://your-domain.vercel.app/api/biometric-webhook`

### Required Headers
```http
Content-Type: application/json
x-device-code: BIO-BLR-01
x-biometric-signature: <HMAC-SHA256 hex of request body using BIOMETRIC_WEBHOOK_SECRET>
```

### Example JSON Payload
```json
{
  "device_code": "BIO-BLR-01",
  "biometric_user_id": "1001",
  "punch_time": "2026-12-03T09:04:12Z",
  "punch_type": "IN",
  "verification_mode": "Fingerprint"
}
```

## Testing Without Hardware
Inside **Admin Panel → Biometric Devices**, use the **Simulate Live Punch** button to test end-to-end attendance logging, live dashboard updates, and audit trails immediately.
