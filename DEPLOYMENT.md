# Deployment Guide

## Environment Variables Setup

### Local Development

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your local backend URL:
   ```
   VITE_API_BASE_URL=http://localhost:8080
   VITE_API_TIMEOUT=30000
   ```

### Production (Vercel)

#### Option 1: Using Vercel Dashboard

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add the following variables:
   - `VITE_API_BASE_URL` = `http://13.222.159.215:5000`
   - `VITE_API_TIMEOUT` = `30000`
4. Select **Production** environment
5. Click **Save**
6. Redeploy your application

#### Option 2: Using Vercel CLI

```bash
vercel env add VITE_API_BASE_URL
# Enter: http://13.222.159.215:5000
# Select: Production

vercel env add VITE_API_TIMEOUT
# Enter: 30000
# Select: Production
```

Then redeploy:

```bash
vercel --prod
```

## Fixing 404 Errors

The `vercel.json` file has been configured to handle SPA routing. This ensures that all routes are redirected to `index.html`, allowing React Router to handle client-side routing.

## Important Files

- `.env.example` - Template for environment variables (committed to repo)
- `.env` - Local development environment variables (gitignored)
- `.env.production` - Production environment variables (gitignored)
- `vercel.json` - Vercel deployment configuration

## Deployment Steps

1. **Commit your changes**:

   ```bash
   git add .
   git commit -m "Add Vercel configuration and environment setup"
   git push origin main
   ```

2. **Set environment variables in Vercel** (if not already set)

3. **Vercel will automatically deploy** your application

4. **Verify deployment**:
   - Check that the app loads without 404 errors
   - Test navigation between routes
   - Verify API calls are going to the correct backend URL

## Troubleshooting

### Still getting 404 errors?

- Ensure `vercel.json` is in the root directory
- Verify the build output directory is set to `dist` in Vercel settings
- Check that the framework preset is set to "Vite" in Vercel

### API requests failing?

- Verify environment variables are set correctly in Vercel dashboard
- Check that backend URL is accessible from Vercel's servers
- Enable CORS on backend for Vercel domain

### Environment variables not updating?

- Redeploy the application after changing environment variables
- Clear Vercel cache: `vercel --prod --force`
