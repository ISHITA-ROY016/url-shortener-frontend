# URL Shortener Frontend (Vite + React)

A sleek, dark-themed minimal UI for the URL Shortener backend built with Spring Boot.

## ⚡ Built with Vite

This project uses **Vite** for lightning-fast development and optimized production builds!

## Features

- 🔐 User Authentication (Login/Signup)
- 🔗 URL Shortening
- 📋 Copy to Clipboard
- 📊 Analytics Dashboard with Charts
- 📈 Time Series Click Tracking (Daily/Weekly/Monthly)
- 📱 Responsive Design
- 🌙 Dark Theme
- ⚡ Vite-powered instant HMR

## Tech Stack

- **Vite** - Next generation frontend tooling
- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Recharts** - Beautiful charts for analytics
- **CSS3** - Minimal dark theme styling

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn or pnpm
- Backend server running on `http://localhost:8080`

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Start Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The app will open at `http://localhost:3000` with **instant hot module replacement (HMR)**!

### 3. Build for Production
```bash
npm run build
# or
yarn build
# or
pnpm build
```

### 4. Preview Production Build
```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

## Project Structure

```
url-shortener-frontend/
├── index.html              # Entry HTML (Vite uses this as entry point)
├── vite.config.js          # Vite configuration
├── src/
│   ├── components/         # Reusable components
│   │   └── Navbar.jsx
│   ├── pages/             # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── MyUrls.jsx
│   │   └── Analytics.jsx
│   ├── services/          # API services
│   │   └── api.js
│   ├── App.jsx            # Main app component
│   ├── App.css            # Main styles
│   ├── main.jsx           # Vite entry point
│   └── index.css          # Global styles
├── package.json
└── README.md
```

## API Endpoints Used

### Authentication
- `POST /auth/signup` - Create new account
- `POST /auth/login` - Login

### URL Management
- `POST /shorten` - Shorten a URL
- `GET /my-urls` - Get all user's URLs
- `GET /analytics/{shortCode}` - Get analytics for a URL
- `GET /analytics/{shortCode}/timeseries?interval={DAILY|WEEKLY|MONTHLY}` - Get time series data

## Configuration

### Backend URL
If your backend runs on a different port, update `API_BASE_URL` in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:YOUR_PORT';
```

### Vite Server Port
To change the dev server port, edit `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3000, // Change this
  }
})
```

## Why Vite?

- ⚡ **Lightning Fast HMR** - Instant feedback while coding
- 🛠️ **Optimized Build** - Smaller bundle sizes with tree-shaking
- 📦 **Zero Config** - Works out of the box
- 🔥 **Modern** - Native ES modules support
- 🎯 **Better DX** - Faster than Create React App

## Usage

1. **Sign Up / Login**: Create an account or login
2. **Shorten URL**: Enter a long URL and click "Shorten"
3. **Copy Link**: Click the copy button to copy the shortened URL
4. **View URLs**: Go to "My URLs" to see all your shortened links
5. **Analytics**: Click the 📊 icon to view detailed analytics and click trends

## Features Overview

### Dashboard
- Quick URL shortening
- Copy shortened URLs to clipboard
- View expiration dates

### My URLs
- List all shortened URLs
- Quick copy buttons
- Click count display
- Link to analytics
- Status badges (Active/Expired)

### Analytics
- Total clicks
- URL status
- Creation and expiration dates
- Interactive time series charts
- Daily, Weekly, and Monthly views

## Styling

The app uses a minimal dark theme with:
- Primary background: `#0a0a0a`
- Secondary background: `#1a1a1a`
- Accent color: `#3b82f6` (Blue)
- Success color: `#10b981` (Green)
- Error color: `#ef4444` (Red)

## Development Tips

- **Hot Module Replacement**: Changes appear instantly without full page reload
- **Component Debugging**: React DevTools work seamlessly
- **Fast Refresh**: Preserves component state during edits
- **Import Analysis**: Vite only transforms imported modules

## Build Optimization

Vite automatically:
- Code splits by route
- Optimizes images and assets
- Generates source maps
- Tree-shakes unused code
- Minifies production build

## Troubleshooting

**Backend Connection Issues:**
- Make sure backend is running on `http://localhost:8080`
- Check CORS is enabled in your Spring Boot config

**Port Already in Use:**
- Change port in `vite.config.js`

**Slow Initial Load:**
- Run `npm run build` and `npm run preview` to test production build

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT

---

Built with ❤️ using Vite + React + Recharts
