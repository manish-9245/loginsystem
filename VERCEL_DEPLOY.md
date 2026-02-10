# Deploying to Vercel

This guide explains how to deploy this project to Vercel.

> [!WARNING]
> **Important Limitation:**
> Since Vercel is a serverless platform, the filesystem is **read-only** (ephemeral).
> This means that while you can *read* from `users.json`, any new users you register **will not be permanently saved**. Once the serverless function restarts (which happens frequently), the changes will be lost.
> To persist data on Vercel, you must switch from a local JSON file to a cloud database (e.g., MongoDB Atlas, PostgreSQL, or Vercel KV).

## Prerequisites

- A [GitHub](https://github.com/) account.
- A [Vercel](https://vercel.com/) account.
- Vercel CLI installed (optional, but recommended): `npm i -g vercel`

## Changes Made for Compatibility

I have already made the following changes to make the project deployable:
1.  **Updated `server.js`**: Exported the Express app for Vercel's serverless environment.
2.  **Created `vercel.json`**: Configured routes to handle API requests and serve static files correctly.

## Deployment Steps

### Method 1: Push to GitHub (Recommended)

1.  **Push your code** to a GitHub repository.
2.  Log in to your **Vercel Dashboard**.
3.  Click **"Add New..."** -> **"Project"**.
4.  Import your GitHub repository.
5.  In the configuration screen:
    - **Framework Preset**: select "Other".
    - **Root Directory**: `./` (default).
    - **Build Command**: Leave empty or use `npm run build:css` (if you want to rebuild CSS).
    - **Output Directory**: `ui` (or leave default).
6.  Click **Deploy**.

Vercel will detect the `vercel.json` configuration and deploy your backend as serverless functions and your frontend as static assets.

### Method 2: Vercel CLI

1.  Open your terminal in the project folder.
2.  Run the command:
    ```bash
    vercel
    ```
3.  Follow the prompts:
    - Set up and deploy? [Y]
    - Which scope? [Select your account]
    - Link to existing project? [N]
    - Project name? [loginsystem]
    - Directory? [./]
    - Auto-detect settings? [N] (If prompted, otherwise [Y])
    - If asked for settings, ensure Build Command is correct or empty.

4.  Wait for deployment to finish. You will get a url like `https://loginsystem.vercel.app`.

## Troubleshooting

- **404 on API**: Ensure `vercel.json` has the correct rewrite rules. The current configuration routes `/api/*` to `server.js`.
- **Data Loss**: As mentioned, `users.json` resets on redeploy. Use a real database for production.
