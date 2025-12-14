# Deploy ke Railway

## 1. Persiapan
Install Railway CLI:
```bash
npm install -g @railway/cli
railway login
```

## 2. Deploy
```bash
# Initialize project
railway init

# Deploy
railway up
```

## 3. Railway.toml
Tambahkan file `railway.toml`:
```toml
[build]
builder = "NIXPACKS"

[deploy]
startCommand = "npm start"
restartPolicyType = "ON_FAILURE"
restartPolicyMaxRetries = 10

[[services]]
name = "app"
sourceDir = "/"
```

## 4. Environment Variables
Set di Railway dashboard:
- `NODE_ENV=production`
- `DATABASE_URL` (jika pakai PostgreSQL Railway)
- `NEXTAUTH_URL=https://your-app.railway.app`
- `NEXTAUTH_SECRET`

## 5. Custom Domain
1. Buka Railway dashboard
2. Settings → Domains
3. Add custom domain
4. Update DNS records

## Keuntungan Railway:
✅ Free tier $5/bulan
✅ Auto deploy dari GitHub
✅ Built-in database
✅ Easy setup
✅ Modern UI