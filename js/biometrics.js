/* =====================================================================
   NEXORA HRMS — BIOMETRIC HARDWARE INTEGRATION MODULE
   Supports ZKTeco, eSSL, Mantra, Hikvision & Realtime Push Webhooks
   ===================================================================== */
window.NexoraBiometrics = (function () {
  async function registerDevice(db, { deviceCode, deviceName, vendor, location, ipAddress }) {
    const rawApiKey = 'BIOKEY_' + window.NexoraSecurity.randomHex(16).toUpperCase();
    const apiKeyHash = await window.NexoraSecurity.sha256(rawApiKey);
    const device = {
      id: 'DEV-' + window.NexoraSecurity.randomHex(4).toUpperCase(),
      deviceCode: deviceCode.trim().toUpperCase(),
      deviceName: deviceName.trim(),
      vendor,
      location: location.trim(),
      ipAddress: ipAddress.trim() || '192.168.1.100',
      apiKeyHash,
      apiKeyPreview: rawApiKey.slice(0, 12) + '••••',
      status: 'Online',
      lastSyncAt: new Date().toISOString()
    };
    db.biometricDevices.unshift(device);
    return { device, rawApiKey };
  }

  function processPunch(db, { deviceCode, biometricUserId, punchType = 'IN', verificationMode = 'Fingerprint' }) {
    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 5);
    const emp = db.employees.find(e => String(e.biometricId) === String(biometricUserId));
    const dev = db.biometricDevices.find(d => d.deviceCode === deviceCode) || db.biometricDevices[0];

    const punch = {
      id: 'PUNCH-' + window.NexoraSecurity.randomHex(3).toUpperCase(),
      deviceCode: dev ? dev.deviceCode : deviceCode,
      deviceName: dev ? dev.deviceName : 'External Terminal',
      biometricUserId: String(biometricUserId),
      employeeId: emp ? emp.id : null,
      employeeName: emp ? emp.name : 'Unmapped ID #' + biometricUserId,
      punchTime: now.toISOString(),
      timeDisplay: timeStr,
      punchType,
      verificationMode,
      mapped: !!emp
    };

    db.biometricPunches.unshift(punch);
    if (db.biometricPunches.length > 100) db.biometricPunches.pop();
    if (dev) {
      dev.lastSyncAt = now.toISOString();
      dev.status = 'Online';
    }

    if (emp) {
      const todayKey = now.toISOString().slice(0, 10);
      let log = db.attendanceLogs.find(l => l.empId === emp.id && l.date === todayKey);
      const isLate = punchType === 'IN' && (now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 30));
      if (!log) {
        log = {
          id: 'ATT-' + window.NexoraSecurity.randomHex(3).toUpperCase(),
          empId: emp.id,
          empName: emp.name,
          date: todayKey,
          checkIn: punchType === 'IN' ? timeStr : '—',
          checkOut: punchType === 'OUT' ? timeStr : '—',
          status: isLate ? 'Late' : 'Present',
          source: 'Biometric (' + verificationMode + ')'
        };
        db.attendanceLogs.unshift(log);
      } else {
        if (punchType === 'IN' && log.checkIn === '—') log.checkIn = timeStr;
        if (punchType === 'OUT') log.checkOut = timeStr;
        log.source = 'Biometric (' + verificationMode + ')';
      }
    }
    return punch;
  }

  return { registerDevice, processPunch };
})();
