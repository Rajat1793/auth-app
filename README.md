# FreeAPI Auth App

A minimal authentication app built with vanilla JavaScript and Tailwind CSS, using the [FreeAPI](https://freeapi.app) authentication endpoints.

## Features

- Register, Login, Logout
- View current user profile
- Bearer token auth (stored in `sessionStorage`)
- Loading states and toast notifications
- Responsive UI with papaya-orange theme

## Tech Stack

- HTML + Tailwind CSS (CDN)
- Vanilla JavaScript (no build step)
- FreeAPI — `https://api.freeapi.app/api/v1/users`

## Project Structure

```
auth-app/
├── index.html   # UI markup
├── app.js       # All logic
└── README.md
```

## Run Locally

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx serve .
```

Then open `http://localhost:8000`.

## Deploy to Render

This is a **static site** — no server or build command needed.

1. Push this folder to a GitHub repository
2. Go to [render.com](https://render.com) → **New → Static Site**
3. Connect your GitHub repo
4. Set the following:

| Setting | Value |
|---|---|
| **Branch** | `main` |
| **Root Directory** | *(leave blank)* |
| **Build Command** | *(leave blank)* |
| **Publish Directory** | `.` |

5. Click **Deploy** — Render will give you a live URL like `https://your-app.onrender.com`

> **Note:** The FreeAPI base URL is hardcoded as `https://api.freeapi.app/api/v1/users` in `app.js`. No environment variables are needed.

## API Endpoints Used

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/register` | Create account |
| `POST` | `/login` | Login + get access token |
| `POST` | `/logout` | Logout (best-effort) |
| `GET` | `/current-user` | Fetch logged-in user profile |


3. Open your browser and go to:
```
http://localhost:8000
```

## Project Structure

```
auth-app/
├── index.html      # Main HTML file with form and dashboard UI
├── app.js          # JavaScript logic for authentication flows
└── README.md       # This file
```

## How to Use

### 1. **Register a New Account**
- Click "Register" on the login page
- Fill in your username, email, password, and select a role (User/Admin/Moderator)
- Click "Register" button
- After successful registration, you'll be redirected to login

### 2. **Login**
- Enter your username and password
- Click "Login" button
- You'll be redirected to the dashboard on success

### 3. **View Your Profile**
- After login, you'll see your profile information displayed
- Click "Refresh Profile" to fetch the latest user data

### 4. **Logout**
- Click the red "Logout" button
- You'll be redirected to the login page

## API Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/v1/users/register` | Register a new user |
| POST | `/api/v1/users/login` | Login user |
| POST | `/api/v1/users/logout` | Logout user |
| GET | `/api/v1/users/current-user` | Get current user data |

**Base URL:** `https://api.freeapi.app`

## Key Features Explained

### Session Management
- The app uses HTTP-only cookies (managed by the browser) to maintain authentication
- The `credentials: 'include'` option in fetch requests ensures cookies are sent with each request
- If you refresh the page while logged in, the app automatically checks if you have an active session

### Loading States
- During API requests, buttons show a spinning loader and become disabled
- This provides visual feedback to users that their action is being processed

### Error Handling
- API errors are caught and displayed in user-friendly messages
- Form validation prevents empty submissions
- Email format is validated before registration

### Responsive Design
- The app is fully responsive and works on mobile, tablet, and desktop
- Uses Tailwind CSS for clean, modern styling
- Gradient background and card-based layout for visual appeal

## Test Credentials

Feel free to create your own accounts, but here's an example to test:

```
Username: testuser123
Email: test@example.com
Password: Test@123
Role: User
```

## Troubleshooting

### "Login failed" error
- Check that your username and password are correct
- Make sure you've registered the account first

### "CORS error" or "Network error"
- Ensure you're accessing the app through a local server (not `file://` protocol)
- Check your internet connection
- The FreeAPI service might be temporarily unavailable

### Not staying logged in after refresh
- Clear your browser cache/cookies and try again
- Some browsers block third-party cookies - check your privacy settings

## Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Security Notes

- **Passwords are sent over HTTPS** to the FreeAPI server
- **Session tokens are stored as HTTP-only cookies** (inaccessible to JavaScript for security)
- **No sensitive data is stored in localStorage**
- Always use strong, unique passwords in production applications

## What You're Learning

This project demonstrates:
1. **Fetch API** - Making HTTP requests from JavaScript
2. **Authentication Flows** - Complete auth cycle with register/login/logout
3. **Session Management** - Using cookies for persistent login
4. **Form Handling** - Validating and submitting form data
5. **UI State Management** - Showing/hiding different sections based on auth state
6. **Error Handling** - Gracefully handling and displaying errors
7. **User Experience** - Loading states, messages, and responsive design

