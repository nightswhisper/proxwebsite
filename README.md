# Web Proxy (like croxyproxy)

A simple self-hosted web proxy using [Node Unblocker](https://github.com/nfriedly/node-unblocker).  
Enter a URL on the homepage and browse the site through your own Render instance.

## Deploy on Render

1. Push these files to a new GitHub repository:
   - `index.js`
   - `package.json`
   - `README.md`
2. On Render → **New → Web Service** → connect the repo.
3. Settings:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
4. Deploy. Open the URL Render gives you.

## How to use

- Visit your Render URL (e.g. `https://your-service.onrender.com`).
- Type any website (e.g. `wikipedia.org` or `https://example.com`) and click **Go**.
- You’ll be taken to `/proxy/https://...` and the page loads through the proxy.
- Links and forms on the proxied site stay inside the proxy.

## Notes

- Free tier sleeps after 15 minutes of no traffic (cold start ~1 minute).
- Some sites (especially heavy JS apps, anti-bot, or login pages) may not work perfectly.
- This is for personal use. Running open proxies can violate some providers’ terms of service.
- No authentication by default — anyone with the URL can use it.

Enjoy!
