# Phase 1: Foundation Setup - Complete ✅

## Changes Made

### 1. ✅ Updated `package.json`
- Added `@stagwell-marketing-cloud/smc-components@^5.0.0-alpha.3` dependency
- Added `styled-components@^6.1.19` dependency (peer dependency requirement)
- Added `@types/styled-components@^5.1.34` dev dependency (TypeScript support)

### 2. ✅ Updated `src/main.tsx`
- Imported `SmcProvider` and `setAppElement` from SMC Components
- Wrapped `<App />` with `<SmcProvider includeGlobals>`
- Added SMC Components CSS imports:
  - `@stagwell-marketing-cloud/smc-components/dist/index.css`
  - `@stagwell-marketing-cloud/smc-components/dist/themes/classic.css`
- Set app element for accessibility: `setAppElement('#root')`

### 3. ✅ Updated `tsconfig.json`
- Added `"types": ["styled-components"]` to compilerOptions for TypeScript support

## Next Steps - Installation Required

### Step 1: Install Dependencies
```bash
npm install
```

**Note**: If `@stagwell-marketing-cloud/smc-components` is not available on npm/public registry, you may need to:

1. **Option A**: Set up GitHub Packages authentication
   - Follow instructions at: https://components.stagwellmarketingcloud.io/?path=/docs/introduction--docs
   - Configure `.npmrc` file with authentication token

2. **Option B**: Use local package reference (if smc-components is in same repo)
   - Update `package.json` to use file path:
     ```json
     "@stagwell-marketing-cloud/smc-components": "file:./smc-components"
     ```
   - Build smc-components first:
     ```bash
     cd smc-components
     npm install
     npm run build
     cd ..
     npm install
     ```

### Step 2: Verify Installation
After running `npm install`, verify:
- ✅ No installation errors
- ✅ `node_modules/@stagwell-marketing-cloud/smc-components` exists
- ✅ `node_modules/styled-components` exists

### Step 3: Test Application
```bash
npm run dev
```

Expected behavior:
- ✅ Application starts without errors
- ✅ No console errors related to SMC Components
- ✅ CSS is loaded (check Network tab for CSS files)

## Theme Selection

Currently using **`classic.css`** theme. To change theme:

1. Update import in `src/main.tsx`:
   ```tsx
   // Change from:
   import '@stagwell-marketing-cloud/smc-components/dist/themes/classic.css'
   
   // To one of:
   import '@stagwell-marketing-cloud/smc-components/dist/themes/quest.css'
   import '@stagwell-marketing-cloud/smc-components/dist/themes/prophet.css'
   import '@stagwell-marketing-cloud/smc-components/dist/themes/unicepta.css'
   ```

2. Available themes:
   - `classic.css` (default) - Classic design system theme
   - `quest.css` - Quest brand theme
   - `prophet.css` - Prophet brand theme
   - `unicepta.css` - Unicepta brand theme

## Troubleshooting

### Issue: Package not found
**Solution**: Ensure GitHub Packages authentication is set up correctly

### Issue: TypeScript errors for styled-components
**Solution**: Ensure `@types/styled-components` is installed and `tsconfig.json` includes types

### Issue: CSS not loading
**Solution**: 
- Check that CSS files exist in `node_modules/@stagwell-marketing-cloud/smc-components/dist/`
- Verify imports in `main.tsx` are correct
- Check browser console for 404 errors

### Issue: Build errors
**Solution**: 
- Ensure React version is compatible (^18.2.0 or higher)
- Check that all peer dependencies are installed

## Phase 1 Status: ✅ Complete

Foundation setup is complete. Ready to proceed to Phase 2: Core Component Replacements.


