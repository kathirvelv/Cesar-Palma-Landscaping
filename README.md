# Cesar Palma Landscaping — Knightdale & East Wake County, NC

Multi-page responsive React + Vite website for **Cesar Palma Landscaping** (Elite Sod Installation & Irrigation Systems).

## Pages & Features
- **Home (`/`)**: Hero banner with instant click-to-call `(984) 356-0341` and click-to-SMS CTAs, interactive Before & After preview, 3-step Square-Footage Estimator, Irrigation services overview, and NC Climate Grass Comparison.
- **Services (`/services`)**: 4-stage full-yard turf installation process, custom irrigation zone mapping, and winterization / spring startup backflow protocols.
- **Before & After (`/gallery`)**: Interactive drag-to-compare slider, side-by-side, and stacked views for Full Yard Turf, Clay Soil Excavation, and Irrigation Trench Repair.
- **Estimator (`/estimator`)**: Interactive square-footage slider/presets (`2,500`, `5,000`, `10,000+ sq ft`), grass category selector, budget bracket calculator (`$4,000+` scope), and pre-filled SMS quote trigger.
- **Grass Guide (`/grass-guide`)**: Cool-season Tall Fescue vs. Warm-season Bermuda/Zoysia comparison table + interactive sunlight/traffic lot advisor.
- **Contact (`/contact`)**: Direct call/text actions, interactive SMS inquiry composer, East Wake service towns, and client FAQs.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run lint
npm run build
```

## GitHub Push & Vercel Deployment
1. Add your GitHub remote and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Deploy on Vercel:
   - Import the GitHub repository in the Vercel dashboard (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`), **or**
   - Deploy from CLI: `npx vercel --prod`
   - `vercel.json` is pre-configured with SPA rewrites so all multi-page routes work cleanly on direct load and refresh.
