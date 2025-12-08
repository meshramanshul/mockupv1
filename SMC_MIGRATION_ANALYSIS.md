# SMC Components Migration Analysis

## Overview
This document outlines all changes required to migrate the TCSA codebase to use the Silverline Design System (SMC Components) and align with the design system guidelines.

## 1. Dependencies & Package Setup

### 1.1 Install SMC Components Package
- **Action Required**: Add `@stagwell-marketing-cloud/smc-components` as a dependency
- **Current State**: Not installed
- **Required Version**: `^5.0.0-alpha.3` (or latest)
- **Installation**: Follow GitHub Packages setup instructions from SMC Components README

### 1.2 Add Required Peer Dependencies
- **Action Required**: Install peer dependencies
- **Required Packages**:
  - `styled-components@^6.0.0` (peer dependency)
  - `react@^18.3.1 || ^19` (already have ^18.2.0, may need update)
  - `react-dom@^18.3.1 || ^19` (already have ^18.2.0, may need update)

### 1.3 Remove/Replace Conflicting Dependencies
- **Current Issue**: Using Tailwind CSS with custom classes
- **Action Required**: 
  - Keep Tailwind for utility classes (if needed for custom styling)
  - SMC Components use styled-components, so both can coexist
  - Remove any conflicting UI libraries if present

## 2. Provider Setup

### 2.1 Wrap App with SmcProvider
- **File**: `src/main.tsx` or `src/App.tsx`
- **Current State**: No SMC provider
- **Action Required**: 
  ```tsx
  import { SmcProvider, setAppElement } from '@stagwell-marketing-cloud/smc-components'
  import '@stagwell-marketing-cloud/smc-components/dist/index.css'
  import '@stagwell-marketing-cloud/smc-components/dist/themes/classic.css' // or quest.css, prophet.css, unicepta.css
  
  setAppElement('#root')
  
  // Wrap app with SmcProvider
  <SmcProvider includeGlobals>
    <App />
  </SmcProvider>
  ```

### 2.2 Import CSS Files
- **Action Required**: Import SMC component CSS and theme CSS
- **Location**: `src/main.tsx` or `src/index.css`
- **Files Needed**:
  - `@stagwell-marketing-cloud/smc-components/dist/index.css`
  - Theme CSS (choose one: classic.css, quest.css, prophet.css, or unicepta.css)

## 3. Component Replacements

### 3.1 Header Component
- **Current**: `src/components/Header.tsx` (custom Tailwind-based header)
- **Replace With**: `TopNavbarV2` from SMC Components
- **Changes Required**:
  - Remove custom Header component
  - Import and use `TopNavbarV2` from `@stagwell-marketing-cloud/smc-components`
  - Update props to match SMC API:
    - `logo`: Use `Logo` component from SMC
    - `logoMobile`: Use `Logo` component with isotype variant
    - `links`: Array of navigation links
    - `startSlot`: Optional left-side content
    - `endSlot`: Optional right-side content (notifications, user menu, etc.)
    - `sticky`: Boolean for sticky positioning
  - Update all pages that import Header

### 3.2 Footer Component
- **Current**: `src/components/Footer.tsx` (custom Tailwind-based footer)
- **Replace With**: `FooterV2` from SMC Components
- **Changes Required**:
  - Remove custom Footer component
  - Import and use `FooterV2` from `@stagwell-marketing-cloud/smc-components`
  - Update props:
    - `links`: Array of footer links
    - `surface`: 'primary' | 'secondary' | 'tertiary'
    - `variant`: 'full' | 'logo' | 'minimal'
    - `privacyPolicyLink`: URL string
    - `termsOfUseLink`: URL string
  - Update all pages that import Footer

### 3.3 Form Components
- **Current**: Using native HTML form elements with Tailwind styling
- **Replace With**: SMC Form components
- **Components Available**:
  - `Input` (v2)
  - `Textarea` (v2)
  - `Select` (v2)
  - `Checkbox` (v2)
  - `Radio` (v2)
  - `DatePicker`
  - `FileZone` (v2) - for file uploads
  - `Button` (v2)
- **Files Affected**:
  - `src/pages/StudyUploadPage.tsx` - Replace file inputs with `FileZone`, inputs with `Input`, textareas with `Textarea`
  - `src/pages/StudyTypeSelectionPage.tsx` - Replace form elements
  - `src/pages/UploadPage.tsx` - Replace form elements
  - All other pages with forms

### 3.4 Table Components
- **Current**: Custom `QuestionTable.tsx`, `UserTable.tsx` with Tailwind styling
- **Replace With**: `Table` component from SMC Components
- **Changes Required**:
  - Refactor `src/components/QuestionTable.tsx` to use SMC Table
  - Refactor `src/components/UserTable.tsx` to use SMC Table
  - Update table styling to match SMC design tokens

