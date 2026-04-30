# 🚀 10FX Trading Academy Chatbot — Complete Setup Guide

> **For the newbie developer:** Follow every step in order. Don't skip ahead!

---

## 📁 PART 1: Project Structure

After unzipping/copying the project files, your folder should look exactly like this:

```
10fx-chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts        ← Secure Gemini API handler
│   ├── globals.css             ← All custom styles
│   ├── layout.tsx              ← Root HTML wrapper
│   └── page.tsx                ← Main chat UI
├── public/
│   └── logo.png                ← ⚠️ YOU MUST ADD THIS FILE
├── .env.local.example          ← Template for your API key
├── .gitignore                  ← Prevents secrets from being uploaded
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

### ⚠️ CRITICAL: Add Your Logo
Copy your `logo.png` file (from the uploaded image) into the `/public` folder.
The file must be named exactly: `logo.png`

---

## 🔑 PART 2: Get Your Gemini API Key

1. Go to **[Google AI Studio](https://aistudio.google.com/app/apikey)**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Select any project (or create a new one)
5. **Copy** the key — it looks like: `AIzaSy...`

---

## 💻 PART 3: Local Development Setup

### Step 1 — Install Node.js (if you haven't already)
Download from: **[nodejs.org](https://nodejs.org)** — get the **LTS version**.

Verify it's installed:
```bash
node --version
# Should show: v18.x.x or higher

npm --version
# Should show: 9.x.x or higher
```

### Step 2 — Open Terminal in Your Project Folder
```bash
# Navigate to your project
cd path/to/10fx-chatbot

# Example on Mac/Linux:
cd ~/Desktop/10fx-chatbot

# Example on Windows:
cd C:\Users\YourName\Desktop\10fx-chatbot
```

### Step 3 — Install Dependencies
```bash
npm install
```
⏳ This takes 1-2 minutes. Wait for it to finish.

### Step 4 — Create Your Environment File
```bash
# Mac/Linux:
cp .env.local.example .env.local

# Windows:
copy .env.local.example .env.local
```

### Step 5 — Add Your API Key
Open `.env.local` in any text editor (VS Code, Notepad, etc.) and replace the placeholder:

```
# BEFORE:
GEMINI_API_KEY=your_gemini_api_key_here

# AFTER (example):
GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Save the file.

### Step 6 — Run the Development Server
```bash
npm run dev
```

You should see:
```
▲ Next.js 14.x.x
- Local:   http://localhost:3000
```

### Step 7 — Open in Browser
Go to **[http://localhost:3000](http://localhost:3000)**

🎉 Your 10FX chatbot is now running locally!

---

## ☁️ PART 4: Deploy to Vercel

### Step 1 — Push Your Code to GitHub

First, create a new repository on **[github.com](https://github.com)** (make it **Private** to protect your code structure).

```bash
# Initialize git (first time only)
git init
git add .
git commit -m "Initial commit: 10FX Trading Academy chatbot"

# Connect to GitHub (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/10fx-chatbot.git
git branch -M main
git push -u origin main
```

> ✅ `.gitignore` already protects `.env.local` — your API key will NOT be uploaded.

### Step 2 — Import to Vercel

1. Go to **[vercel.com](https://vercel.com)** and sign up/log in (free tier works!)
2. Click **"Add New... → Project"**
3. Click **"Import Git Repository"** and select your `10fx-chatbot` repo
4. Vercel will auto-detect it as a Next.js project

### Step 3 — Add Your Environment Variable in Vercel

**This is the most important step for deployment!**

Before clicking "Deploy":
1. Scroll down to the **"Environment Variables"** section
2. Add the following:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** `AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx` (your actual key)
3. Click **"Add"**

### Step 4 — Deploy!
Click the **"Deploy"** button.

⏳ Wait ~2 minutes for Vercel to build your project.

### Step 5 — Access Your Live Site
Vercel will give you a URL like:
```
https://10fx-chatbot-yourname.vercel.app
```

Your 10FX AI chatbot is now **live on the internet!** 🚀

---

## 🔧 PART 5: Customisation Tips

### Update the STM Strategy Details
The bot's knowledge is defined in `app/api/chat/route.ts` in the `SYSTEM_INSTRUCTION` constant.

To add real details about your strategies, edit the section under `## WHAT YOU CAN DISCUSS` — replace the placeholder descriptions with your actual course content.

### Change the Suggested Prompts
In `app/page.tsx`, find the `SUGGESTED_PROMPTS` array and update the questions:

```typescript
const SUGGESTED_PROMPTS = [
  "Your custom question 1",
  "Your custom question 2",
  "Your custom question 3",
  "Your custom question 4",
];
```

### Update the Footer
In `app/page.tsx`, find the footer section near the bottom and update the text/year.

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| `Module not found` error | Run `npm install` again |
| "API key not configured" in chat | Check your `.env.local` file exists and has the right key |
| Logo not showing | Make sure `logo.png` is in the `/public` folder |
| Works locally but not on Vercel | Add `GEMINI_API_KEY` to Vercel Environment Variables |
| Port 3000 already in use | Run `npm run dev -- -p 3001` to use port 3001 |

---

## ✅ Quick Checklist

- [ ] `logo.png` copied to `/public` folder
- [ ] `npm install` completed without errors
- [ ] `.env.local` created with your real Gemini API key
- [ ] `npm run dev` runs and site loads at `localhost:3000`
- [ ] Chat works locally
- [ ] Code pushed to private GitHub repo
- [ ] `GEMINI_API_KEY` added to Vercel environment variables
- [ ] Deployed to Vercel and tested live URL

---

*Built for 10FX Trading Academy — all rights reserved.*
