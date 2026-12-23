const express = require('express');
const Unblocker = require('unblocker');

const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });

// Homepage – croxyproxy-inspired UI
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Web Proxy</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: #e2e8f0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .container {
      width: 100%;
      max-width: 640px;
      text-align: center;
    }
    h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      background: linear-gradient(to right, #60a5fa, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .subtitle {
      color: #94a3b8;
      margin-bottom: 2rem;
      font-size: 1.1rem;
    }
    .search-box {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 8px;
      display: flex;
      box-shadow: 0 10px 40px rgba(0,0,0,0.4);
    }
    input {
      flex: 1;
      background: transparent;
      border: none;
      color: white;
      font-size: 1.1rem;
      padding: 16px 20px;
      outline: none;
    }
    input::placeholder { color: #64748b; }
    button {
      background: #3b82f6;
      color: white;
      border: none;
      padding: 0 28px;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
    }
    button:hover { background: #2563eb; }
    .suggestions {
      margin-top: 1.5rem;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
    }
    .suggestion {
      background: #1e293b;
      border: 1px solid #334155;
      color: #cbd5e1;
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    .suggestion:hover {
      background: #334155;
      border-color: #475569;
    }
    .footer {
      margin-top: 3rem;
      color: #64748b;
      font-size: 0.85rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Web Proxy</h1>
    <p class="subtitle">Browse the web through your own server</p>
    <form class="search-box" action="/go" method="GET">
      <input type="text" name="url" placeholder="Enter URL or search..." autofocus required>
      <button type="submit">Go</button>
    </form>
    <div class="suggestions">
      <div class="suggestion" onclick="go('https://en.wikipedia.org')">Wikipedia</div>
      <div class="suggestion" onclick="go('https://news.ycombinator.com')">Hacker News</div>
      <div class="suggestion" onclick="go('https://reddit.com')">Reddit</div>
      <div class="suggestion" onclick="go('https://github.com')">GitHub</div>
      <div class="suggestion" onclick="go('https://duckduckgo.com')">DuckDuckGo</div>
    </div>
    <p class="footer">Powered by Node Unblocker • Deployed on Render</p>
  </div>
  <script>
    function go(url) {
      document.querySelector('input').value = url;
      document.querySelector('form').submit();
    }
  </script>
</body>
</html>
  `);
});

app.get('/go', (req, res) => {
  let target = (req.query.url || '').trim();
  if (!target) return res.redirect('/');
  if (!/^https?:\/\//i.test(target)) {
    // Treat as search if no protocol
    if (target.includes('.') && !target.includes(' ')) {
      target = 'https://' + target;
    } else {
      target = 'https://duckduckgo.com/?q=' + encodeURIComponent(target);
    }
  }
  res.redirect('/proxy/' + target);
});

app.use(unblocker);

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Advanced Web Proxy running on port ${PORT}`);
});
