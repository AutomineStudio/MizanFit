# 🔐 Google OAuth Setup Guide

This guide will walk you through setting up Google Sign-In for your Meal Planner app.

## ⏱️ Estimated Time: 5-10 minutes

---

## 📝 Step-by-Step Instructions

### Step 1: Access Google Cloud Console

1. Open your browser and go to: **[https://console.cloud.google.com/](https://console.cloud.google.com/)**
2. Sign in with your Google account (use any Google/Gmail account)

---

### Step 2: Create a New Project

1. Look at the top of the page - you'll see a **project dropdown** (next to "Google Cloud")
2. Click on it, then click **"NEW PROJECT"** button (top right of the popup)
3. Fill in the details:
   - **Project name**: `Meal-Planner-App` (or any name you like)
   - **Organization**: Leave as default
4. Click **"CREATE"**
5. Wait 10-30 seconds for the project to be created
6. You'll get a notification - click on it, or use the project dropdown to **select your new project**

---

### Step 3: Enable the Required API

1. In the left sidebar, click on **"APIs & Services"**
2. Click on **"Library"**
3. In the search bar, type: `Google+ API` or `Google Identity`
4. Click on **"Google+ API"** from the results
5. Click the blue **"ENABLE"** button
6. Wait a few seconds for it to enable

---

### Step 4: Configure OAuth Consent Screen

This is the screen users see when they click "Sign in with Google"

1. In the left sidebar, go to **"APIs & Services"** → **"OAuth consent screen"**
2. Select **"External"** (unless you have a Google Workspace account, then choose Internal)
3. Click **"CREATE"**

**Fill in the form:**

**App Information:**
- **App name**: `Meal Planner`
- **User support email**: Select your email from dropdown
- **App logo**: (Optional - skip for now)

**App Domain:** (Optional - skip for now)

**Developer contact information:**
- **Email addresses**: Enter your email

4. Click **"SAVE AND CONTINUE"** at the bottom

**Scopes Page:**
5. Click **"SAVE AND CONTINUE"** (default scopes are fine)

**Test Users Page:**
6. Click **"+ ADD USERS"**
7. Add your email address (so you can test the login)
8. Click **"ADD"**
9. Click **"SAVE AND CONTINUE"**

**Summary Page:**
10. Click **"BACK TO DASHBOARD"**

---

### Step 5: Create OAuth Client ID (Most Important!)

1. In the left sidebar, go to **"APIs & Services"** → **"Credentials"**
2. At the top, click **"+ CREATE CREDENTIALS"**
3. Select **"OAuth client ID"** from the dropdown

**Configure the OAuth client:**

4. **Application type**: Select **"Web application"**
5. **Name**: `Meal Planner Web Client` (or any name)

6. **Authorized JavaScript origins** - Click **"+ ADD URI"** and add:
   ```
   http://localhost:8080
   ```
   
   💡 *If you plan to deploy this online later, also add your production URL like:*
   ```
   https://yourdomain.com
   ```

7. **Authorized redirect URIs**: Leave empty (not needed for Google Sign-In button)

8. Click **"CREATE"** button at the bottom

---

### Step 6: Copy Your Client ID

1. A popup will appear titled **"OAuth client created"**
2. You'll see two items:
   - **Your Client ID** - This is what you need!
   - Your Client Secret - Not needed for frontend auth

3. **Copy the Client ID** - it looks like:
   ```
   123456789012-abcdefghijklmnop.apps.googleusercontent.com
   ```

4. Click **"OK"** to close the popup

💡 *You can always find this later in the Credentials page!*

---

### Step 7: Add Client ID to Your Project

1. Open your project folder: `meal planner web version 2`
2. Open the file: **`script.js`**
3. Look for line 16 (at the top of the file):
   ```javascript
   const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
   ```

4. **Replace the entire string** between the quotes with your actual Client ID:
   ```javascript
   const GOOGLE_CLIENT_ID = '123456789012-abcdefghijklmnop.apps.googleusercontent.com';
   ```

5. **Save the file** (Cmd+S on Mac, Ctrl+S on Windows)

---

### Step 8: Test Your Setup

1. Open Terminal/Command Prompt
2. Navigate to your project folder:
   ```bash
   cd "/Users/benzikisamine/Documents/meal planner web version 2"
   ```

3. Install dependencies (first time only):
   ```bash
   npm install
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Your browser should open automatically to `http://localhost:8080`
6. Click the **"Continue with Google"** button
7. You should see a Google Sign-In popup!

---

## ✅ Verification Checklist

- [ ] Created a project in Google Cloud Console
- [ ] Enabled Google+ API
- [ ] Configured OAuth consent screen
- [ ] Created OAuth client ID (Web application type)
- [ ] Added `http://localhost:8080` to Authorized JavaScript origins
- [ ] Copied the Client ID
- [ ] Pasted Client ID into `script.js` line 16
- [ ] Saved the file
- [ ] Tested the login

---

## 🐛 Troubleshooting

### Error: "Invalid Client ID"
- Make sure you copied the entire Client ID (should end with `.apps.googleusercontent.com`)
- Check for extra spaces before or after the ID
- Make sure you saved the `script.js` file after editing

### Error: "Origin not allowed"
- Go back to Google Cloud Console → Credentials
- Click on your OAuth client ID
- Make sure `http://localhost:8080` is listed in "Authorized JavaScript origins"
- Try using `http://127.0.0.1:8080` instead

### Google Sign-In button doesn't work
- Open browser console (F12) to see error messages
- Make sure you're running the app on `localhost:8080` (not just opening the HTML file)
- Check that the Google API script is loading (look for errors in console)

### "This app isn't verified" warning
- This is normal for apps in development
- Click "Advanced" → "Go to [Your App Name] (unsafe)" to continue testing
- To remove this warning, you need to verify your app with Google (only needed for production)

---

## 📱 Adding More URLs (Production Deployment)

When you deploy your app online, you'll need to add your production URL:

1. Go to Google Cloud Console → Credentials
2. Click on your OAuth client ID
3. Under "Authorized JavaScript origins", click "ADD URI"
4. Add your production URL (e.g., `https://meal-planner.com`)
5. Click "SAVE"

---

## 🔒 Security Notes

- **Never commit your Client ID to public repositories** (though it's relatively safe as it's client-side)
- **Keep your Client Secret private** (we don't use it in this frontend-only setup)
- **Use HTTPS in production** (required by Google for OAuth)
- **Validate tokens on your backend** when you add server-side authentication

---

## 📚 Additional Resources

- [Google Sign-In Documentation](https://developers.google.com/identity/gsi/web/guides/overview)
- [OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)
- [Google Cloud Console](https://console.cloud.google.com/)

---

## 💬 Need Help?

If you're stuck, check the browser console (press F12) for error messages. Most issues are related to:
1. Incorrect Client ID format
2. Missing authorized origins
3. Not running on localhost:8080

Good luck! 🚀

