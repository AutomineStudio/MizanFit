// ============================================
// GOOGLE OAUTH CONFIGURATION
// ============================================
// TO SET UP:
// 1. Go to https://console.cloud.google.com/
// 2. Create a project (or select existing)
// 3. Enable Google+ API
// 4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
// 5. Choose "Web application"
// 6. Add "http://localhost:8080" to Authorized JavaScript origins
// 7. Copy your Client ID and paste it below (replace the entire string)
//
// Your Client ID should look like: 123456789-abcdefg.apps.googleusercontent.com
// ============================================

const GOOGLE_CLIENT_ID = '686642224051-fgfte0rebtsvbsfvvou8t43vfrbqgo7m.apps.googleusercontent.com';

// Initialize Google Sign-In
function initGoogleSignIn() {
    if (window.google) {
        try {
            google.accounts.id.initialize({
                client_id: GOOGLE_CLIENT_ID,
                callback: handleGoogleSignIn
            });
            console.log('Google Sign-In initialized successfully');
        } catch (error) {
            console.error('Failed to initialize Google Sign-In:', error);
            showError('Failed to initialize Google Sign-In. Check console for details.');
        }
    }
}

// Handle Google Sign-In
async function handleGoogleSignIn(response) {
    try {
        const credential = response.credential;
        const payload = parseJwt(credential);
        
        console.log('Google Sign-In successful:', {
            email: payload.email,
            name: payload.name,
            picture: payload.picture
        });

        // Show loading state
        showLoading();

        // Here you would send the credential to your backend for verification
        // For now, we'll simulate a successful login
        await simulateApiCall();

        // Store user information
        const userData = {
            name: payload.name,
            email: payload.email,
            picture: payload.picture,
            loginMethod: 'google'
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('authToken', 'google_' + Math.random().toString(36).substr(2, 9));

        // Redirect to dashboard or main app
        window.location.href = '/dashboard.html';
    } catch (error) {
        console.error('Google Sign-In error:', error);
        showError('Failed to sign in with Google. Please try again.');
        hideLoading();
    }
}

// Parse JWT token
function parseJwt(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
}

// Handle Email/Password Login
async function handleEmailLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    // Validate inputs
    if (!validateEmail(email)) {
        showError('Please enter a valid email address.');
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters long.');
        return;
    }

    try {
        showLoading();

        // Here you would send credentials to your backend API
        // For now, we'll simulate an API call
        const response = await simulateEmailLogin(email, password);

        if (response.success) {
            // Extract name from email (use part before @)
            const userName = email.split('@')[0].replace(/[._-]/g, ' ');
            const capitalizedName = userName.charAt(0).toUpperCase() + userName.slice(1);

            // Store user information
            const userData = {
                name: capitalizedName,
                email: email,
                picture: null,
                loginMethod: 'email'
            };

            // Store authentication token and user data if remember me is checked
            if (remember) {
                localStorage.setItem('authToken', response.token);
                localStorage.setItem('userData', JSON.stringify(userData));
            } else {
                sessionStorage.setItem('authToken', response.token);
                sessionStorage.setItem('userData', JSON.stringify(userData));
            }

            console.log('Email login successful:', email);
            
            // Redirect to dashboard or main app
            window.location.href = '/dashboard.html';
        } else {
            showError(response.message || 'Invalid email or password.');
            hideLoading();
        }
    } catch (error) {
        console.error('Login error:', error);
        showError('An error occurred. Please try again.');
        hideLoading();
    }
}

// Validate email format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simulate email login API call
async function simulateEmailLogin(email, password) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // For demo purposes, accept any email/password combination
    // In production, this would be a real API call to your backend
    return {
        success: true,
        token: 'demo_token_' + Math.random().toString(36).substr(2, 9),
        message: 'Login successful'
    };
}

// Simulate API call
async function simulateApiCall() {
    return new Promise(resolve => setTimeout(resolve, 1000));
}

// Show loading state
function showLoading() {
    const submitBtn = document.querySelector('.submit-btn');
    const googleBtn = document.querySelector('.google-btn');
    
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
    }
    
    if (googleBtn) {
        googleBtn.disabled = true;
    }
}

// Hide loading state
function hideLoading() {
    const submitBtn = document.querySelector('.submit-btn');
    const googleBtn = document.querySelector('.google-btn');
    
    if (submitBtn) {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
    }
    
    if (googleBtn) {
        googleBtn.disabled = false;
    }
}

// Show error message
function showError(message) {
    // Remove existing error if present
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        padding: 12px 16px;
        background: #fee2e2;
        color: #991b1b;
        border-radius: 8px;
        font-size: 14px;
        margin-bottom: 16px;
        animation: slideIn 0.3s ease;
    `;

    // Insert error message at the top of the form
    const form = document.getElementById('emailLoginForm');
    form.insertBefore(errorDiv, form.firstChild);

    // Remove error after 5 seconds
    setTimeout(() => {
        errorDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => errorDiv.remove(), 300);
    }, 5000);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Google Sign-In when the API is loaded
    if (window.google) {
        initGoogleSignIn();
    } else {
        // Wait for Google API to load
        window.onload = function() {
            initGoogleSignIn();
        };
    }

    // Email login form submission
    const emailForm = document.getElementById('emailLoginForm');
    if (emailForm) {
        emailForm.addEventListener('submit', handleEmailLogin);
    }

    // Google Sign-In button click
    const googleBtn = document.getElementById('googleSignIn');
    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            if (!window.google || !window.google.accounts) {
                showError('Google Sign-In is not available. Please refresh the page and try again.');
                return;
            }

            try {
                google.accounts.id.prompt((notification) => {
                    if (notification.isNotDisplayed()) {
                        const reason = notification.getNotDisplayedReason();
                        console.error('Google Sign-In not displayed:', reason);
                        
                        let errorMessage = 'Google Sign-In failed. ';
                        if (reason === 'suppressed_by_user') {
                            errorMessage += 'You previously dismissed the sign-in. Try clearing cookies or use incognito mode.';
                        } else if (reason === 'unregistered_origin') {
                            errorMessage += 'This website is not authorized. Please check Google Cloud Console configuration.';
                        } else {
                            errorMessage += `Reason: ${reason}. See debug.html for troubleshooting.`;
                        }
                        
                        showError(errorMessage);
                    } else if (notification.isSkippedMoment()) {
                        console.log('User skipped Google Sign-In');
                    }
                });
            } catch (error) {
                console.error('Google Sign-In error:', error);
                showError('Error initiating Google Sign-In: ' + error.message);
            }
        });
    }

    // Sign up link (placeholder)
    const signupLink = document.getElementById('signupLink');
    if (signupLink) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Sign up functionality would redirect to registration page');
            // In production: window.location.href = '/signup.html';
        });
    }

    // Check if user is already logged in
    const authToken = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (authToken) {
        console.log('User already authenticated, redirecting...');
        // Uncomment in production:
        // window.location.href = '/dashboard.html';
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(style);