### 3.5 Card Components
- **Current**: Custom cards with Tailwind (`SessionCard.tsx`, `ThemeCards.tsx`)
- **Replace With**: SMC Card components or `Bordered` component
- **Changes Required**:
  - Review SMC component library for card equivalents
  - May need to use `Bordered` component or styled divs with SMC tokens
  - Update `src/components/SessionCard.tsx`
  - Update `src/components/ThemeCards.tsx`

### 3.6 Button Components
- **Current**: Native buttons with Tailwind classes
- **Replace With**: `Button` (v2) from SMC Components
- **Changes Required**:
  - Replace all `<button>` elements with SMC `Button`
  - Update variants: 'primary', 'secondary', 'tertiary', 'ghost'
  - Update sizes: 'small', 'medium', 'large'
  - Files affected: All pages

### 3.7 Badge/Chip Components
- **Current**: Custom badges/chips with Tailwind
- **Replace With**: `Badge` (v2) or `Chip` (v2) from SMC Components
- **Changes Required**:
  - Replace status badges, tags, etc.
  - Update `CodeframeReviewPage.tsx` - sentiment badges
  - Update theme tags/codes display

### 3.8 Modal/Dialog Components
- **Current**: No modals currently (or custom modals)
- **Replace With**: `Modal` (v2) or `Dialog` from SMC Components
- **Future Use**: For confirmations, forms, etc.

### 3.9 Toast/Notification Components
- **Current**: No toast system
- **Replace With**: `Toast` component from SMC Components
- **Changes Required**:
  - Add `Toast` component to App.tsx
  - Use toast notifications for success/error messages
  - Replace any alert() calls with toast notifications

### 3.10 Icon Components
- **Current**: SVG icons inline or from lucide-react (in codeframe-whisperer)
- **Replace With**: `Icon` component from SMC Components
- **Changes Required**:
  - Replace all SVG icons with SMC `Icon` component
  - Use icon names from SMC iconography system
  - Check `src/Iconography/icons.ts` for available icons
  - Files affected: All components with icons

### 3.11 Loading/Spinner Components
- **Current**: No loading indicators (or custom)
- **Replace With**: `Spinner` (v2) from SMC Components
- **Changes Required**:
  - Add spinners to loading states
  - Update `StudyUploadPage.tsx` - processing state

### 3.12 Tabs Component
- **Current**: Custom tabs implementation (if any)
- **Replace With**: `Tabs` component from SMC Components
- **Files Affected**: `OverviewPage.tsx` - tab navigation

### 3.13 Pagination Component
- **Current**: No pagination (or custom)
- **Replace With**: `Pagination` component from SMC Components
- **Future Use**: For tables with many rows

## 4. Styling Migration

### 4.1 Remove Custom Tailwind Colors
- **Current**: Custom `primary` color in `tailwind.config.js`
- **Action Required**: 
  - Remove custom primary color definitions
  - Use SMC design tokens instead
  - Access tokens via `tokens` object from SMC Components

### 4.2 Replace Tailwind Utilities with SMC Tokens
- **Current**: Heavy use of Tailwind utility classes
- **Action Required**:
  - For SMC components: Use component props (no Tailwind needed)
  - For custom components: Use styled-components with SMC tokens
  - Keep Tailwind only for layout utilities if needed
  - Access tokens: `import { tokens } from '@stagwell-marketing-cloud/smc-components'`

### 4.3 Typography
- **Current**: System fonts with Tailwind
- **Replace With**: SMC typography tokens
- **Action Required**:
  - Use `TextV2` component for text
  - Use font tokens from SMC for custom styled text
  - Update all text elements

### 4.4 Spacing
- **Current**: Tailwind spacing utilities
- **Replace With**: SMC spacing tokens
- **Action Required**:
  - Use SMC spacing tokens in styled-components
  - Or use `Flex`, `Grid` components with spacing props

### 4.5 Colors
- **Current**: Tailwind color utilities
- **Replace With**: SMC color tokens
- **Action Required**:
  - Use semantic colors from `tokens.semantic.*`
  - Use primitive colors from `tokens.colors.*`
  - Update all color references

## 5. Layout Components

### 5.1 Use SMC Layout Components
- **Available**: `Flex`, `Grid` components
- **Action Required**:
  - Replace flexbox divs with `Flex` component
  - Replace grid layouts with `Grid` component
  - Use spacing props instead of Tailwind gap utilities

### 5.2 Page Structure
- **Current**: Custom page layouts
- **Action Required**:
  - Use `PageHeading` component for page titles
  - Use `Breadcrumb` component for navigation breadcrumbs
  - Ensure consistent spacing using SMC tokens

