# Comprehensive Testing Guide - All Phase Changes

## 🧪 Testing Checklist

### Prerequisites
- ✅ Dev server running at `http://localhost:5173`
- ✅ TypeScript compilation passes
- ✅ No linter errors

---

## Phase 1: Foundation Setup ✅

### Test: Provider & CSS Setup
- [ ] Open browser console (F12)
- [ ] Check for SMC Components CSS loading (no 404 errors)
- [ ] Verify SmcProvider is wrapping the app
- [ ] Check for any provider-related errors

**Expected**: No console errors related to SMC Components setup

---

## Phase 2: Core Components ✅

### 1. Header Component (TopNavbarV2)
**URL**: Any page

**Test:**
- [ ] Header renders correctly at top of page
- [ ] Logo displays correctly
- [ ] Navigation links work (Home, Projects)
- [ ] Active link highlighting works
- [ ] Action buttons (notifications, apps, user) are visible
- [ ] Header is sticky (scrolls with page)
- [ ] Mobile responsive (test on mobile viewport)

**Expected**: SMC TopNavbarV2 styling, all links functional

### 2. Footer Component (FooterV2)
**URL**: Any page

**Test:**
- [ ] Footer renders at bottom of page
- [ ] Privacy Policy link visible
- [ ] Terms of Use link visible
- [ ] Footer styling matches SMC design system

**Expected**: SMC FooterV2 styling

---

## Phase 3: Form Components ✅

### 1. UploadPage.tsx (Create Project)
**URL**: `/upload` or Projects → New Project

**Test:**
- [ ] Page loads without errors
- [ ] InputV2 for "Project Name" renders correctly
- [ ] TextareaV2 for "Project Description" renders correctly
- [ ] Can type in both fields
- [ ] Error messages appear when submitting empty form
- [ ] Cancel button (ButtonV2) works and navigates back
- [ ] Create Project button (ButtonV2) works
- [ ] Form validation works correctly
- [ ] No console errors

**Expected**: All form components use SMC design system

### 2. StudyUploadPage.tsx
**URL**: `/projects/{projectId}/studies/new/upload`

**Test:**
- [ ] Page loads without errors
- [ ] InputV2 for "Quant Study Name" works
- [ ] TextareaV2 for "Study Description" works
- [ ] TextareaV2 for "Quant Study Context" works
- [ ] FileZoneV2 for Survey Data:
  - [ ] Click to upload works
  - [ ] Drag & drop works
  - [ ] File appears in list after upload
  - [ ] Remove button works
  - [ ] File type validation works (CSV/XLSX only)
- [ ] FileZoneV2 for Codeframe:
  - [ ] Click to upload works
  - [ ] Drag & drop works
  - [ ] File appears in list after upload
  - [ ] File type validation works (JSON only)
- [ ] Cancel button works
- [ ] Submit button shows loading state
- [ ] Form validation works
- [ ] No console errors

**Expected**: All file uploads and form fields use SMC components

### 3. ProjectsPage.tsx
**URL**: `/projects`

**Test:**
- [ ] Page loads without errors
- [ ] InputV2 search field renders with search icon
- [ ] Can type in search field
- [ ] Search filters projects correctly
- [ ] SelectV2 for "Sort by" renders correctly
- [ ] Can open sort dropdown
- [ ] Can select sort options (Recent/Name)
- [ ] Sort functionality works
- [ ] "New Project" button (ButtonV2) works
- [ ] No console errors

**Expected**: Search and sort use SMC components

### 4. OverviewPage.tsx (Filters)
**URL**: `/projects/{projectId}/studies/{studyId}`

**Test Filters:**
- [ ] Gender filter (SelectV2) in table header works
- [ ] Age filter (SelectV2) in table header works
- [ ] Location filter (SelectV2) in table header works
- [ ] Sentiment filter (SelectV2) in table header works
- [ ] Theme Sentiment filter (SelectV2) in Theme Level tab works
- [ ] All filters apply correctly to table data
- [ ] Multiple filters work together
- [ ] No console errors

**Expected**: All filters use SMC SelectV2 component

---

## Phase 3: Layout & Structure ✅

### 1. QuestionTable Component
**URL**: Dashboard or pages using QuestionTable

**Test:**
- [ ] Table renders correctly
- [ ] Headers display properly
- [ ] Data rows display correctly
- [ ] BadgeV2 for "Top theme" displays correctly
- [ ] ButtonV2 with Icon for "View Details" works
- [ ] Table styling matches SMC design system
- [ ] Hover states work
- [ ] No console errors

**Expected**: SMC TableV2 styling and components

### 2. UserTable Component
**URL**: Dashboard or pages using UserTable

**Test:**
- [ ] Table renders correctly
- [ ] Headers display properly
- [ ] Data rows display correctly
- [ ] BadgeV2 for sentiment displays correctly (with status colors)
- [ ] ButtonV2 with Icon for "View Details" works
- [ ] Table styling matches SMC design system
- [ ] No console errors

