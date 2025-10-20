# Meal Planner - Login Page

A modern, minimalist, and responsive login page for a calorie counting and meal planner web application. Features Google OAuth and email/password authentication.

## Features

- **Dual Authentication Methods**
  - Google Sign-In (OAuth 2.0)
  - Email/Password login
  
- **Minimalist Design**
  - Clean and modern UI
  - Smooth animations and transitions
  - Beautiful background decorations
  
- **Fully Responsive**
  - Works seamlessly on desktop, tablet, and mobile devices
  - Optimized layouts for different screen sizes
  
- **User-Friendly**
  - Form validation
  - Error handling
  - Loading states
  - Remember me functionality
  - Forgot password link

## Setup Instructions

### 1. Google API Configuration

To enable Google Sign-In, you need to set up Google OAuth:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth client ID**
5. Configure the OAuth consent screen
6. Choose **Web application** as the application type
7. Add authorized JavaScript origins:
   - `http://localhost:8080`
   - Your production domain (e.g., `https://yourdomain.com`)
8. Add authorized redirect URIs (if needed)
9. Copy your **Client ID**
10. Open `script.js` and replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID:
    ```javascript
    const GOOGLE_CLIENT_ID = 'your-actual-client-id.apps.googleusercontent.com';
    ```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Application

#### Option 1: Using http-server
```bash
npm start
```

#### Option 2: Using live-server (with auto-reload)
```bash
npm run dev
```

#### Option 3: Using Python (no installation needed)
```bash
# Python 3
python3 -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

The application will open in your default browser at `http://localhost:8080`

## File Structure

```
meal-planner-web-version-2/
├── index.html          # Main login page
├── styles.css          # All styling and responsive design
├── script.js           # Authentication logic and event handlers
├── package.json        # Project dependencies and scripts
└── README.md           # This file
```

## Usage

### Email Login
1. Enter your email address
2. Enter your password
3. Optionally check "Remember me" to stay logged in
4. Click "Sign In"

### Google Login
1. Click "Continue with Google"
2. Select your Google account
3. Authorize the application
4. You'll be redirected to the dashboard

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;      /* Main brand color */
    --primary-hover: #1d4ed8;      /* Hover state */
    --text-primary: #1f2937;       /* Main text color */
    --text-secondary: #6b7280;     /* Secondary text */
    --border-color: #e5e7eb;       /* Borders */
    --background: #f9fafb;         /* Page background */
}
```

### Backend Integration

The current implementation uses simulated API calls. To connect to a real backend:

1. **Email Login**: Update the `simulateEmailLogin()` function in `script.js`:
```javascript
async function simulateEmailLogin(email, password) {
    const response = await fetch('YOUR_API_ENDPOINT/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });
    return await response.json();
}
```

2. **Google Sign-In**: Update the `handleGoogleSignIn()` function to send the credential to your backend:
```javascript
async function handleGoogleSignIn(response) {
    const credential = response.credential;
    
    // Send to your backend for verification
    const result = await fetch('YOUR_API_ENDPOINT/auth/google', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ credential }),
    });
    
    // Handle response...
}
```

## Security Notes

⚠️ **Important**: This is a frontend-only implementation. For production use:

1. Never store sensitive data in localStorage/sessionStorage without encryption
2. Implement proper backend authentication and authorization
3. Use HTTPS in production
4. Validate and sanitize all user inputs on the backend
5. Implement CSRF protection
6. Set up proper session management
7. Add rate limiting to prevent brute force attacks
8. Use secure, httpOnly cookies for authentication tokens

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Next Steps

After the login page is working, you can build:

1. **Dashboard** - Main app interface
2. **Meal Planning** - Plan daily/weekly meals
3. **Calorie Tracking** - Log food intake and track calories
4. **Recipe Database** - Browse and save recipes
5. **Progress Charts** - Visualize nutrition data
6. **User Profile** - Manage account settings

## License

MIT License - feel free to use this in your projects!

## Support

For issues or questions, please open an issue in the repository.

