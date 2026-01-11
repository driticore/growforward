# Deployment Guide - Grow Forward

## Quick Deploy Checklist

✅ All features implemented
✅ Admin dashboard with lesson management
✅ Google & Apple OAuth (demo mode - needs production setup)
✅ Multi-language support (English, Zulu, Xhosa, Afrikaans)
✅ South African helplines
✅ Progress tracking
✅ Audio player
✅ Production build optimized

## Build for Production

```bash
npm install
npm run build
```

The `dist` folder contains your production-ready app.

## Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow prompts to link your project

## Deploy to Netlify

1. Build the app:
```bash
npm run build
```

2. Go to [Netlify](https://app.netlify.com)
3. Drag and drop the `dist` folder
4. Your app is live!

## Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
"deploy": "npm run build && gh-pages -d dist"
```

3. Deploy:
```bash
npm run deploy
```

## Environment Variables (Production)

For production OAuth, create these environment variables:

- `VITE_GOOGLE_CLIENT_ID` - Your Google OAuth client ID
- `VITE_APPLE_CLIENT_ID` - Your Apple Sign In client ID

## Default Admin Access

- Email: `admin@growforward.co.za`
- Password: `admin123`

**⚠️ IMPORTANT**: Change the admin password in production!

## Post-Deployment

1. Update donation link in `src/pages/Home.jsx` (line 113)
2. Configure OAuth providers with your production URLs
3. Set up analytics (optional)
4. Test all features on production URL
5. Update meta tags in `index.html` for SEO

## Support

The app is ready to ship! All core features are implemented and working.

