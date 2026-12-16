const express = require("express");

const app = express();
app.disable("x-powered-by");

app.get("/", (req, res) => {
  res.type("html").send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Private Origin - Caddy Railway PoC</title>
  <style>
    body { font: 16px/1.5 system-ui, sans-serif; max-width: 760px; margin: 4rem auto; padding: 0 1.25rem; }
    .ok { padding: 1rem; border: 1px solid #18864b; border-radius: 10px; background: #effaf3; }
    code { background: #f2f2f2; padding: .15rem .35rem; border-radius: 4px; }
  </style>
</head>
<body>
  <h1>Private Origin Website</h1>
  <div class="ok">Success: your request reached the Express origin through the Caddy proxy.</div>
  <p>This is a harmless staging page for reverse-proxy and security-control testing.</p>
  <p>Health endpoint: <code>/api/health</code></p>
  <p>Request metadata endpoint: <code>/api/request-info</code></p>
</body>
</html>`);
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "express-origin",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/request-info", (req, res) => {
  res.json({
    service: "express-origin",
    host: req.headers.host || null,
    forwardedFor: req.headers["x-forwarded-for"] || null,
    forwardedProto: req.headers["x-forwarded-proto"] || null,
    userAgent: req.headers["user-agent"] || null
  });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, "::", () => {
  console.log(`Express origin listening on [::]:${port}`);
});