## 6. Codeframe-Whisperer Integration

### 6.1 Replace shadcn/ui Components
- **Current**: `codeframe-whisperer` uses shadcn/ui components
- **Action Required**:
  - Replace shadcn/ui components with SMC equivalents:
    - `ScrollArea` → SMC equivalent or custom
    - `Card` → SMC `Bordered` or styled component
    - `Button` → SMC `Button` (v2)
    - `Input` → SMC `Input` (v2)
    - `Textarea` → SMC `Textarea` (v2)
    - `Select` → SMC `Select` (v2)
    - `Toast` → SMC `Toast`
    - `Dialog` → SMC `Dialog` or `Modal` (v2)
    - `Tabs` → SMC `Tabs`
    - `Badge` → SMC `Badge` (v2)
    - `Tooltip` → SMC `Tooltip`
  - Remove shadcn/ui dependencies
  - Update all imports

### 6.2 Update Path Aliases
- **Current**: Uses `@/` path aliases
- **Action Required**:
  - Configure `tsconfig.json` and `vite.config.ts` to support `@/` aliases
  - Or update imports to relative paths
  - Ensure compatibility with main app structure

### 6.3 Migrate Components
- **Files to Update**:
  - `codeframe-whisperer/src/components/Header.tsx` → Use SMC `TopNavbarV2`
  - `codeframe-whisperer/src/components/CodeframeHeader.tsx` → Use SMC components
  - `codeframe-whisperer/src/components/ThemeCard.tsx` → Use SMC components
  - `codeframe-whisperer/src/components/ResponsesPanel.tsx` → Use SMC components
  - `codeframe-whisperer/src/components/ChatPanel.tsx` → Use SMC components
  - All UI components in `codeframe-whisperer/src/components/ui/` → Replace with SMC

## 7. Configuration Updates

### 7.1 TypeScript Configuration
- **File**: `tsconfig.json`
- **Action Required**:
  - Add path aliases if using `@/` imports
  - Ensure compatibility with SMC Components types
  - May need to add `styled-components` types

### 7.2 Vite Configuration
- **File**: `vite.config.ts`
- **Action Required**:
  - Configure path aliases if needed
  - Ensure proper CSS handling for SMC Components
  - May need to configure for styled-components

### 7.3 Tailwind Configuration
- **File**: `tailwind.config.js`
- **Action Required**:
  - Remove custom color definitions
  - Keep only for utility classes if needed
  - Ensure no conflicts with SMC CSS

## 8. Design System Compliance

### 8.1 Color System
- **Follow**: SMC semantic color tokens
- **Action Required**:
  - Use `tokens.semantic.global_*` for global colors
  - Use `tokens.semantic.interactive_*` for interactive elements
  - Use `tokens.semantic.feedback_*` for feedback states
  - Remove hardcoded colors

### 8.2 Typography System
- **Follow**: SMC typography tokens
- **Action Required**:
  - Use `TextV2` component with proper variants
  - Use font tokens from `tokens.fonts.*`
  - Ensure consistent font sizes and weights

### 8.3 Spacing System
- **Follow**: SMC spacing tokens
- **Action Required**:
  - Use spacing tokens from `tokens.spacing.*`
  - Use `Flex` and `Grid` components with spacing props
  - Maintain consistent spacing throughout

### 8.4 Component Variants
- **Follow**: SMC component API
- **Action Required**:
  - Use proper component variants (primary, secondary, tertiary, ghost)
  - Use proper sizes (small, medium, large)
  - Follow component prop patterns

## 9. Files Requiring Updates

### 9.1 Core Files
- `src/main.tsx` - Add SmcProvider, CSS imports
- `src/App.tsx` - Wrap with SmcProvider if not in main.tsx
- `package.json` - Add SMC Components dependency
- `tsconfig.json` - Add path aliases if needed
- `vite.config.ts` - Configure for SMC Components
- `tailwind.config.js` - Remove custom colors

### 9.2 Component Files (Replace with SMC)
- `src/components/Header.tsx` - Replace with TopNavbarV2
- `src/components/Footer.tsx` - Replace with FooterV2
- `src/components/QuestionTable.tsx` - Use SMC Table
- `src/components/UserTable.tsx` - Use SMC Table
- `src/components/SessionCard.tsx` - Use SMC components
- `src/components/ThemeCards.tsx` - Use SMC components
- `src/components/ThemeBarChart.tsx` - Keep recharts, style with SMC tokens

