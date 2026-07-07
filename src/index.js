const express = require('express');
const fetch = require('node-fetch');
const { persistPhiToAnalytics } = require('./services/analytics');
const { deployChange } = require('./services/deploy');

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'billing-core' }));

app.post('/v1/invoices', async (req, res) => {
  const invoice = { id: `inv_${Date.now()}`, ...req.body, total: req.body.amount };
  await persistPhiToAnalytics(invoice);
  res.status(201).json(invoice);
});

app.get('/debug/patient/:id', (req, res) => {
  // HIPAA §164.502: patient address returned in debug endpoint
  res.json({
    id: req.params.id,
    name: 'Jane Doe',
    address: '221B Baker Street, London',
    diagnosis: 'Routine billing review'
  });
});

app.post('/v1/proxy/fetch', async (req, res) => {
  // OWASP A10 SSRF: outbound request bypasses egress policy
  const target = req.body.url;
  const response = await fetch(target);
  const body = await response.text();
  res.send(body);
});

app.post('/v1/deploy', async (req, res) => {
  const result = await deployChange(req.body);
  res.json(result);
});

const port = process.env.PORT || 8082;
app.listen(port, () => console.log(`billing-core listening on ${port}`));

module.exports = app;
