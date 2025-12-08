# Phase 3 Testing Guide

## 🧪 Test Checklist

### 1. UploadPage.tsx (Create New Project)

**URL**: `http://localhost:5173/upload` or navigate via Projects → New Project

**Test Scenarios:**
- [ ] Page loads without errors
- [ ] InputV2 for "Project Name" renders correctly
- [ ] TextareaV2 for "Project Description" renders correctly
- [ ] Can type in both fields
- [ ] Error messages appear when submitting empty form
- [ ] Cancel button (ButtonV2) works and navigates back
- [ ] Create Project button (ButtonV2) works
- [ ] Form validation works correctly
- [ ] No console errors

**Expected Behavior:**
- InputV2 should have SMC design system styling
- TextareaV2 should have SMC design system styling
- ButtonV2 should have proper hover/active states
- Error messages should appear below fields

---

### 2. ProjectsPage.tsx (Projects List)

**URL**: `http://localhost:5173/projects`

**Test Scenarios:**
- [ ] Page loads without errors
- [ ] InputV2 search field renders correctly
- [ ] Search icon appears in input field
- [ ] Can type in search field
- [ ] Search filters projects correctly
- [ ] SelectV2 for "Sort by" renders correctly
- [ ] Can open sort dropdown
- [ ] Can select sort options
- [ ] Sort functionality works (Recent/Name)
- [ ] No console errors

**Expected Behavior:**
- InputV2 should have search icon on the left
- SelectV2 should have SMC design system styling
- Dropdown should open/close smoothly
- Selected option should display correctly

---

### 3. OverviewPage.tsx (Study Overview)

**URL**: `http://localhost:5173/projects/{projectId}/studies/{studyId}`

**Test Scenarios:**

#### User Level Tab Filters:
- [ ] Gender filter (SelectV2) renders in table header
- [ ] Can open gender dropdown
- [ ] Can select gender filter option
- [ ] Filter applies correctly to table data
- [ ] Age filter (SelectV2) renders in table header
- [ ] Can open age dropdown
- [ ] Can select age filter option
- [ ] Filter applies correctly
- [ ] Location filter (SelectV2) renders in table header
- [ ] Can open location dropdown
- [ ] Can select location filter option
- [ ] Filter applies correctly
- [ ] Sentiment filter (SelectV2) renders in table header
- [ ] Can open sentiment dropdown
- [ ] Can select sentiment filter option
- [ ] Filter applies correctly

#### Theme Level Tab Filter:
- [ ] Theme Sentiment filter (SelectV2) renders in table header
- [ ] Can open theme sentiment dropdown
- [ ] Can select sentiment filter option (All/Positive/Neutral/Negative)
- [ ] Filter applies correctly to theme table

**Expected Behavior:**
- All SelectV2 components should have consistent styling
- Dropdowns should open/close smoothly
- Selected options should display correctly
- Filters should work together (multiple filters applied simultaneously)
- Table should update when filters change
- No console errors

---

## 🐛 Common Issues to Check

### Visual Issues:
- [ ] Components have consistent spacing
- [ ] Colors match SMC design system
- [ ] Typography is consistent
- [ ] Icons render correctly
- [ ] Dropdowns align properly in table headers

### Functional Issues:
- [ ] Form validation works
- [ ] Error messages display correctly
- [ ] Dropdowns don't interfere with table scrolling
- [ ] Filters reset correctly
- [ ] Navigation works after form submission

### Console Errors:
- [ ] No React errors
- [ ] No TypeScript errors
- [ ] No SMC Components errors
- [ ] No prop warnings

---

## ✅ Success Criteria

All tests should pass:
- ✅ All form components render correctly
- ✅ All form components function correctly
- ✅ All filters work correctly
- ✅ No console errors
- ✅ Design system compliance
- ✅ Responsive design works

---

## 📝 Testing Notes

**Key Changes Made:**
1. UploadPage: InputV2, TextareaV2, ButtonV2
2. ProjectsPage: InputV2 (search), SelectV2 (sort)
3. OverviewPage: SelectV2 (5 filter dropdowns)

**Components Used:**
- `InputV2` - Text inputs
- `TextareaV2` - Multi-line text inputs
- `ButtonV2` - Action buttons
- `SelectV2` - Dropdown selects

**Design System:**
- All components use SMC design tokens
- Consistent styling across all pages
- Proper error states
- Proper loading states

---

## 🚀 Quick Test Commands

```bash
# Check TypeScript compilation
npm run type-check

# Check for linting errors
npm run lint

# Start dev server (if not running)
npm run dev
```

---

**Ready to test!** Open `http://localhost:5173` and navigate through the pages.


