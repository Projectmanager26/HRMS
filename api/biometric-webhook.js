// Vercel Serverless Function: POST /api/biometric-webhook
// Connects ZKTeco, eSSL, Mantra, Hikvision, or Realtime Push-API biometric terminals to Nexora HRMS
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  try {
    const signature = req.headers['x-biometric-signature'] || '';
    const deviceCode = req.headers['x-device-code'] || req.body?.device_code;
    const secret = process.env.BIOMETRIC_WEBHOOK_SECRET || '';

    // 1. Government-Grade HMAC-SHA256 Signature Verification
    if (secret) {
      const expected = crypto
        .createHmac('sha256', secret)
        .update(JSON.stringify(req.body || {}))
        .digest('hex');
      if (!signature || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
        return res.status(401).json({ error: 'Invalid HMAC signature. Unauthorized biometric terminal.' });
      }
    }

    const { biometric_user_id, punch_time, punch_type = 'IN', verification_mode = 'Fingerprint' } = req.body || {};
    if (!biometric_user_id || !deviceCode) {
      return res.status(400).json({ error: 'Missing required fields: biometric_user_id, device_code' });
    }

    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

    // 2. Look up device & mapped employee
    const { data: device } = await supabase.from('biometric_devices').select('id').eq('device_code', deviceCode).single();
    const { data: employee } = await supabase.from('employees').select('id, full_name').eq('biometric_user_id', String(biometric_user_id)).single();

    const ts = punch_time ? new Date(punch_time).toISOString() : new Date().toISOString();
    const workDate = ts.slice(0, 10);

    // 3. Log raw biometric punch
    const { error: punchErr } = await supabase.from('biometric_punches').insert({
      device_id: device?.id || null,
      biometric_user_id: String(biometric_user_id),
      employee_id: employee?.id || null,
      punch_time: ts,
      punch_type,
      verification_mode,
      raw_payload: req.body,
      processed: !!employee
    });
    if (punchErr) throw punchErr;

    // 4. Update live attendance_logs automatically
    if (employee) {
      if (punch_type === 'IN') {
        await supabase.from('attendance_logs').upsert({
          employee_id: employee.id,
          work_date: workDate,
          check_in: ts,
          status: 'Present',
          source: 'Biometric'
        }, { onConflict: 'employee_id,work_date' });
      } else if (punch_type === 'OUT') {
        await supabase.from('attendance_logs').update({
          check_out: ts
        }).eq('employee_id', employee.id).eq('work_date', workDate);
      }
    }

    if (device) {
      await supabase.from('biometric_devices').update({ last_sync_at: ts, status: 'Online' }).eq('id', device.id);
    }

    return res.status(200).json({
      ok: true,
      mapped_employee: employee ? employee.full_name : null,
      punch_time: ts,
      punch_type
    });
  } catch (err) {
    console.error('Biometric webhook error:', err);
    return res.status(500).json({ error: err.message || 'Internal Server Error' });
  }
};
