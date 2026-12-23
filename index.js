const express = require('express');
const Unblocker = require('unblocker');

const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });

// Homepage with a simple form
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Web Proxy</title>
      <style>
        body {
          font-family: system-ui, -apple-system, sans-serif;
          background: #0f172a;
          color: #e2e8f0;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
        }
        .container {
          background: #1e293b;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          width: 100%;
          max-width: 500px;
          text-align: center;
        }
        h1 { margin-top: 0; }
        input {
          width: 100%;
          padding: 0.75rem;
          margin: 1rem 0;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          box-sizing: border-box;
        }
        button {
          width: 100%;
          padding: 0.75rem;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
        }
        button:hover { background: #2563eb; }
        .note { font-size: 0.85rem; color: #94a3b8; margin-top: 1rem; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Web Proxy</h1>
        <p>Browse websites through this proxy</p>
        <form action="/go" method="GET">
          <input type="text" name="url" placeholder="https://example.com" required>
          <button type="submit">Go</button>
        </form>
        <p class="note">Powered by Node Unblocker • Deployed on Render</p>
      </div>
    </body>
    </html>
  `);
});

// Redirect from form to the proxy path
app.get('/go', (req, res) => {
  let target = req.query.url || '';
  if (!target.startsWith('http://') && !target.startsWith('https://')) {
    target = 'https://' + target;
  }
  res.redirect('/proxy/' + target);
});

// Mount the unblocker proxy
app.use(unblocker);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Web proxy running on port ${PORT}`);
});
