# Phase 2: Core Component Replacements - Progress

## ✅ Completed

### 1. Header Component Replacement
- **File**: `src/components/Header.tsx`
- **Status**: ✅ Complete
- **Changes**:
  - Replaced custom header with `TopNavbarV2` from SMC Components
  - Integrated with react-router-dom using `renderLink` prop
  - Added navigation links (Home, Projects)
  - Added end slot with action buttons (notifications, apps, user profile)
  - Used SMC `Icon` and `ButtonV2` components
  - Maintained sticky behavior

### 2. Footer Component Replacement
- **File**: `src/components/Footer.tsx`
- **Status**: ✅ Complete
- **Changes**:
  - Replaced custom footer with `FooterV2` from SMC Components
  - Configured with `variant="full"` and `surface="primary"`
  - Added privacy policy and terms of use links
  - Footer automatically includes "Powered by" branding

### 3. Button Replacement Example
- **File**: `src/pages/ProjectsPage.tsx`
- **Status**: ✅ Partial (example completed)
- **Changes**:
  - Replaced "New Project" Link/button with `ButtonV2`
  - Added Icon component for add icon
  - Used `variant="primary"` and `size="medium"`

## 🔄 In Progress / Remaining

### Buttons to Replace
The following files contain buttons that need to be replaced with `ButtonV2`:

1. **src/pages/StudyUploadPage.tsx**
   - Submit button
   - Cancel button
   - File remove buttons
   - ~5-10 button instances

2. **src/pages/OverviewPage.tsx**
   - Filter buttons
   - Action buttons
   - ~5-8 button instances

3. **src/pages/ProjectDetailsPage.tsx**
   - Action buttons
   - ~3-5 button instances

4. **src/pages/StudyTypeSelectionPage.tsx**
   - Selection buttons
   - Navigation buttons
   - ~4-6 button instances

5. **src/pages/UploadPage.tsx**
   - Upload buttons
   - ~2-4 button instances

6. **src/pages/DashboardPage.tsx**
   - Action buttons
   - ~3-5 button instances

**Total Button Replacements Needed**: ~25-40 instances

### Inputs to Replace
The following files contain inputs that need to be replaced with `InputV2`:

1. **src/pages/ProjectsPage.tsx**
   - Search input
   - ~1 instance

2. **src/pages/StudyUploadPage.tsx**
   - Study name input
   - Study description textarea
   - ~2 instances (1 input, 1 textarea)

3. **src/pages/OverviewPage.tsx**
   - Filter inputs
   - ~3-5 instances

**Total Input Replacements Needed**: ~6-8 instances

### Textareas to Replace
The following files contain textareas that need to be replaced with `TextareaV2`:

1. **src/pages/StudyUploadPage.tsx**
   - Study description textarea
   - Study context textarea
   - ~2 instances

**Total Textarea Replacements Needed**: ~2 instances

## 📋 Component Replacement Patterns

### Button Pattern
```tsx
// Before
<button className="bg-primary text-white px-6 py-3 rounded-lg">
  Click Me
</button>

// After
import { ButtonV2, Icon } from '@stagwell-marketing-cloud/smc-components'

<ButtonV2 variant="primary" size="medium" onClick={handleClick}>
  <Icon name="icon_name" />
  Click Me
</ButtonV2>
```

### Input Pattern
```tsx
// Before
<input
  type="text"
  value={value}
  onChange={handleChange}
  className="border border-gray-300 rounded-lg px-4 py-2"
/>

// After
import { InputV2 } from '@stagwell-marketing-cloud/smc-components'

<InputV2
  type="text"
  value={value}
  onChange={handleChange}
/>
```

### Textarea Pattern
```tsx
// Before
<textarea
  value={value}
  onChange={handleChange}
  rows={3}
  className="border border-gray-300 rounded-lg px-4 py-2"
/>

// After
import { TextareaV2 } from '@stagwell-marketing-cloud/smc-components'

<TextareaV2
  value={value}
  onChange={handleChange}
  rows={3}
/>
```

## 🎯 Next Steps

1. **Continue Button Replacements**
   - Replace all buttons in StudyUploadPage.tsx
   - Replace all buttons in OverviewPage.tsx
   - Replace all buttons in other pages

2. **Replace Input Components**
   - Replace search input in ProjectsPage.tsx
   - Replace inputs in StudyUploadPage.tsx
   - Replace inputs in OverviewPage.tsx

3. **Replace Textarea Components**
   - Replace textareas in StudyUploadPage.tsx

4. **Test After Each File**
   - Verify buttons work correctly
   - Verify inputs work correctly
   - Verify styling matches design system

## 📊 Progress Summary

- **Header**: ✅ 100% Complete
- **Footer**: ✅ 100% Complete
- **Buttons**: 🔄 ~5% Complete (1 of ~25-40 instances)
- **Inputs**: ⏳ 0% Complete (0 of ~6-8 instances)
- **Textareas**: ⏳ 0% Complete (0 of ~2 instances)

**Overall Phase 2 Progress**: ~30% Complete

## 🔍 Notes

- All Header/Footer imports across pages will automatically use the new SMC components
- Button variants available: `primary`, `secondary`, `tertiary`, `ghost`
- Button sizes available: `xsmall`, `small`, `medium`, `large`
- Icons are available via `Icon` component - check SMC iconography for available icon names
- Input and Textarea components handle styling automatically via SMC design tokens


