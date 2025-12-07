# Deploying to Vercel

## Quick Deployment Steps

### 1. Provision PostgreSQL Database

Choose one:

- **Vercel Postgres** (recommended): Dashboard → Storage → Create Database
- **Supabase**: https://supabase.com (free tier)
- **Neon**: https://neon.tech (serverless)

Copy the `DATABASE_URL` connection string.

### 2. Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Fitness API**:
   - APIs & Services → Library → Search "Fitness API" → Enable
4. Create OAuth credentials:
   - APIs & Services → Credentials → Create Credentials → OAuth client ID
   - Application type: **Web application**
   - Add authorized redirect URI: `https://your-app.vercel.app/api/auth/google/callback`
5. Copy Client ID and Client Secret

### 3. Configure Environment Variables in Vercel

Go to: Vercel Dashboard → Your Project → Settings → Environment Variables

Add the following:

| Variable               | Example                            | Where to Get                        |
| ---------------------- | ---------------------------------- | ----------------------------------- |
| `DATABASE_URL`         | `postgresql://user:pass@host/db`   | Your database provider              |
| `GOOGLE_CLIENT_ID`     | `123...apps.googleusercontent.com` | Google Cloud Console                |
| `GOOGLE_CLIENT_SECRET` | `GOCSPX-...`                       | Google Cloud Console                |
| `SESSION_SECRET`       | Random 32+ char string             | Generate: `openssl rand -base64 32` |
| `APP_BASE_URL`         | `https://your-app.vercel.app`      | Your Vercel deployment URL          |

### 4. Deploy to Vercel

#### Option A: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Vercel will auto-detect the framework
4. Deploy!

#### Option B: Deploy via CLI

```bash
npm i -g vercel
vercel login
vercel
```

### 5. Run Database Migrations

After first deployment, run migrations:

```bash
vercel env pull .env.local
npm run db:push
```

Or use Vercel's built-in terminal:

- Dashboard → Project → Settings → General → Command Line

### 6. Update Google OAuth Redirect URI

Once deployed:

1. Get your Vercel URL (e.g., `https://your-app.vercel.app`)
2. Visit: `https://your-app.vercel.app/api/auth/check-config`
3. Copy the exact redirect URI shown
4. Go back to Google Cloud Console → Credentials
5. Edit your OAuth client → Add the redirect URI from step 3
6. Save

### 7. Test the Application

1. Visit your Vercel URL
2. Register a test user
3. Connect Google Fit
4. Verify steps are syncing

## Troubleshooting

### Database Connection Issues

- Verify `DATABASE_URL` is correctly formatted
- Check if database allows connections from Vercel's IP ranges
- Ensure database is running and accessible

### Google OAuth Errors

- **redirect_uri_mismatch**: Update redirect URI in Google Console
- **invalid_client**: Check `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- **access_denied**: User declined permissions

### Steps Not Syncing

- Check Google Fit API is enabled in Google Cloud Console
- Verify user has granted Fitness API permissions
- Check server logs in Vercel dashboard

## Environment Variables Reference

```bash
# Required
DATABASE_URL=postgresql://...
GOOGLE_CLIENT_ID=...apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-...
SESSION_SECRET=random_secret_32_chars_min

# Optional (recommended for production)
APP_BASE_URL=https://your-app.vercel.app
NODE_ENV=production
```

## Google Fitness API Scopes Required

The app requests these scopes:

- `https://www.googleapis.com/auth/fitness.activity.read`
- `https://www.googleapis.com/auth/userinfo.email`
- `https://www.googleapis.com/auth/userinfo.profile`

Make sure these are enabled in your Google Cloud Console.

## Production Checklist

- [ ] PostgreSQL database provisioned
- [ ] Google Cloud project created
- [ ] Fitness API enabled
- [ ] OAuth client created with correct redirect URI
- [ ] All environment variables set in Vercel
- [ ] Database migrations run
- [ ] Test registration flow works
- [ ] Test Google Fit connection works
- [ ] Verify steps sync automatically
- [ ] Test manual refresh button

## Support

If you encounter issues:

1. Check Vercel deployment logs: Dashboard → Deployments → [Your Deployment] → Logs
2. Check runtime logs: Dashboard → Project → Logs
3. Verify environment variables are set correctly
4. Test the `/api/auth/check-config` endpoint
