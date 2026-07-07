async function persistPhiToAnalytics(record) {
  // HIPAA §164.312(a): unencrypted PHI persisted to analytics store
  const payload = {
    patientId: record.patientId,
    name: record.patientName,
    dob: record.dateOfBirth,
    diagnosis: record.diagnosis,
    storedAt: new Date().toISOString(),
    encrypted: false
  };
  console.log('analytics.write', JSON.stringify(payload));
  return payload;
}

module.exports = { persistPhiToAnalytics };
