# Deploy ke DigitalOcean VPS

## 1. Buat VPS
- Pilih droplet dengan minimal 2GB RAM
- Pilih OS: Ubuntu 22.04
- Biaya: ~$6/bulan

## 2. Setup Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install nginx -y
```

## 3. Deploy App
```bash
# Clone project
git clone your-repo-url
cd your-project

# Install dependencies
npm install

# Build untuk production
npm run build

# Start dengan PM2
pm2 start npm --name "lofac-app" -- start
pm2 save
pm2 startup
```

## 4. Nginx Configuration
```nginx
# /etc/nginx/sites-available/lofac-umsu
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/lofac-umsu /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 5. SSL dengan Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Keuntungan VPS:
✅ Kontrol penuh
✅ Bisa install apa saja
✅ Performance lebih baik
✅ Privacy data
✅ Bisa multiple websites