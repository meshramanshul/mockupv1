# Phase 3 Testing Checklist - StudyUploadPage

## 🧪 Testing Guide

### Prerequisites
- ✅ Dev server should be running at `http://localhost:5173`
- ✅ Navigate to: `/projects/{projectId}/studies/new/upload`

### Test Scenarios

#### 1. ✅ Page Load Test
- [ ] Page loads without errors
- [ ] Header (TopNavbarV2) renders correctly
- [ ] Footer (FooterV2) renders correctly
- [ ] Page title "Create Quant Study" is visible
- [ ] All form fields are visible

#### 2. ✅ Input Field (Study Name) Test
- [ ] Input field is visible with label "Quant Study Name"
- [ ] Required indicator (*) is visible
- [ ] Placeholder text shows: "e.g., Customer Journey Quant Study"
- [ ] Can type in the input field
- [ ] Text appears as you type
- [ ] Input has correct styling (SMC design system)

**Error State Test:**
- [ ] Leave field empty and try to submit
- [ ] Error message appears: "Study name is required"
- [ ] Input field shows error styling (red border)
- [ ] Type text - error clears automatically

#### 3. ✅ Textarea Field (Study Description) Test
- [ ] Textarea is visible with label "Study Description"
- [ ] Required indicator (*) is visible
- [ ] Placeholder text shows: "Describe the study objectives and scope."
- [ ] Can type multiple lines
- [ ] Text appears as you type
- [ ] Textarea has correct styling (SMC design system)

**Error State Test:**
- [ ] Leave field empty and try to submit
- [ ] Error message appears: "Study description is required"
- [ ] Textarea shows error styling (red border)
- [ ] Type text - error clears automatically

#### 4. ✅ File Upload - Survey File Test
- [ ] FileZone component is visible
- [ ] Title shows: "Upload Survey Data (CSV/Excel)"
- [ ] Required indicator (*) is visible
- [ ] Support message shows: "CSV, XLSX files up to 10MB"
- [ ] Drag & drop zone is visible

**Upload Test:**
- [ ] Click to upload - file picker opens
- [ ] Select a CSV file - file appears in list
- [ ] Select an XLSX file - file appears in list
- [ ] Try to select invalid file (e.g., .txt) - error appears
- [ ] Drag and drop a CSV file - file appears in list
- [ ] Drag and drop an XLSX file - file appears in list

**File List Test:**
- [ ] Uploaded file shows in file list
- [ ] File name is visible
- [ ] File size is visible
- [ ] Remove button (X) is visible
- [ ] Click remove - file is removed
- [ ] After removal, upload zone appears again

**Error State Test:**
- [ ] Try to submit without file
- [ ] Error message appears: "Survey data file is required"
- [ ] FileZone shows error styling

#### 5. ✅ File Upload - Codeframe File Test
- [ ] FileZone component is visible
- [ ] Title shows: "Upload Codeframe (JSON)"
- [ ] No required indicator (optional field)
- [ ] Support message shows: "JSON file with theme taxonomy"

**Upload Test:**
- [ ] Click to upload - file picker opens
- [ ] Select a JSON file - file appears in list
- [ ] Try to select invalid file (e.g., .txt) - error appears
- [ ] Drag and drop a JSON file - file appears in list

**File List Test:**
- [ ] Uploaded file shows in file list
- [ ] File name is visible
- [ ] File size is visible
- [ ] Remove button (X) is visible
- [ ] Click remove - file is removed

#### 6. ✅ Textarea Field (Study Context) Test
- [ ] Textarea is visible with label "Quant Study Context"
- [ ] Info tooltip icon is visible (ℹ️)
- [ ] Hover over info icon - tooltip shows: "Provide additional context for the AI Agent"
- [ ] Support message shows below: "This context helps the AI agent..."
- [ ] Placeholder text shows
- [ ] Can type multiple lines
- [ ] Text appears as you type
- [ ] No required indicator (optional field)

#### 7. ✅ Button Components Test

**Cancel Button:**
- [ ] Cancel button is visible
- [ ] Button has secondary styling
- [ ] Click cancel - navigates back to project page
- [ ] Form data is not saved

**Submit Button:**
- [ ] Submit button is visible
- [ ] Button has primary styling
- [ ] Button text: "Continue to analysis"
- [ ] Icon (flash) is visible in button

**Loading State Test:**
- [ ] Fill all required fields
- [ ] Click submit button
- [ ] Button shows loading state (spinner)
- [ ] Button text changes to "Processing..."
- [ ] Button is disabled during processing
- [ ] After 2 seconds, navigates to codeframe-review page

**Disabled State Test:**
- [ ] With missing required fields, button is enabled (validation happens on submit)
- [ ] During processing, button is disabled

#### 8. ✅ Form Validation Test

**Required Fields:**
- [ ] Study Name: Empty → Error on submit
- [ ] Study Description: Empty → Error on submit
- [ ] Survey File: Not uploaded → Error on submit
- [ ] Codeframe File: Not uploaded → No error (optional)

**File Type Validation:**
- [ ] Survey File: Upload .txt → Error appears
- [ ] Survey File: Upload .csv → Success
- [ ] Survey File: Upload .xlsx → Success
- [ ] Codeframe File: Upload .txt → Error appears
- [ ] Codeframe File: Upload .json → Success

**Form Submission:**
- [ ] Fill all required fields correctly
- [ ] Click submit
- [ ] Form validates successfully
- [ ] Study is created
- [ ] Navigation occurs to codeframe-review page

#### 9. ✅ Visual/Design System Test
- [ ] All components use SMC design tokens
- [ ] Colors match SMC design system
- [ ] Spacing is consistent
- [ ] Typography matches SMC design system
- [ ] Form fields have consistent styling
- [ ] Error states are visually clear
- [ ] Loading states are visually clear
- [ ] Responsive design works (test on mobile/tablet)

#### 10. ✅ Browser Console Test
- [ ] Open browser console (F12)
- [ ] Check for any errors
- [ ] Check for any warnings
- [ ] No React errors
- [ ] No TypeScript errors
- [ ] No SMC Components errors

## 🐛 Common Issues & Solutions

### Issue: FileZone not showing file list
**Solution**: Check that `value` prop is set correctly and `onChange` handler updates state

### Issue: Input/Textarea not updating
**Solution**: Ensure `onChange` handler receives `ChangeEvent` and updates state with `e.target.value`

### Issue: Error messages not showing
**Solution**: Check that `errorMessage` prop is passed correctly and state is updated

### Issue: Button loading state not working
**Solution**: Use `isLoading` prop (not `loading`) and ensure state updates correctly

### Issue: Form submission not working
**Solution**: Check that validation logic works with new file structure (`IFile[]` instead of `File | null`)

## ✅ Success Criteria

All tests should pass:
- ✅ Form fields render correctly
- ✅ Form validation works
- ✅ File uploads work (click and drag & drop)
- ✅ Error states display correctly
- ✅ Loading states work
- ✅ Form submission works
- ✅ Navigation works
- ✅ No console errors
- ✅ Design system compliance

## 📝 Notes

- FileZoneV2 handles file validation automatically based on `accept` prop
- FileZoneV2 shows file list automatically when files are uploaded
- InputV2 and TextareaV2 handle error states automatically
- ButtonV2 loading state is handled by `isLoading` prop
- All components use SMC design tokens automatically


