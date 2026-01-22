# GitHub Pages Deployment Configuration

## Deployment Method: GitHub Actions

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Prerequisites

1. Repository must be public
2. GitHub Pages must be enabled in repository settings
3. Select "GitHub Actions" as the deployment source in Settings → Pages

### How it works

- On every push to `main` or `master` branch, the workflow:
  1. Checks out the code
  2. Installs dependencies
  3. Builds the production bundle
  4. Deploys to GitHub Pages

### Branch Configuration

- **main/master**: Automatically deployed to GitHub Pages
- **develop**: Built but not deployed
- **Pull Requests**: Built for validation only

### Manual Deployment (if needed)

```bash
npm run build -- --configuration production
npx angular-cli-ghpages --dir=dist/hospital-management/browser
```

### Troubleshooting

**Build fails during deployment:**
- Check that all dependencies are in package.json (not package-lock.json only)
- Verify Node.js version compatibility
- Check for TypeScript errors: `npm run build`

**Page not updating:**
- Check GitHub Actions tab for workflow status
- Verify repository settings have GitHub Pages enabled
- Clear browser cache and hard refresh

**Routing issues:**
- The `_redirects` or `vercel.json` file handles client-side routing
- Check that all routes are defined in app.routes.ts

### Environment Variables

If you need environment variables, add them in GitHub repository secrets and reference in `.env` file.

### Additional Commands

```bash
npm start          # Development server
npm run build      # Production build
npm run watch      # Watch mode
npm test           # Run tests
```