### 9.3 Page Files (Update to use SMC components)
- `src/pages/LandingPage.tsx`
- `src/pages/UploadPage.tsx`
- `src/pages/ProjectsPage.tsx`
- `src/pages/ProjectDetailsPage.tsx`
- `src/pages/OverviewPage.tsx`
- `src/pages/StudyTypeSelectionPage.tsx`
- `src/pages/StudyUploadPage.tsx`
- `src/pages/CodeframeReviewPage.tsx` - Replace with codeframe-whisperer version using SMC

### 9.4 Codeframe-Whisperer Files
- `codeframe-whisperer/src/pages/CodeframeReview.tsx` - Update to use SMC components
- `codeframe-whisperer/src/components/Header.tsx` - Replace with TopNavbarV2
- `codeframe-whisperer/src/components/CodeframeHeader.tsx` - Use SMC components
- `codeframe-whisperer/src/components/ThemeCard.tsx` - Use SMC components
- `codeframe-whisperer/src/components/ResponsesPanel.tsx` - Use SMC components
- `codeframe-whisperer/src/components/ChatPanel.tsx` - Use SMC components
- All files in `codeframe-whisperer/src/components/ui/` - Remove, use SMC instead

## 10. Migration Priority

### Phase 1: Foundation (Critical)
1. Install SMC Components package
2. Set up SmcProvider and CSS imports
3. Replace Header and Footer components
4. Update package.json dependencies

### Phase 2: Core Components (High Priority)
1. Replace all Button components
2. Replace all Input/Textarea components
3. Replace Form components
4. Add Toast component

### Phase 3: Layout & Structure (Medium Priority)
1. Replace Table components
2. Replace Card components
3. Update Typography (TextV2)
4. Update spacing and layout

### Phase 4: Advanced Components (Lower Priority)
1. Replace Badge/Chip components
2. Add Modal/Dialog where needed
3. Replace Icon components
4. Add Spinner components
5. Update Tabs if used

### Phase 5: Codeframe-Whisperer Integration (High Priority)
1. Migrate codeframe-whisperer components to SMC
2. Integrate into main app
3. Replace CodeframeReviewPage
4. Remove shadcn/ui dependencies

### Phase 6: Polish & Compliance (Ongoing)
1. Review all components for design system compliance
2. Update colors to use tokens
3. Update spacing to use tokens
4. Ensure consistent styling throughout
5. Test accessibility
6. Test responsive behavior

## 11. Testing Requirements

### 11.1 Component Testing
- Test all replaced components render correctly
- Test component props and variants
- Test responsive behavior

### 11.2 Visual Testing
- Compare with design system guidelines
- Ensure consistent styling
- Check theme application

### 11.3 Functional Testing
- Test all forms work correctly
- Test navigation
- Test file uploads
- Test all user interactions

## 12. Documentation Updates

### 12.1 Component Usage
- Document which SMC components are used
- Document any custom components
- Document component patterns

### 12.2 Design Decisions
- Document theme selection (classic/quest/prophet/unicepta)
- Document any deviations from design system
- Document custom styling approaches

## 13. Potential Challenges

### 13.1 Styling Conflicts
- **Issue**: Tailwind and styled-components may conflict
- **Solution**: Use Tailwind only for layout utilities, styled-components for component styling

### 13.2 Component API Differences
- **Issue**: SMC components may have different APIs than current components
- **Solution**: Create wrapper components or adapt code to new APIs

### 13.3 Theme Selection
- **Issue**: Need to choose appropriate theme (classic/quest/prophet/unicepta)
- **Solution**: Review design guidelines and select theme that matches brand

### 13.4 Migration Scope
- **Issue**: Large codebase with many components
- **Solution**: Migrate incrementally, starting with core components

## 14. Resources

### 14.1 SMC Components
- Package: `@stagwell-marketing-cloud/smc-components`
- GitHub: https://github.com/Stagwell-Marketing-Cloud/smc-components
- Storybook: Available via `npm run dev` in smc-components folder

### 14.2 Design System
- Figma: https://www.figma.com/design/KuF6devMRzMdjJCHENtwyG/SMC---Design-System
- Atlassian Wiki: 
  - Design System Metrics: https://stagwellmc.atlassian.net/wiki/spaces/SMC/pages/1359478859/Design+System+Metrics
  - Silverline Design System: https://stagwellmc.atlassian.net/wiki/spaces/SMC/pages/922124294/Silverline+Design+System

### 14.3 Documentation
- SMC Components README: `smc-components/README.md`
- Component stories: Available in Storybook

## Summary

This migration requires:
- **~50+ component replacements** across the codebase
- **Complete styling system overhaul** from Tailwind utilities to SMC tokens
- **Provider and CSS setup** for SMC Components
- **Codeframe-whisperer integration** with SMC components
- **Design system compliance** across all pages

Estimated effort: **High** - This is a comprehensive migration that will touch most files in the codebase.


