# Deployment Guide

This guide will help you deploy your React application to a server.

## Prerequisites

- Node.js (v16 or higher) installed on your server
- npm or yarn package manager
- Basic terminal/SSH access to your server

## Quick Start (Local Testing First)

Before deploying to a server, test locally:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the application:**
   ```bash
   npm run build
   ```
   This creates a `dist` folder with optimized production files.

3. **Start the server:**
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:3000`

## Deployment Options

### Option 1: Deploy to Your Own Server (VPS/Cloud Server)

#### Step 1: Prepare Your Server

1. **Connect to your server via SSH:**
   ```bash
   ssh user@your-server-ip
   ```

2. **Install Node.js** (if not already installed):
   ```bash
   # Using NodeSource repository (Ubuntu/Debian)
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Verify installation
   node --version
   npm --version
   ```

#### Step 2: Upload Your Code

**Option A: Using Git (Recommended)**
```bash
# On your server
cd /var/www  # or your preferred directory
git clone your-repository-url
cd tcsa
npm install
```

**Option B: Using SCP/SFTP**
```bash
# From your local machine
scp -r /path/to/tcsa user@your-server-ip:/var/www/
```

#### Step 3: Build and Run

```bash
# Navigate to project directory
cd /var/www/tcsa

# Install dependencies
npm install

# Build the application
npm run build

# Start the server
npm start
```

#### Step 4: Keep Server Running (Using PM2 - Recommended)

PM2 keeps your app running even after closing the terminal:

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start your app with PM2
pm2 start server.js --name "tcsa-app"

# Save PM2 configuration
pm2 save

# Setup PM2 to start on server reboot
pm2 startup
```

**Useful PM2 commands:**
- `pm2 list` - View running apps
- `pm2 logs tcsa-app` - View logs
- `pm2 restart tcsa-app` - Restart app
- `pm2 stop tcsa-app` - Stop app
- `pm2 delete tcsa-app` - Remove app from PM2

#### Step 5: Configure Firewall

Allow traffic on port 3000 (or your chosen port):

```bash
# Ubuntu/Debian (UFW)
sudo ufw allow 3000/tcp
sudo ufw enable

# CentOS/RHEL (firewalld)
sudo firewall-cmd --permanent --add-port=3000/tcp
sudo firewall-cmd --reload
```

#### Step 6: Setup Reverse Proxy with Nginx (Optional but Recommended)

Nginx can handle SSL, domain routing, and serve as a reverse proxy:

1. **Install Nginx:**
   ```bash
   sudo apt update
   sudo apt install nginx
   ```

2. **Create Nginx configuration:**
   ```bash
   sudo nano /etc/nginx/sites-available/tcsa
   ```

3. **Add this configuration:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com www.your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```

4. **Enable the site:**
   ```bash
   sudo ln -s /etc/nginx/sites-available/tcsa /etc/nginx/sites-enabled/
   sudo nginx -t  # Test configuration
   sudo systemctl restart nginx
   ```

5. **Setup SSL with Let's Encrypt (Free HTTPS):**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com -d www.your-domain.com
   ```

### Option 2: Deploy to Platform-as-a-Service (Easier for Beginners)

#### Heroku

1. **Install Heroku CLI** from https://devcenter.heroku.com/articles/heroku-cli

2. **Create a `Procfile`** in your project root:
   ```
   web: node server.js
   ```

3. **Deploy:**
   ```bash
   heroku login
   heroku create your-app-name
   git push heroku main
   ```

#### Railway

1. **Sign up** at https://railway.app
2. **Connect your GitHub repository**
3. **Set build command:** `npm run build`
4. **Set start command:** `npm start`
5. **Deploy!**

#### Render

1. **Sign up** at https://render.com
2. **Create a new Web Service**
3. **Connect your repository**
4. **Build Command:** `npm run build`
5. **Start Command:** `npm start`
6. **Deploy!**

#### Vercel (Great for React apps)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

   Note: For Vercel, you might want to use their built-in React support instead of the Express server.

## Environment Variables

If you need to configure environment variables:

1. **Create a `.env` file** (for local development):
   ```
   PORT=3000
   NODE_ENV=production
   ```

2. **On your server**, set environment variables:
   ```bash
   export PORT=3000
   export NODE_ENV=production
   ```

   Or use PM2 ecosystem file:
   ```javascript
   // ecosystem.config.js
   module.exports = {
     apps: [{
       name: 'tcsa-app',
       script: 'server.js',
       env: {
         PORT: 3000,
         NODE_ENV: 'production'
       }
     }]
   }
   ```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000
# Kill the process
kill -9 <PID>
```

### Build Errors
- Make sure all dependencies are installed: `npm install`
- Check Node.js version: `node --version` (should be 16+)
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`

### App Not Accessible
- Check firewall settings
- Verify server is running: `pm2 list` or `ps aux | grep node`
- Check server logs: `pm2 logs` or `npm start` in terminal

## Updating Your Deployment

When you make changes:

```bash
# Pull latest changes (if using Git)
git pull origin main

# Rebuild
npm run build

# Restart server
pm2 restart tcsa-app
# OR if not using PM2
npm start
```

## Security Checklist

- [ ] Use HTTPS (SSL certificate)
- [ ] Keep Node.js and dependencies updated
- [ ] Use environment variables for sensitive data
- [ ] Configure firewall properly
- [ ] Use PM2 or similar process manager
- [ ] Set up regular backups
- [ ] Monitor server logs

## Need Help?

- Check server logs: `pm2 logs` or `tail -f /var/log/nginx/error.log`
- Verify Node.js version: `node --version`
- Check if port is accessible: `curl http://localhost:3000`

