# Deploy ke Netlify

## 1. Persiapan Build
Tambahkan `netlify.toml` di root:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

[functions]
  directory = ".next/server"
```

## 2. Deploy Options

### Option A: Drag & Drop
1. Run: `npm run build`
2. Zip folder `.next`
3. Drag & drop ke netlify.com

### Option B: Netlify CLI
```bash
# Install
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=.next
```

### Option C: GitHub Integration
1. Push ke GitHub
2. Connect GitHub ke Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

## Environment Variables
Set di Netlify dashboard:
- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`

## Keuntungan Netlify:
✅ Free tier with 100GB bandwidth
✅ Auto SSL
✅ Git integration
✅ Form handling
✅ Edge functions