**Expected**: SMC TableV2 styling and components

### 3. OverviewPage Tables
**URL**: `/projects/{projectId}/studies/{studyId}`

#### User Level Tab - Respondent Table
- [ ] Table renders correctly
- [ ] Headers with SelectV2 filters display correctly
- [ ] Data rows display correctly
- [ ] BadgeV2 components display correctly
- [ ] "View Details" button works
- [ ] Expandable rows work:
  - [ ] Click "View Details" expands row
  - [ ] Nested table appears with response details
  - [ ] Nested table uses SMC TableV2
  - [ ] Click "Hide" collapses row
- [ ] Multiple rows can be expanded simultaneously
- [ ] No console errors

#### Theme Level Tab - Theme Table
- [ ] Table renders correctly
- [ ] Headers with SelectV2 filter display correctly
- [ ] Data rows display correctly
- [ ] BadgeV2 for sentiment displays correctly
- [ ] "View" button works
- [ ] Expandable rows work:
  - [ ] Click "View" expands row
  - [ ] Sentiment distribution displays
  - [ ] Sample responses display
  - [ ] Click "Hide" collapses row
- [ ] No console errors

**Expected**: All tables use SMC TableV2, expandable functionality preserved

### 4. SessionCard Component
**URL**: Dashboard or pages using SessionCard

**Test:**
- [ ] Card renders correctly
- [ ] Bordered component styling correct
- [ ] Avatar/initials display correctly
- [ ] TextV2 components display correctly
- [ ] BadgeV2 for session type displays correctly
- [ ] Sentiment emojis display correctly
- [ ] Hover effect works (shadow appears)
- [ ] Responsive layout works
- [ ] No console errors

**Expected**: SMC Bordered, Flex, TextV2, BadgeV2 components

### 5. ThemeCards Component
**URL**: Dashboard or pages using ThemeCards

**Test:**
- [ ] Cards render in grid layout
- [ ] Bordered component styling correct
- [ ] TextV2 components display correctly
- [ ] ButtonV2 with Icon works
- [ ] Hover effect works (shadow appears)
- [ ] Grid layout responsive (1 col mobile, 2 col tablet, 3 col desktop)
- [ ] No console errors

**Expected**: SMC Bordered, Flex, TextV2, ButtonV2 components

---

## 🐛 Common Issues to Check

### Visual Issues
- [ ] Components have consistent spacing
- [ ] Colors match SMC design system
- [ ] Typography is consistent
- [ ] Icons render correctly
- [ ] Dropdowns align properly
- [ ] Tables are responsive

### Functional Issues
- [ ] All form validation works
- [ ] All file uploads work
- [ ] All filters work
- [ ] All buttons work
- [ ] All navigation works
- [ ] Expandable rows work correctly

### Console Errors
- [ ] No React errors
- [ ] No TypeScript errors
- [ ] No SMC Components errors
- [ ] No prop warnings
- [ ] No missing dependency warnings

### Browser Compatibility
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test responsive design (mobile/tablet/desktop)

---

## ✅ Success Criteria

All tests should pass:
- ✅ All components render correctly
- ✅ All components function correctly
- ✅ All forms work correctly
- ✅ All file uploads work correctly
- ✅ All filters work correctly
- ✅ All tables work correctly (including expandable rows)
- ✅ All cards work correctly
- ✅ No console errors
- ✅ Design system compliance
- ✅ Responsive design works

---

## 📝 Quick Test Commands

```bash
# Check TypeScript compilation
npm run type-check

# Check for linting errors
npm run lint

# Start dev server (if not running)
npm run dev

# Build for production (test build)
npm run build
```

---

## 🎯 Test Priority

### Critical (Must Test)
1. ✅ Form submissions (UploadPage, StudyUploadPage)
2. ✅ File uploads (StudyUploadPage)
3. ✅ Table functionality (QuestionTable, UserTable, OverviewPage)
4. ✅ Expandable rows (OverviewPage)
5. ✅ Navigation (Header links)

### Important (Should Test)
1. ✅ Search and filters (ProjectsPage, OverviewPage)
2. ✅ Card components (SessionCard, ThemeCards)
3. ✅ Button interactions
4. ✅ Form validation

### Nice to Have
1. ✅ Responsive design
2. ✅ Browser compatibility
3. ✅ Performance

---

## 🚀 Ready to Test!

**Dev Server**: `http://localhost:5173`

**Key Pages to Test:**
1. `/upload` - Create Project form
2. `/projects` - Projects list with search/sort
3. `/projects/{projectId}/studies/new/upload` - Study upload form
4. `/projects/{projectId}/studies/{studyId}` - Overview with tables and filters
5. Dashboard - Tables and cards

**Open browser console (F12) and check for errors while testing!**


