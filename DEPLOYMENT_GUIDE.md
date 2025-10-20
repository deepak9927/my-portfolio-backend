# Backend Deployment Guide (Azure App Service)

This guide will walk you through deploying your Node.js backend to Azure App Service, leveraging your Azure credits.

## Prerequisites

*   An Azure account with active credits.
*   Azure CLI installed and configured (`az login`).
*   Your backend code ready for deployment (ensure `package.json` has a `start` script, e.g., `node index.js`).

## Steps

### 1. Create an Azure Resource Group

A resource group is a logical container for your Azure resources.

```bash
az group create --name <YOUR_RESOURCE_GROUP_NAME> --location <YOUR_PREFERRED_AZURE_REGION>
```
*Replace `<YOUR_RESOURCE_GROUP_NAME>` with a name like `my-portfolio-backend-rg` and `<YOUR_PREFERRED_AZURE_REGION>` with a region like `eastus` or `westus`.*

### 2. Create an Azure App Service Plan

An App Service Plan defines the underlying compute resources for your web app. For a free tier, choose `F1`. This tier is generally free for light workloads and will utilize your Azure credits without incurring direct charges unless usage exceeds the free limits.

**Alternative Free Deployment (if avoiding Azure credits entirely):**
If you prefer a completely free option outside of Azure credits, consider **Render** ([render.com](https://render.com/)). Render offers a free tier for web services that supports Node.js applications. You would connect your GitHub repository (after removing `backend/` from `.gitignore` for Render, or setting up a separate repo for backend) and configure the build/start commands.

```bash
az appservice plan create --name <YOUR_APP_SERVICE_PLAN_NAME> --resource-group <YOUR_RESOURCE_GROUP_NAME> --sku F1 --is-linux
```
*Replace `<YOUR_APP_SERVICE_PLAN_NAME>` with a name like `my-portfolio-backend-plan`.*

### 3. Create the Web App

Now, create the web app within the App Service Plan.

```bash
az webapp create --resource-group <YOUR_RESOURCE_GROUP_NAME> --plan <YOUR_APP_SERVICE_PLAN_NAME> --name <YOUR_BACKEND_APP_NAME> --runtime "NODE|18-lts"
```
*Replace `<YOUR_BACKEND_APP_NAME>` with a unique name for your backend application (e.g., `my-portfolio-backend-api`). You can adjust the Node.js version if needed.*

### 4. Deploy Your Backend Code

You can deploy your code using Git, ZIP deployment, or Azure DevOps. For simplicity, we'll use ZIP deployment from your local machine.

First, navigate into your `backend` directory:
```bash
cd backend
```

Then, create a ZIP archive of your backend code (excluding `node_modules` if you want Azure to install them).
```bash
zip -r backend.zip . -x "node_modules/*"
```

Now, deploy the ZIP file:
```bash
az webapp deployment source config-zip --resource-group <YOUR_RESOURCE_GROUP_NAME> --name <YOUR_BACKEND_APP_NAME> --src backend.zip
```

### 5. Configure Environment Variables (if any)

If your backend requires environment variables (e.g., database connection strings, API keys), you can set them in Azure.

```bash
az webapp config appsettings set --resource-group <YOUR_RESOURCE_GROUP_NAME> --name <YOUR_BACKEND_APP_NAME> --settings "VAR_NAME=VAR_VALUE" "ANOTHER_VAR=ANOTHER_VALUE"
```

### 6. Get the Backend URL

After deployment, you can get the URL of your backend application:

```bash
az webapp show --resource-group <YOUR_RESOURCE_GROUP_NAME> --name <YOUR_BACKEND_APP_NAME> --query "defaultHostName" --output tsv
```
*This URL will be needed for your frontend configuration.*

### 7. Enable CORS (if needed)

If your frontend (on a different domain) needs to make requests to your backend, you'll likely need to configure Cross-Origin Resource Sharing (CORS).

```bash
az webapp cors add --resource-group <YOUR_RESOURCE_GROUP_NAME> --name <YOUR_BACKEND_APP_NAME> --allowed-origins "https://<YOUR_FRONTEND_DOMAIN>"
```
*Replace `https://<YOUR_FRONTEND_DOMAIN>` with the actual domain of your deployed Azure Static Web App frontend. You can also use `*` for all origins during development, but it's not recommended for production.*

### Next Steps

Once your backend is deployed and its URL is obtained, you can proceed with deploying your frontend and configuring it to communicate with this backend URL.
