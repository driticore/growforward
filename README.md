# Grow Forward

A mobile-first self-improvement app designed for South Africans with limited income, data, and older smartphones.

## Features

- **3 Pillars of Growth**: Life Skills, Mental Strength, Learning to Earn
- **Interactive Lessons**: Short, practical content with real South African examples
- **Audio Support**: Browser text-to-speech (no data costs)
- **Progress Tracking**: Visual completion status per pillar
- **Multi-language Support**: English, isiZulu, isiXhosa, Afrikaans
- **User Authentication**: Email/password, Google, and Apple Sign In
- **Admin Dashboard**: Manage users, view statistics, manage lessons
- **South African Helplines**: Quick access to support services
- **Warm African Design**: Terracotta, forest green, and golden accents

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Default Admin Account

- **Email**: admin@growforward.co.za
- **Password**: admin123

## Project Structure

```
src/
  ├── components/     # Reusable UI components
  ├── pages/         # Page components
  ├── context/       # React contexts (Auth, Language)
  ├── data/          # Lesson content and data
  ├── utils/         # Utility functions (progress, translations)
  └── App.jsx        # Main app component
```

## Design Principles

- **Mobile-first**: Optimized for small screens and touch interactions
- **Lightweight**: Minimal dependencies for faster loading
- **Accessible**: High contrast, readable typography
- **Respectful**: Practical, realistic content (no motivational fluff)
- **Contextual**: South African examples and scenarios

## OAuth Setup (Production)

To enable Google and Apple authentication in production:

1. **Google OAuth**:
   - Create a project in [Google Cloud Console](https://console.cloud.google.com)
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add your domain to authorized origins

2. **Apple Sign In**:
   - Configure in [Apple Developer Portal](https://developer.apple.com)
   - Set up Service ID
   - Configure return URLs

Update `src/context/AuthContext.jsx` with your OAuth credentials.

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop dist folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Follow GitHub Pages deployment guide
```

## Environment Variables

Create a `.env` file for production:

```
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_APPLE_CLIENT_ID=your_apple_client_id
```

## License

MIT

## Support

For support, email support@growforward.co.za or visit the Help & Support page in the app.
