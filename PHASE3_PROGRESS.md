# Phase 3: Layout & Structure - Progress Report

## ✅ Completed Tasks

### 1. Table Components Migration
- ✅ **QuestionTable.tsx** - Migrated to SMC `TableV2` components
  - Replaced native `<table>` with `TableV2`, `TableV2Row`, `TableV2Header`, `TableV2Cell`
  - Replaced custom badges with `BadgeV2` component
  - Replaced custom buttons with `ButtonV2` and `Icon` components
  - Maintained all functionality and styling

- ✅ **UserTable.tsx** - Migrated to SMC `TableV2` components
  - Replaced native `<table>` with SMC Table components
  - Replaced sentiment dots with `BadgeV2` component (using status prop)
  - Replaced custom buttons with `ButtonV2` and `Icon` components
  - Maintained all functionality

### 2. Component Updates
- ✅ Fixed BadgeV2 usage (variant: "outlined" instead of "secondary")
- ✅ Fixed BadgeV2 status prop ("danger" instead of "error")
- ✅ All TypeScript errors resolved
- ✅ No linter errors

## 🔄 In Progress

### 3. OverviewPage Tables Migration
- ⏳ **User Level Tab - Respondent Table**
  - Main table structure needs migration to `TableV2`
  - Has SelectV2 filters in header (already migrated)
  - Has expandable rows with nested tables
  - Complex structure requires careful migration

- ⏳ **Theme Level Tab - Theme Table**
  - Main table structure needs migration to `TableV2`
  - Has SelectV2 filter in header (already migrated)
  - Has expandable rows with sample responses
  - Needs migration to SMC Table components

- ⏳ **Nested Tables**
  - Response details tables inside expandable rows
  - Can be migrated after main tables are done
  - Lower priority as they're less visible

## 📋 Pending Tasks

### 4. Card Components Migration
- ⏳ **SessionCard.tsx** - Replace with SMC `Bordered` or Card components
- ⏳ **ThemeCards.tsx** - Replace with SMC Card components
- ⏳ Card-like layouts across pages

### 5. Typography Updates
- ⏳ Replace custom text styling with SMC `TextV2` component
- ⏳ Update headings, labels, and body text
- ⏳ Use SMC typography tokens

### 6. Spacing & Layout Updates
- ⏳ Replace Tailwind spacing utilities with SMC spacing tokens
- ⏳ Use SMC `Flex` and `Grid` components where appropriate
- ⏳ Ensure consistent spacing throughout

## 📊 Migration Statistics

**Components Migrated:**
- QuestionTable.tsx ✅
- UserTable.tsx ✅

**Components Remaining:**
- OverviewPage tables (3 main tables + nested tables)
- SessionCard.tsx
- ThemeCards.tsx
- Typography across all pages
- Spacing/layout updates

## 🎯 Next Steps

1. **Complete OverviewPage Table Migration**
   - Migrate User Level respondent table
   - Migrate Theme Level theme table
   - Handle expandable rows with TableV2Row expandProps

2. **Migrate Card Components**
   - Replace SessionCard with SMC Bordered component
   - Replace ThemeCards with SMC Card components

3. **Update Typography**
   - Replace custom text with TextV2 component
   - Update headings and labels

4. **Update Spacing**
   - Replace Tailwind spacing with SMC tokens
   - Use Flex/Grid components

## 📝 Notes

- OverviewPage tables are complex with expandable rows and nested tables
- Consider migrating main tables first, then nested tables
- TableV2 supports expandable rows via `expandProps` prop
- BadgeV2 status values: 'success', 'warning', 'danger', 'info', 'neutral'
- BadgeV2 variants: 'filled', 'outlined'

## ✅ Quality Checks

- ✅ TypeScript compilation passes
- ✅ No linter errors
- ✅ Components maintain functionality
- ✅ Design system compliance
