# Deployment Guide for Dreamhost Shared Hosting

This guide will help you deploy the Fourier Epicycle Visualizer to your Dreamhost shared hosting account.

## Prerequisites

- A Dreamhost shared hosting account
- SSH access to your hosting account
- Node.js installed locally (for building the project)

## Step 1: Build the Project Locally

First, build the production version of your React app:

```bash
# Install dependencies
npm install

# Build for production
npm run build
```

This will create a `build` folder with optimized, static files.

## Step 2: Upload to Dreamhost

### Option A: Using FTP/SFTP Client

1. Connect to your Dreamhost hosting using an FTP client (FileZilla, WinSCP, etc.)
2. Navigate to your domain's public directory (usually `/home/username/yourdomain.com/`)
3. Upload the entire contents of the `build` folder to this directory

### Option B: Using SSH/SCP

```bash
# From your local project directory
scp -r build/* username@yourdomain.com:/home/username/yourdomain.com/
```

### Option C: Using Git (Recommended)

1. Create a Git repository on your Dreamhost account
2. Push your code and set up automatic deployment

## Step 3: Configure Dreamhost

### Create .htaccess File

Create a `.htaccess` file in your domain's root directory with the following content:

```apache
# Enable React Router (if you add routing later)
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Set cache headers for static assets
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
```

## Step 4: Test Your Deployment

1. Visit your domain in a web browser
2. The Fourier Epicycle Visualizer should load and work correctly
3. Test all the controls and animations

## Troubleshooting

### Blank Page
- Check that all files were uploaded correctly
- Verify the `.htaccess` file is in place
- Check browser console for JavaScript errors

### Controls Not Working
- Ensure all JavaScript files were uploaded
- Check file permissions (should be 644 for files, 755 for directories)

### Performance Issues
- Enable Dreamhost's built-in caching
- Consider using a CDN for static assets
- Optimize images if you add any

## Maintenance

### Updating the App
1. Make changes locally
2. Run `npm run build`
3. Upload the new `build` folder contents
4. Clear browser cache if needed

### Monitoring
- Check your Dreamhost control panel for any errors
- Monitor your domain's performance
- Keep backups of your configuration

## Alternative: Using Dreamhost's Node.js Support

If you prefer to run the app as a Node.js application:

1. Enable Node.js in your Dreamhost control panel
2. Upload your source code (not the build folder)
3. Run `npm install` on the server
4. Set up a process manager like PM2
5. Configure your domain to point to the Node.js app

This approach gives you more flexibility but requires more server resources.

## Support

If you encounter issues:
1. Check Dreamhost's knowledge base
2. Contact Dreamhost support
3. Review the browser console for errors
4. Verify all files are properly uploaded
