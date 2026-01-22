# GitHub Deployment Guide - MediCode Hospitals

## 🚀 Quick Start

Follow these steps to deploy the Hospital Management System to GitHub Pages or GitHub/Vercel.

---

## Option 1: GitHub Pages (Free, with GitHub Actions)

### Step 1: Push to GitHub

```bash
# Initialize git repository (if not already done)
git init
git add .
git commit -m "Initial commit: MediCode Hospitals"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/hospital-management.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to repository **Settings** → **Pages**
2. Under "Build and deployment"
3. Select **GitHub Actions** as source
4. Save

### Step 3: Watch the Workflow

1. Go to **Actions** tab in your repository
2. The workflow "Build and Deploy" should run automatically
3. Wait for it to complete (green checkmark ✅)
4. Your site is live at: `https://YOUR_USERNAME.github.io/hospital-management`

---

## Option 2: Vercel Deployment (Recommended for Angular)

### Step 1: Push to GitHub

```bash
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com
2. Click **New Project**
3. Import your GitHub repository
4. Select **hospital-management** repository
5. Configure:
   - **Framework Preset**: Angular
   - **Build Command**: `npm run build:prod`
   - **Output Directory**: `dist/hospital-management/browser`
6. Click **Deploy**

Your site will be live at: `https://medicode-hospitals.vercel.app`

---

## Option 3: Netlify Deployment

### Step 1: Push to GitHub

```bash
git push -u origin main
```

### Step 2: Deploy on Netlify

1. Go to https://netlify.com
2. Click **Add new site** → **Import an existing project**
3. Select **GitHub**
4. Authorize and select your repository
5. Configure:
   - **Build command**: `npm run build:prod`
   - **Publish directory**: `dist/hospital-management/browser`
6. Click **Deploy site**

---

## Troubleshooting

### ❌ Build Fails with "Cannot find module"

**Solution**: Make sure all dependencies are installed:
```bash
npm install
```

Commit and push:
```bash
git add package-lock.json
git commit -m "Update dependencies"
git push
```

### ❌ 404 Errors on Route Navigation

**Issue**: Angular routing not working after deployment.

**Solution**: The `.nojekyll` file is already included. Ensure the build output is correct:
```bash
npm run build:prod
```

Check that `dist/hospital-management/browser/index.html` exists.

### ❌ GitHub Pages Shows "There is no GitHub Pages site here"

**Solution**:
1. Wait 5-10 minutes after first deployment
2. Go to Settings → Pages
3. Verify GitHub Actions is selected
4. Check the Actions tab for workflow status
5. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

### ❌ Vercel/Netlify Shows Blank Page

**Solution**: Check production build:
```bash
npm run build:prod
npx serve dist/hospital-management/browser
```

Test locally at `http://localhost:3000` first.

---

## File Structure for Deployment

```
hospital-management/
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions workflow
├── .nojekyll                   # For GitHub Pages
├── vercel.json                 # For Vercel deployment
├── dist/
│   └── hospital-management/
│       └── browser/            # Production build output
├── src/
├── package.json
├── angular.json
└── README.md
```

---

## Environment Configuration

### For Different Environments

Create environment files:

**src/environments/environment.ts** (Development):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

**src/environments/environment.prod.ts** (Production):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.medicode-hospitals.com'
};
```

Use in components:
```typescript
import { environment } from '../../environments/environment';

export class AppComponent {
  isProduction = environment.production;
}
```

---

## GitHub Actions Workflow Details

The `.github/workflows/deploy.yml` workflow:

1. **Triggers**: On push to `main`, `master`, or `develop`
2. **Environment**: Ubuntu latest with Node.js 20
3. **Steps**:
   - Checks out code
   - Sets up Node.js with npm cache
   - Installs dependencies (`npm ci`)
   - Builds production bundle
   - Uploads artifacts
   - Deploys to GitHub Pages (main branch only)

To modify triggers, edit `.github/workflows/deploy.yml`

---

## Custom Domain Setup

### For GitHub Pages:

1. In repository Settings → Pages
2. Under "Custom domain", enter your domain (e.g., `medicode.io`)
3. Update your domain's DNS records to point to GitHub:
   ```
   A record: 185.199.108.153
   A record: 185.199.109.153
   A record: 185.199.110.153
   A record: 185.199.111.153
   ```
4. GitHub will verify and enable HTTPS

### For Vercel:

1. In Vercel project Settings → Domains
2. Add your custom domain
3. Vercel provides DNS records to update
4. HTTPS is automatic

---

## Continuous Integration & Deployment (CI/CD)

Every push to `main` automatically:
✅ Runs the build
✅ Tests the compilation
✅ Deploys to production

Pull requests build but don't deploy (validation only).

---

## Performance Tips

1. **Enable Production Mode** (already configured)
2. **Code Splitting**: Angular handles this automatically
3. **Lazy Loading**: Configure in `app.routes.ts` for better performance
4. **Tree Shaking**: Removes unused code from bundle
5. **Minification**: Applied automatically in production

---

## Monitoring Deployment

### GitHub Actions
- Check workflow status: https://github.com/YOUR_USERNAME/hospital-management/actions
- View logs for any build errors

### Vercel/Netlify Dashboard
- Monitor build times
- View deployment history
- Check performance metrics

---

## Rollback to Previous Version

```bash
# View commit history
git log --oneline

# Revert to previous commit
git revert COMMIT_HASH
git push origin main
```

---

## Support & Resources

- **Angular Deployment**: https://angular.io/guide/deployment
- **GitHub Pages**: https://pages.github.com/
- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com/

---

**Questions?** Check the build logs in the GitHub Actions tab or reach out to your development team.
