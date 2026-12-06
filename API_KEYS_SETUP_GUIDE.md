# API Keys & Database Setup Guide

Follow these steps to get your API keys and set up your database for MyHealthPal.

---

## 1. OpenAI API Key (REQUIRED)

### Step-by-Step:

1. **Go to** [https://platform.openai.com/signup](https://platform.openai.com/signup)
   - Sign up or log in to your OpenAI account

2. **Navigate to API Keys**
   - Click on your profile (top right)
   - Select "View API Keys" or go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

3. **Create New Secret Key**
   - Click "+ Create new secret key"
   - Name it: "MyHealthPal CodeJam"
   - Click "Create secret key"

4. **COPY THE KEY IMMEDIATELY**
   - Format: `sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
   - **IMPORTANT**: You can only see this key once!
   - Save it somewhere safe temporarily

### Pricing Note:
- New accounts get **$5 free credits**
- GPT-3.5-turbo costs ~$0.002 per 1K tokens
- Should be plenty for demo/testing

### What if I don't have credits?
- You can still use the free trial credits
- Or upgrade to pay-as-you-go (requires credit card)

---

## 2. Google Cloud API Key (REQUIRED)

### Step-by-Step:

1. **Go to Google Cloud Console**
   - Visit [https://console.cloud.google.com](https://console.cloud.google.com)
   - Sign in with your Google account

2. **Create a New Project** (if you don't have one)
   - Click the project dropdown (top left, next to "Google Cloud")
   - Click "NEW PROJECT"
   - Name: "MyHealthPal"
   - Click "CREATE"

3. **Enable Required APIs**

   **Enable Cloud Vision API:**
   - Go to [https://console.cloud.google.com/apis/library/vision.googleapis.com](https://console.cloud.google.com/apis/library/vision.googleapis.com)
   - Click "ENABLE"

   **Enable Cloud Text-to-Speech API:**
   - Go to [https://console.cloud.google.com/apis/library/texttospeech.googleapis.com](https://console.cloud.google.com/apis/library/texttospeech.googleapis.com)
   - Click "ENABLE"

4. **Create API Key**
   - Go to [https://console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials)
   - Click "CREATE CREDENTIALS" → "API key"
   - Your API key will be created
   - Format: `AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`
   - Click "COPY" to copy the key

5. **Restrict the API Key (Optional but Recommended)**
   - Click on the key you just created
   - Under "API restrictions", select "Restrict key"
   - Select only:
     - Cloud Vision API
     - Cloud Text-to-Speech API
   - Click "SAVE"

### Pricing Note:
- **Vision API**: 1,000 requests/month FREE
- **Text-to-Speech**: 1 million characters/month FREE (WaveNet voices: 0-4M chars free)
- More than enough for your hackathon demo!

### Free Tier Limits:
- You get $300 free credits for 90 days as a new user
- Plus the permanent free tier for Vision & TTS APIs

---

## 3. Supabase Database Setup (FREE)

### Step-by-Step:

1. **Sign Up for Supabase**
   - Go to [https://supabase.com](https://supabase.com)
   - Click "Start your project"
   - Sign up with GitHub, Google, or email

2. **Create New Project**
   - Click "New project"
   - Organization: Select or create one
   - Project name: `myhealthpal`
   - Database password: **Create a strong password and save it!**
   - Region: Choose closest to you (e.g., "US West" or "US East")
   - Pricing plan: **Free** (2 projects free forever)
   - Click "Create new project"
   - Wait 1-2 minutes for project to initialize

3. **Get Connection String**

   Once your project is ready:
   - Click "Settings" (gear icon in left sidebar)
   - Click "Database"
   - Scroll to "Connection string"
   - Select "URI" tab
   - You'll see something like:
     ```
     postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxxxxxx.supabase.co:5432/postgres
     ```

   **IMPORTANT**: Replace `[YOUR-PASSWORD]` with the database password you created in step 2!

4. **Enable Connection Pooling (Optional but Recommended)**
   - In the same "Database" settings page
   - Scroll to "Connection pooling"
   - Copy the "Connection string" in "Transaction" mode
   - Use this for better performance

5. **Save Your Credentials**

   You'll need:
   - **Database URL**: `postgresql://postgres:YOUR_PASSWORD@db.xxx.supabase.co:5432/postgres`
   - **Username**: `postgres`
   - **Password**: (the one you created)

### Supabase Free Tier:
- 500 MB database space
- 1 GB file storage
- 2 GB bandwidth/month
- Unlimited API requests
- Perfect for demos and hackathons!

---

## 4. Configure Your Environment Files

Now that you have all your API keys and database credentials, let's configure your project:

### Backend (.env file)

```bash
cd /Users/martinbattu/Documents/MyHealthPal/MyHealthPal--Backend-main/my-health-pal
```

Create `.env` file with:

```properties
# Supabase Database
SPRING_DATASOURCE_URL=postgresql://postgres:YOUR_PASSWORD@db.xxx.supabase.co:5432/postgres
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=YOUR_DATABASE_PASSWORD

# OpenAI API Key
OPEN_AI_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Flask API (default is fine)
FLASK_API_URL=http://localhost:6000/predict

# Server Port
PORT=8080
```

### Frontend (.env.local file)

```bash
cd /Users/martinbattu/Documents/MyHealthPal/myhealthpal--frontend-main
```

Create `.env.local` file with:

```env
# Backend API URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

# Google Cloud API Key
GOOGLE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Flask AI (.env file - Optional)

The Flask API uses defaults which work fine. If you want to customize:

```bash
cd /Users/martinbattu/Documents/MyHealthPal/MyHealthPal_AI-main
```

Create `.env` file with:

```env
FLASK_PORT=6000
FLASK_HOST=0.0.0.0
FLASK_DEBUG=False
```

---

## 5. Verify Your Setup

### Check you have:

- ✅ OpenAI API Key (starts with `sk-proj-` or `sk-`)
- ✅ Google Cloud API Key (starts with `AIzaSy`)
- ✅ Supabase database URL
- ✅ All .env files created with your keys

### Security Reminder:

**NEVER commit your .env files to GitHub!**

The `.gitignore` files are already configured to ignore them, but double-check:
- `.env` files should be listed in `.gitignore`
- Only commit `.env.example` files (templates without real keys)

---

## Quick Reference

| Service | What it's for | Cost | Limits |
|---------|---------------|------|--------|
| **OpenAI GPT** | Medical advice AI | $5 free credits | ~2,500 chat interactions |
| **Google Vision** | Medicine label OCR | FREE | 1,000 requests/month |
| **Google TTS** | Voice responses | FREE | 1M chars/month |
| **Supabase** | PostgreSQL database | FREE | 500 MB database |

---

## Need Help?

If you get stuck:

1. **OpenAI Issues**: Check [https://platform.openai.com/docs](https://platform.openai.com/docs)
2. **Google Cloud Issues**: Check [https://cloud.google.com/docs](https://cloud.google.com/docs)
3. **Supabase Issues**: Check [https://supabase.com/docs](https://supabase.com/docs)

---

**Once you have all your API keys, let me know and I'll help you configure the environment files and start the services!**
