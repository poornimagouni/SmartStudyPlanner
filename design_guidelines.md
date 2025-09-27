# Smart Study Planner Design Guidelines

## Design Approach
**Selected Approach:** Design System Approach (Material Design)
**Justification:** This is a utility-focused productivity tool where efficiency, learnability, and information organization are paramount. Students need clear visual hierarchy, intuitive interactions, and consistent patterns for daily use.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light Mode: 220 85% 45% (Deep blue for headers, primary actions)
- Dark Mode: 220 70% 65% (Lighter blue for visibility)

**Secondary Colors:**
- Success/Completed: 142 70% 45% (Green for completed tasks)
- Warning/Due Soon: 35 90% 55% (Orange for approaching deadlines)
- Error/Overdue: 0 70% 50% (Red for overdue items)

**Background:**
- Light Mode: 0 0% 98% (Off-white)
- Dark Mode: 220 15% 8% (Dark blue-gray)

**Subject Color Coding:**
- Mathematics: 260 70% 60% (Purple)
- Science: 200 70% 50% (Cyan)
- Languages: 320 60% 55% (Pink)
- History: 25 70% 50% (Brown-orange)

### Typography
**Primary Font:** Inter (Google Fonts)
**Hierarchy:**
- Headers: 600 weight, 1.5rem-2rem
- Body text: 400 weight, 1rem
- Captions/meta: 400 weight, 0.875rem

### Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, h-6, gap-8)
**Grid:** 12-column responsive grid with 4-column sidebar for navigation

### Component Library

**Navigation:**
- Fixed sidebar with collapsible sections (Dashboard, Tasks, Calendar, Goals, Settings)
- Tab-based navigation within main content areas

**Task Components:**
- Task cards with priority indicators (colored left border)
- Compact list view and detailed card view toggle
- Progress indicators using circular progress bars
- Due date badges with color-coded urgency

**Data Displays:**
- Timeline view with horizontal scroll for weekly/monthly planning
- Calendar grid with task dots and completion indicators
- Progress charts using simple bar and donut visualizations
- Study session tracking with time blocks

**Forms:**
- Clean input fields with floating labels
- Dropdown selectors for subjects and priority
- Date/time pickers with calendar overlay
- Toggle switches for task completion

**Overlays:**
- Modal dialogs for task creation/editing
- Slide-out panels for quick task details
- Toast notifications for save confirmations and reminders

### Visual Hierarchy
- Clear section separation using subtle borders and background variations
- Consistent card-based layout for content grouping
- Strategic use of white space for breathing room
- Icon-text combinations for quick scanning

### Responsive Behavior
- Mobile: Single-column stack with bottom navigation
- Tablet: Collapsible sidebar with main content
- Desktop: Fixed sidebar with multi-column content layout

### Key Interactions
- Drag-and-drop for task reordering and scheduling
- One-click task completion with visual feedback
- Quick-add floating action button
- Keyboard shortcuts for power users (Ctrl+N for new task, Space for complete)

### No Images Required
This productivity tool focuses on clean typography, organized data display, and functional interfaces rather than imagery. All visual elements will be created using CSS, icons, and data visualizations.