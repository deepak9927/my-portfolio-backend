# Backend Deployment Guide (Render - Free Tier)

This guide will help you deploy your Node.js Express backend to **Render**, which offers a free tier for web services that is ideal for this project.

## Prerequisites

*   A Render account (you can sign up for free with your GitHub account).
*   Your backend code pushed to a GitHub repository. It's best to keep the frontend and backend in separate repositories for easier deployment.

## Steps

### 1. Push Your Backend Code to a New GitHub Repository

1.  **Create a new, separate repository on GitHub** for your backend code (e.g., `my-portfolio-backend`).
2.  Navigate to your `backend` directory and initialize it as a Git repository.
3.  Push the code to your new GitHub repository.

```bash
# Make sure you are in the main 'portfolio' directory
cd backend

# Initialize git and make the first commit
git init
git add .
git commit -m "Initial backend commit"

# Link to your new GitHub repo and push
git branch -M main
git remote add origin https://github.com/your-username/my-portfolio-backend.git
git push -u origin main
```
(Replace `your-username/my-portfolio-backend.git` with your actual repository URL).

### 2. Deploy on Render

1.  **Log in to your Render Dashboard.**
2.  Click the **"New +"** button and select **"Web Service"**.
3.  **Connect your GitHub account** if you haven't already, and then select your backend repository (e.g., `my-portfolio-backend`).
4.  On the configuration page, fill in the details:
    *   **Name:** Give your service a unique name (e.g., `my-portfolio-api`). This will be part of your URL.
    *   **Region:** Choose a region close to you.
    *   **Branch:** Select `main`.
    *   **Runtime:** Render should automatically detect this as `Node`.
    *   **Build Command:** `pnpm install` (or `npm install` if you were using npm).
    *   **Start Command:** `node index.js`
5.  Scroll down to the **"Free"** instance type and make sure it's selected.
6.  Click the **"Create Web Service"** button.

Render will now pull your code from GitHub, run the build command (`pnpm install`), and then start your application using the start command. The first deployment might take a few minutes.

### 3. Get Your Backend URL

Once the deployment is complete, Render will provide you with a public URL for your backend, which will look something like `https://your-service-name.onrender.com`.

You can find this URL at the top of your service's page in the Render dashboard.

### 4. Update Frontend Configuration

Now that your backend is live, you must update your frontend to communicate with it.

1.  **For Azure Static Web App Deployment:**
    *   Go to your Static Web App resource in the Azure Portal.
    *   Go to "Configuration".
    *   Add or update the `NEXT_PUBLIC_BACKEND_URL` application setting with your new Render URL (e.g., `https://your-service-name.onrender.com`).

2.  **For Local Development:**
    *   Update your `frontend/.env.local` file:
    ```
    NEXT_PUBLIC_BACKEND_URL=https://your-service-name.onrender.com
    ```

That's it! Your backend is now deployed for free on Render, and your frontend on Azure will be able to communicate with it.