# Cloudways Deployment Guide for Lumina Landing Page

## Prerequisites
- Cloudways account with PHP stack application
- Application URL: https://phpstack-1552850-6013020.cloudwaysapps.com/

## Deployment Steps

### 1. Build the Project Locally
```bash
npm run build
```
This creates a `dist` folder with production-ready files.

### 2. Upload Files to Cloudways

#### Option A: Using SFTP/FTP
1. Get SFTP credentials from Cloudways dashboard:
   - Go to your application
   - Click on "Access Details"
   - Note down: Host, Port, Username, Password

2. Connect using an FTP client (FileZilla, WinSCP, etc.)

3. Navigate to the `public_html` folder on the server

4. Upload ALL contents from the `dist` folder to `public_html`:
   - index.html
   - assets/ folder
   - vite.svg
   - .htaccess (important for routing)

#### Option B: Using Git Deployment
1. In Cloudways dashboard, go to "Deployment via Git"
2. Connect your GitHub repository: https://github.com/zainulabedeen123/Lumina-Landing-Page
3. Set deployment path to `public_html`
4. Add a build script in the deployment settings:
   ```bash
   npm install
   npm run build
   cp -r dist/* public_html/
   ```

### 3. Configure Web Server

The `.htaccess` file is already included to handle React Router (if you add routing later).

### 4. Access Your Deployed Application

After deployment, access your application at:
**https://phpstack-1552850-6013020.cloudwaysapps.com/**

## Important Notes

1. **Clear Cache**: After deployment, clear browser cache or use incognito mode to see changes

2. **Custom Domain**: If you want to use a custom domain:
   - Go to Cloudways dashboard → Domain Management
   - Add your custom domain
   - Update DNS records at your domain registrar

3. **SSL Certificate**: Cloudways provides free SSL. Enable it from:
   - Application Settings → SSL Certificate → Install Let's Encrypt

4. **Environment Variables**: If you need environment variables:
   - Create `.env.production` file before building
   - Vite will include them in the build

## Troubleshooting

- **Blank page**: Check browser console for errors
- **404 errors**: Ensure `.htaccess` is uploaded
- **Assets not loading**: Check file paths in the build
- **Slow loading**: Enable Cloudways CDN and caching

## Build Optimization

The production build includes:
- Minified JavaScript and CSS
- Optimized images
- Tree-shaking for smaller bundle size
- Code splitting for faster loading

