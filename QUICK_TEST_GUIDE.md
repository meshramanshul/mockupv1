# Quick Test Guide - Phase 3 Changes

## 🚀 Ready to Test!

**Dev Server**: Running at `http://localhost:5173`

## 📍 Test Page Location

Navigate to the Study Upload page:
1. Go to Projects page: `http://localhost:5173/projects`
2. Click on any project
3. Click "New Study" or navigate to: `/projects/{projectId}/studies/new/upload`

**Direct URL Pattern**: `http://localhost:5173/projects/{projectId}/studies/new/upload`

## ✅ Quick Test Checklist

### 1. Visual Check (30 seconds)
- [ ] Page loads without errors
- [ ] Header looks good (SMC TopNavbarV2)
- [ ] Footer looks good (SMC FooterV2)
- [ ] Form fields are visible and styled correctly
- [ ] No console errors (press F12 to check)

### 2. Input Field Test (1 minute)
- [ ] Type in "Study Name" field - works
- [ ] Type in "Study Description" field - works
- [ ] Type in "Study Context" field - works

### 3. File Upload Test (2 minutes)
- [ ] Click "Upload Survey Data" zone - file picker opens
- [ ] Upload a CSV or XLSX file - file appears in list
- [ ] Click remove (X) button - file is removed
- [ ] Try drag & drop - works
- [ ] Upload a JSON file in "Codeframe" zone - works

### 4. Form Validation Test (1 minute)
- [ ] Leave fields empty and click "Continue to analysis"
- [ ] Error messages appear for required fields
- [ ] Fill required fields - errors clear

### 5. Submit Test (30 seconds)
- [ ] Fill all required fields
- [ ] Click "Continue to analysis"
- [ ] Button shows loading state
- [ ] After 2 seconds, navigates to codeframe-review page

## 🐛 If You See Issues

### Console Errors
- Check browser console (F12)
- Look for import errors
- Look for component errors
- Share error messages

### Visual Issues
- Components not styled correctly
- Spacing looks off
- Colors don't match design system

### Functional Issues
- Inputs not updating
- File uploads not working
- Buttons not responding
- Form validation not working

## 📊 What Was Changed

**StudyUploadPage.tsx** - Complete migration:
- ✅ File uploads → FileZoneV2
- ✅ Input → InputV2  
- ✅ Textareas → TextareaV2
- ✅ Buttons → ButtonV2
- ✅ State management updated for IFile[] structure

## 🎯 Expected Behavior

All form components should:
- Look consistent with SMC design system
- Handle errors gracefully
- Show loading states correctly
- Work with keyboard navigation
- Be accessible (screen reader friendly)

## 💡 Test Tips

1. **Test in different browsers**: Chrome, Firefox, Safari
2. **Test responsive**: Resize browser window
3. **Test keyboard navigation**: Tab through fields
4. **Test error states**: Submit empty form
5. **Test file validation**: Try uploading wrong file types

## ✅ Success Indicators

- ✅ No console errors
- ✅ All form fields work
- ✅ File uploads work (click and drag)
- ✅ Validation works
- ✅ Submit works
- ✅ Navigation works
- ✅ Styling looks good

---

**Ready to test!** Open `http://localhost:5173` and navigate to the Study Upload page.


