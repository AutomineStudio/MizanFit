# ⚡ Quick Start - Google OAuth Setup

## 🎯 What You Need

1. A Google account
2. 5-10 minutes
3. Internet connection

---

## 🚀 Quick Setup (TL;DR)

```bash
# 1. Go to Google Cloud Console
https://console.cloud.google.com/

# 2. Create Project → Enable Google+ API

# 3. APIs & Services → OAuth Consent Screen
   → External → Fill in app name and email → Save

# 4. APIs & Services → Credentials → Create OAuth Client ID
   → Web Application
   → Add: http://localhost:8080
   → Copy the Client ID

# 5. Edit script.js (line 16)
const GOOGLE_CLIENT_ID = 'PASTE-YOUR-CLIENT-ID-HERE';

# 6. Run the app
npm install
npm start
```

---

## 📍 Where to Paste Client ID

Open: `script.js`

**BEFORE:**
```javascript
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
```

**AFTER:**
```javascript
const GOOGLE_CLIENT_ID = '123456789012-abc123.apps.googleusercontent.com';
```
*(Use your actual Client ID from Google)*

---

## ✅ Client ID Format Check

Your Client ID should:
- ✅ Be around 60-80 characters long
- ✅ End with `.apps.googleusercontent.com`
- ✅ Have numbers and letters
- ✅ Look like: `123456789012-abc123def456.apps.googleusercontent.com`

❌ Should NOT be:
- `YOUR_GOOGLE_CLIENT_ID` (not replaced)
- Have spaces at the beginning or end
- Be missing `.apps.googleusercontent.com`

---

## 🧪 Test It

1. Run: `npm start`
2. Browser opens to `http://localhost:8080`
3. Click "Continue with Google"
4. See Google sign-in popup ✅

---

## 🆘 Common Issues

| Problem | Solution |
|---------|----------|
| "Invalid Client ID" | Check you copied the entire ID |
| "Origin not allowed" | Add `http://localhost:8080` in Google Console |
| Button doesn't work | Make sure you're on localhost:8080, not file:// |
| "App not verified" warning | Normal for testing - click "Advanced" → Continue |

---

## 📖 Need More Details?

See: `GOOGLE_SETUP_GUIDE.md` for step-by-step instructions with screenshots descriptions.

---

## 🎉 Done!

Once setup is complete, your login page will have full Google authentication! 

The email/password login works out of the box (currently simulated - connect to your backend for real auth).

