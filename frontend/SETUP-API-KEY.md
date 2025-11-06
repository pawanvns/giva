# Setup Unsplash API Key

## Your API Credentials

Your Unsplash API credentials have been provided. To set them up:

### Option 1: Create .env file manually

1. Create a file named `.env` in the `frontend/` directory
2. Add the following content:

```
UNSPLASH_ACCESS_KEY=x-d_BAfzWNz7K3Ruit-fwMIQUFXBxgwAZrJhU4kbRac
UNSPLASH_SECRET_KEY=C1DFsftvKxXTG-9UwKKbCXYupXbsug8KNrcSOAOEIJU
UNSPLASH_APPLICATION_ID=827134
```

### Option 2: Using PowerShell

Run this command in the `frontend/` directory:

```powershell
@"
UNSPLASH_ACCESS_KEY=x-d_BAfzWNz7K3Ruit-fwMIQUFXBxgwAZrJhU4kbRac
UNSPLASH_SECRET_KEY=C1DFsftvKxXTG-9UwKKbCXYupXbsug8KNrcSOAOEIJU
UNSPLASH_APPLICATION_ID=827134
"@ | Out-File -FilePath .env -Encoding utf8
```

### Option 3: Using Command Prompt

```cmd
cd frontend
echo UNSPLASH_ACCESS_KEY=x-d_BAfzWNz7K3Ruit-fwMIQUFXBxgwAZrJhU4kbRac > .env
echo UNSPLASH_SECRET_KEY=C1DFsftvKxXTG-9UwKKbCXYupXbsug8KNrcSOAOEIJU >> .env
echo UNSPLASH_APPLICATION_ID=827134 >> .env
```

## After Setup

Once the `.env` file is created:

1. Install dotenv (if not already installed):
   ```bash
   cd frontend
   npm install dotenv
   ```

2. Run the image download script:
   ```bash
   npm run download-images:env
   ```

## Security Note

The `.env` file is already added to `.gitignore` to prevent committing your API keys to version control.

