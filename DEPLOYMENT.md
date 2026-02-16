# GitHub & Netlify Deployment Guide

## GitHub Export
1. Download the project as a ZIP from Replit.
2. Initialize a local git repository: `git init`
3. Add files: `git add .`
4. Commit: `git commit -m "Initial commit"`
5. Create a new repository on GitHub and push your code.

## Netlify Deployment
1. Connect your GitHub repository to Netlify.
2. Build Settings:
   - **Build Command:** `npm run build`
   - **Publish directory:** `dist/public` (Note: Netlify is primarily for static sites; if you need the backend, consider Replit's own Publishing/Deployment feature).
3. Environment Variables: Ensure any necessary variables (like `DATABASE_URL`) are configured in Netlify if using a custom build script that requires them.

*Note: Since this is a Full-stack app, Replit's built-in "Publish" feature is the most compatible way to keep both frontend and backend working seamlessly.*
