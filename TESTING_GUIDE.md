# Testing Guide - Phase 2 Changes

## Prerequisites

Before testing, you need to install dependencies. Since `@stagwell-marketing-cloud/smc-components` is on GitHub Packages, you have two options:

### Option 1: Use Local SMC Components (Recommended for Testing)

If the `smc-components` folder is in your repo, you can use it locally:

1. **Build SMC Components first:**
   ```bash
   cd smc-components
   npm install
   npm run build
   cd ..
   ```

2. **Update package.json to use local package:**
   ```json
   "@stagwell-marketing-cloud/smc-components": "file:./smc-components"
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

### Option 2: Use GitHub Packages (Production)

1. **Set up GitHub Packages authentication:**
   - Create `.npmrc` file in project root:
     ```
     @stagwell-marketing-cloud:registry=https://npm.pkg.github.com
     //npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
     ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Testing Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Test Checklist

#### ✅ Header Component
- [ ] Header renders at the top of the page
- [ ] Logo/brand name is visible
- [ ] Navigation links (Home, Projects) are visible
- [ ] Navigation links work correctly (clicking navigates)
- [ ] Active link is highlighted
- [ ] Action buttons (notifications, apps, user) are visible
- [ ] Header is sticky (stays at top when scrolling)
- [ ] Mobile menu works (hamburger menu on small screens)

#### ✅ Footer Component
- [ ] Footer renders at the bottom of the page
- [ ] Copyright notice is visible
- [ ] Privacy Policy link is present
- [ ] Terms of Use link is present
- [ ] "Powered by" branding is visible
- [ ] Footer links work correctly

#### ✅ Button Component (ProjectsPage)
- [ ] "New Project" button is visible
- [ ] Button has correct styling (primary variant)
- [ ] Icon is visible in button
- [ ] Button click navigates to upload page
- [ ] Button hover state works

#### ✅ Overall Application
- [ ] Application starts without errors
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] All pages load correctly
- [ ] Navigation between pages works
- [ ] Styling is consistent

### 4. Common Issues & Solutions

#### Issue: Module not found errors
**Solution**: 
- Ensure dependencies are installed: `npm install`
- If using local package, ensure `smc-components` is built: `cd smc-components && npm run build`

#### Issue: CSS not loading
**Solution**:
- Check that CSS files exist in `node_modules/@stagwell-marketing-cloud/smc-components/dist/`
- Verify imports in `src/main.tsx` are correct
- Check browser console for 404 errors

#### Issue: Icons not displaying
**Solution**:
- Ensure icon font CSS is loaded (should be included in SMC Components CSS)
- Check that icon names match available icons in SMC Components
- Verify `Icon` component is imported correctly

#### Issue: Styling conflicts
**Solution**:
- Check that Tailwind CSS isn't overriding SMC styles
- Verify SMC CSS is imported after Tailwind in `main.tsx`
- Check for CSS specificity issues

#### Issue: TypeScript errors
**Solution**:
- Ensure `@types/styled-components` is installed
- Check that TypeScript can find SMC Components types
- Run `npm run type-check` to see all TypeScript errors

### 5. Browser Testing

Test in multiple browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers (if applicable)

### 6. Responsive Testing

Test at different screen sizes:
- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

Check:
- [ ] Header navigation collapses to hamburger menu on mobile
- [ ] Footer layout adapts to screen size
- [ ] Buttons are appropriately sized
- [ ] Content is readable at all sizes

## Expected Results

### Visual Changes
- Header should look more polished with SMC design system styling
- Footer should match SMC design system
- Button should have consistent styling with SMC design tokens
- Overall appearance should be more cohesive

### Functional Changes
- All navigation should work the same as before
- All buttons should function correctly
- No broken functionality

## Reporting Issues

If you encounter issues:

1. **Check browser console** for errors
2. **Check terminal** for build errors
3. **Note the page** where issue occurs
4. **Note the action** that triggered the issue
5. **Take screenshots** if visual issues

Common things to check:
- Import paths
- Component prop names
- CSS class conflicts
- Missing dependencies

## Next Steps After Testing

If testing passes:
- ✅ Continue with Phase 2 (more button/input replacements)
- ✅ Proceed to Phase 3 (Form components)

If issues found:
- 🔧 Fix issues before proceeding
- 📝 Document issues in migration notes
- 🔄 Re-test after fixes


