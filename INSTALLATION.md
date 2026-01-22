# Installation and Setup Guide

## Quick Start

### 1. Prerequisites Check
Ensure you have the following installed:

```bash
# Check Node.js version (should be v18+)
node --version

# Check npm version (should be v9+)
npm --version
```

### 2. Navigate to Project
```bash
cd hospital-management
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development Server
```bash
ng serve
```

The application will be available at `http://localhost:4200/`

## Available Scripts

### Development
```bash
# Start development server with watch mode
ng serve

# Start development server and auto-open browser
ng serve --open

# Start on specific port
ng serve --port 4300
```

### Building
```bash
# Production build
ng build --configuration production

# Development build
ng build --configuration development
```

### Testing
```bash
# Run unit tests
ng test

# Run end-to-end tests
ng e2e
```

## Troubleshooting

### Port 4200 Already in Use
```bash
# Use a different port
ng serve --port 4300
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Angular CLI Not Found
```bash
# Install Angular CLI globally
npm install -g @angular/cli

# Or use npx
npx ng serve
```

### Build Errors
```bash
# Clear Angular cache
ng cache clean

# Then try building again
ng build
```

## Project Structure Overview

- **src/app/components/**: All UI components
- **src/app/models/**: TypeScript interfaces and classes
- **src/app/services/**: Business logic and data management
- **src/assets/**: Static assets
- **dist/**: Production build output

## First Time Users

1. **Explore the UI**
   - Navigate through all menu items
   - Test the filtering on doctors page
   - Book appointments as patients
   - View doctor dashboards

2. **Sample Data**
   - 5 pre-loaded doctors
   - 5 pre-loaded patients
   - 5 sample appointments
   - All data is in-memory (refreshes on page reload)

3. **Test Features**
   - Book an appointment
   - View patient dashboard
   - Check doctor dashboard
   - Cancel appointments
   - Update appointment status

## Development Tips

### Component Development
- All components are standalone (no module needed)
- Imports are handled directly in component
- Use `CommonModule` for `*ngIf`, `*ngFor`, etc.

### Service Development
- Services use `BehaviorSubject` for state
- Return `Observable` from service methods
- Subscribe in components with `| async` or `subscribe()`

### Styling
- Component-specific styles in `.component.css`
- Global styles in `src/styles.css`
- Use CSS Grid and Flexbox for layouts
- Responsive breakpoints: 768px (mobile)

### TypeScript Best Practices
- Use interfaces for data contracts
- Implement interfaces with classes
- Use access modifiers (public, private, protected)
- Type all function parameters and returns

## Performance Optimization

- Application is optimized for development
- For production, the build is automatically minified
- Consider lazy loading for large projects
- Monitor bundle size with: `ng build --stats-json`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Getting Help

- [Angular Documentation](https://angular.dev)
- [Angular CLI Commands](https://angular.dev/tools/cli)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)

---

For more detailed information, see the main [README.md](README.md) file.
