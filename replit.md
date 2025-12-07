# Company Step Challenge

A single-page web application for running company-wide step challenges with Google Fit integration.

## Overview

This application allows employees to:
- Register with their name, work email, and team
- Connect their Google Fit account to automatically sync step data
- View a leaderboard showing all participants ranked by today's steps
- See visualizations of step counts across the team

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS + Shadcn UI
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Charts**: Recharts
- **OAuth**: Google OAuth 2.0 for Fitness API access

## Project Structure

```
client/
├── src/
│   ├── components/      # Reusable React components
│   │   ├── Header.tsx           # App header with theme toggle and refresh
│   │   ├── HeroSection.tsx      # Stats overview section
│   │   ├── RegistrationForm.tsx # User registration with Google connect
│   │   ├── Leaderboard.tsx      # Step leaderboard table/cards
│   │   ├── StepsChart.tsx       # Bar chart visualization
│   │   └── UserStatusBadge.tsx  # Sync status badges
│   ├── pages/
│   │   └── Dashboard.tsx        # Main dashboard page
│   └── App.tsx

server/
├── db.ts              # Database connection
├── storage.ts         # Data access layer (DatabaseStorage)
├── routes.ts          # API endpoints
├── googleFit.ts       # Google Fit OAuth and API integration
├── syncScheduler.ts   # Automatic daily sync scheduler
└── index.ts           # Express server entry point

shared/
└── schema.ts          # Drizzle schema definitions
```

## Database Schema

### users
- id (varchar, UUID primary key)
- name (text)
- email (text, unique)
- team (text, optional)
- googleId (text, unique)
- accessToken, refreshToken, tokenExpiry (OAuth tokens)
- syncStatus (text: pending/syncing/synced/error)
- lastSyncAt (timestamp)

### step_counts
- id (varchar, UUID primary key)
- userId (varchar, foreign key to users)
- date (date)
- steps (integer)

## API Endpoints

- `GET /api/users` - Get all users with today's and total steps
- `POST /api/register` - Start registration flow, returns OAuth URL
- `GET /api/auth/google/callback` - OAuth callback handler
- `POST /api/sync` - Manually trigger sync for all users
- `POST /api/sync/:userId` - Sync single user
- `GET /api/stats` - Get aggregate statistics
- `GET /api/auth/check-config` - Check if Google OAuth is configured

## Environment Variables Required

- `DATABASE_URL` - PostgreSQL connection string (auto-configured)
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth client secret
- `SESSION_SECRET` - Session encryption key (auto-configured)

## Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable the "Fitness API"
4. Go to APIs & Services > Credentials
5. Create OAuth 2.0 Client ID (Web application)
6. Add authorized redirect URI shown in the app
7. Copy Client ID and Client Secret to environment variables

## Running the App

The app starts automatically with `npm run dev`. The frontend and API are served on port 5000.

## Automatic Sync Schedule

When Google OAuth is configured, step counts sync automatically at:
- 6 AM daily
- 12 PM daily  
- 8 PM daily

Users can also trigger manual syncs via the "Refresh Now" button.
