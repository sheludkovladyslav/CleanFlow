# CleanFlow Stitch Implementation Plan

## Overview
This plan outlines the implementation of all screens in the CleanFlow business management app to match the Stitch designs exactly. We will:

1. Extract and implement the complete design system from Stitch
2. Create reusable components following Stitch specifications
3. Implement tab-based navigation (fixed bottom Tab Bar as per Stitch docs)
4. Replace all placeholder screens with fully designed implementations
5. Ensure responsive layouts that match the Stitch screenshots

## Design System Implementation

### Color Palette
Based on Stitch design system data:
- Primary Blue: #007aff (override) / #0058bc (system)
- Secondary Green: #34c759 (override) / #006e28 (system)
- Tertiary Indigo: #5856d6 (override) / #4c4aca (system)
- Background/Surface: #faf9fe
- Error Red: #ba1a1a
- Various surface layers and text colors as specified

### Typography
Using Inter font family with these styles:
- Display-lg: 34px, 700w, -0.02em letter spacing
- Headline-lg: 28px, 700w, -0.01em letter spacing
- Headline-md: 22px, 600w
- Headline-sm: 20px, 600w
- Title-lg: 17px, 600w
- Body-lg: 17px, 400w
- Body-md: 15px, 400w
- Label-md: 13px, 500w, 0.01em letter spacing
- Label-sm: 11px, 600w, 0.06em letter spacing

### Spacing (8pt Grid)
- Base: 8px
- Small stack: 4px
- Medium stack: 12px
- Large stack: 24px
- Card padding: 16px
- Mobile margins: 16px
- Gutter: 16px

### Shapes & Roundness
- Small elements (inputs/buttons): 8px radius
- Containers/cards: 24px radius (rounded-xl)
- Status badges: 100% radius (pill-shaped)

### Elevation & Depth
- Level 0 (Base): No shadow
- Level 1 (Cards): 0-4% opacity shadow (0px 4px 12px)
- Level 2 (Modals): 10% opacity shadow (0px 8px 24px)
- Cards use light gray border (#E5E5EA) instead of gray backgrounds

## Reusable Components to Create

### 1. AppButton.js
- Primary: Full-width, Primary Blue background, white text, 50-56px height
- Secondary: Light blue tint or ghost style with 1pt border
- Disabled state support
- Pressable with proper feedback

### 2. AppCard.js
- Rounded-xl corners (24px)
- White background with subtle shadow
- 16px internal padding
- Flexible container for content

### 3. AppInput.js
- Light gray background (#F2F2F7) with 8px radius
- 2pt Primary Blue border on focus
- Label positioned above using label-md style
- Standard input heights

### 4. StatusBadge.js
- Pill-shaped (100% border radius)
- Label-sm typography
- Light background tint of status color (e.g., 10% opacity Green for Paid)
- Status colors: Confirmed, In Progress, Paid, etc.

### 5. AppHeader.js
- Consistent header styling with back button option
- Title styling using headline-md or title-lg
- Optional action buttons

### 6. BottomTabBar.js
- Fixed bottom tab bar as per Stitch design
- Tab icons and labels
- Active/inactive state styling
- Safe area handling

## Screen Implementation Plan

### Navigation Structure
Replace current stack navigator with bottom tab navigator containing:
1. Clients (main/dashboard)
2. Jobs
3. Calendar
4. New Cleaning (FAB button or prominent action)
5. More (navigates to Money Dashboard, Client Details, etc.)

Each screen will implement:
- Safe area views
- Proper headers (where needed)
- Floating action buttons where appropriate
- Scrollable content (ScrollView or FlatList)
- Empty states and loading indicators

### Screen-by-Screen Implementation

#### 1. Clients Screen
- Main dashboard showing client list
- Search bar at top
- Client cards with name, contact info, status indicators
- Floating action button for "New Client"
- Empty state illustration

#### 2. Jobs Screen
- List/timeline of jobs
- Filter options (date, status)
- Job cards with status badges, client info, time/date
- Pull-to-refresh
- Empty state

#### 3. Calendar Screen
- Monthly/weekly calendar view
- Day view with time slots
- Job/event markers on dates
- Navigation arrows for month/week
- Today button
- Floating action button for "New Job"

#### 4. New Cleaning Screen
- Form for scheduling new cleaning
- Client selection/input
- Date/time picker
- Service type selection
- Address input
- Notes field
- Confirm scheduling button

#### 5. Client Details Screen
- Client information header (name, contact)
- Job history list
- Financial summary
- Action buttons (Edit, Schedule Job, Contact)
- Tabbed interface if needed (Overview, Jobs, Invoices)

#### 6. Money Dashboard Screen
- Key metrics cards (Revenue, Expenses, Profit)
- Charts/graphs (if applicable)
- Recent transactions
- Income/expense breakdown
- Date range selector

#### 7. Improved Calendar Screen
- Enhanced calendar with more detailed view
- Possibly day/week/month tabs
- More detailed event information

#### 8. Cleaning Details Screen
- Specific job/cleaning details
- Client information
- Address and map
- Schedule/timing
- Status tracking
- Notes/comments
- Action buttons (Complete, Reschedule, Cancel)

## Implementation Strategy

### Phase 1: Foundation
1. Create theme.js with all colors, typography, spacing constants
2. Set up reusable components (Button, Card, Input, Badge, Header)
3. Implement bottom tab navigation
4. Create assets folder structure for icons/images

### Phase 2: Screen Implementation
1. Clients Screen (main entry point)
2. Jobs Screen
3. Calendar Screen
4. New Cleaning Screen
5. Client Details Screen
6. Money Dashboard Screen
7. Improved Calendar Screen
8. Cleaning Details Screen

### Phase 3: Refinement
1. Ensure responsive layouts
2. Add animations/transitions where appropriate
3. Implement platform-specific adjustments (iOS/Android)
4. Test with actual Stitch screenshots for visual comparison
5. Optimize performance

## Files to Create/Modify

### New Files:
- src/theme/colors.js
- src/theme/typography.js
- src/theme/spacing.js
- src/theme/shapes.js
- src/theme/index.js (combined theme)
- src/components/AppButton.js
- src/components/AppCard.js
- src/components/AppInput.js
- src/components/StatusBadge.js
- src/components/AppHeader.js
- src/components/BottomTabBar.js
- src/components/icons/ (tab icons, etc.)
- src/utils/Dimensions.js (responsive helpers)
- src/utils/PlatformHelpers.js

### Existing Files to Replace:
- screens/ClientsScreen.js
- screens/CleaningDetailsScreen.js
- screens/JobsScreen.js
- screens/NewCleaningScreen.js
- screens/ImprovedCalendarScreen.js
- screens/ClientDetailsScreen.js
- screens/CalendarScreen.js
- screens/MoneyDashboardScreen.js
- screens/DesignSystemScreen.js (may keep for reference)

### Navigation Update:
- Replace App.js stack navigator with bottom tab navigator
- Create navigation/BottowTabNavigator.js

## Success Criteria
- All screens visually match Stitch designs
- Consistent application of design system
- Reusable components used throughout
- Tab navigation works correctly
- Responsive on different screen sizes
- Accessible (proper touch targets, contrast, etc.)
- Follows React Native best practices