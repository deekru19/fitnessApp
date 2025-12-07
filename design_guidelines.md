# Design Guidelines: Company Step Challenge Application

## Design Approach

**Selected Framework:** Hybrid approach drawing from **Linear's clean productivity aesthetics** combined with **Strava's fitness-focused data visualization**. This creates a professional internal tool that feels energetic and motivating while maintaining clarity for data-heavy displays.

**Core Principles:**
- Data clarity over decoration
- Motivational but professional tone
- Efficient information density
- Mobile-first responsive design

---

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts) - all UI text
- Accent: Space Grono or similar geometric sans for large numbers/stats

**Type Scale:**
- Hero/Page Title: text-4xl font-bold (36px)
- Section Headings: text-2xl font-semibold (24px)
- Subsection/Card Titles: text-lg font-medium (18px)
- Body Text: text-base (16px)
- Small Labels/Meta: text-sm (14px)
- Micro Text: text-xs (12px)

**Hierarchy:**
- Use font-weight variations (medium/semibold/bold) to create hierarchy
- Large numeric displays (step counts) should be bold and prominent

---

## Layout System

**Spacing Primitives:**
Use Tailwind units: **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-12 (mobile) to py-16 (desktop)
- Card spacing: p-6
- Gap between elements: gap-4 to gap-6

**Container Structure:**
- Max width: max-w-7xl mx-auto
- Side padding: px-4 (mobile) to px-8 (desktop)
- Single-column layout on mobile, multi-column grids on desktop

---

## Page Structure & Components

### 1. Header/Navigation
- Sticky top bar (sticky top-0 z-50)
- Contains: App title/logo (left), "Refresh Now" button (right)
- Height: h-16
- Backdrop blur effect for modern feel

### 2. Hero/Introduction Section
- Compact hero (not full viewport) - approximately 30vh
- Centered content with max-w-3xl
- Title: "Company Step Challenge"
- Subtitle explaining the challenge
- Prominent step count metric or motivational tagline
- NO background image - use clean, minimal design with subtle gradients or solid backgrounds

### 3. Registration Section (for new users)
- Card-based design with rounded-xl borders
- Form layout: Single column on mobile, 2-column on desktop (md:grid-cols-2)
- Input fields:
  - Name input
  - Email input
  - Team/Department (dropdown or text input)
- Large, prominent "Connect Google Fit" button with Google icon
- Use input styling: rounded-lg, px-4 py-3, clear focus states

### 4. Leaderboard Section
**Primary Display:**
- Table on desktop (w-full with responsive overflow)
- Card-based list on mobile
- Columns: Rank, Name, Team, Today's Steps, Total Steps
- Top 3 positions highlighted with subtle visual treatment (border or shadow)
- Alternating row styling for readability
- Header row: sticky top positioning when scrolling

**Table Specifications:**
- Row height: py-4
- Cell padding: px-4
- Number alignment: text-right for step counts
- Large, bold numbers for step counts (text-xl font-bold)

### 5. Visualization Section
**Bar Chart Display:**
- Horizontal layout showing all participants
- Chart container: rounded-lg with subtle border
- Bar heights proportional to step counts
- User names below bars
- Step count labels at top of bars
- Responsive: scrollable horizontally on mobile if needed

**Alternative/Additional Charts:**
- Weekly trend line chart (optional enhancement)
- Team comparison if teams are used

### 6. User Status Indicators
- Success states: Check icons with confirmation text
- Error states: Alert icons with clear error messages
- Sync status: Loading spinners during refresh
- Offline/Error users: Grayed out with "Sync Error" label

---

## Component Specifications

### Buttons
**Primary CTA (Connect Google Fit):**
- Large size: px-8 py-4, rounded-lg
- Icon + text layout (flex items-center gap-2)
- Font: font-semibold text-base

**Secondary Actions (Refresh Now):**
- Medium size: px-6 py-2.5, rounded-md
- Icon optional

**Button States:**
- Include hover, active, and disabled states
- Use opacity or subtle background shifts

### Cards
- Border: rounded-xl with subtle border
- Padding: p-6
- Shadow: subtle (shadow-sm) or none for flat design
- Spacing between cards: space-y-4 or gap-4 in grid

### Form Inputs
- Height: h-12
- Padding: px-4
- Border: rounded-lg
- Labels: text-sm font-medium, mb-2
- Error messages: text-sm below input
- Focus states: ring-2 for clear indication

### Data Display (Stats)
- Large numbers: text-4xl to text-5xl font-bold
- Labels underneath: text-sm uppercase tracking-wide
- Icon + number combination when appropriate

---

## Responsive Breakpoints

**Mobile (< 768px):**
- Single column layouts
- Stack all form fields
- Card-based leaderboard instead of table
- Compact spacing (py-8 instead of py-16)

**Tablet (768px - 1024px):**
- 2-column form layout
- Table view for leaderboard
- Moderate spacing

**Desktop (> 1024px):**
- Full table layout
- Multi-column grids where appropriate
- Maximum spacing for breathing room

---

## Iconography

**Icon Library:** Heroicons (via CDN)
- Trophy/medal icons for leaderboard ranks
- Checkmark for success states
- Alert/warning for errors
- Refresh icon for sync button
- Google "G" logo for OAuth button
- User/team icons for profile displays

**Icon Sizes:**
- Small: w-4 h-4
- Medium: w-5 h-5
- Large: w-6 h-6
- Extra large (decorative): w-8 h-8

---

## Interactive Elements

### Loading States
- Skeleton loaders for leaderboard during initial load
- Spinner for refresh action
- Disabled state for buttons during processing

### Empty States
- Centered message when no users registered
- Clear CTA to register first user
- Friendly, encouraging tone

### Error Handling
- Inline errors below form fields
- Toast/alert for system errors
- "Sync Error" badge in leaderboard for failed syncs
- Retry mechanisms visible and accessible

---

## Accessibility
- All form inputs have associated labels
- Focus states clearly visible on all interactive elements
- Adequate contrast ratios throughout
- Keyboard navigation support
- ARIA labels for icon-only buttons
- Alt text for any decorative elements

---

## Performance Considerations
- Lazy load chart library
- Optimize table rendering for large user lists
- Debounce refresh button to prevent spam
- Progressive enhancement for JavaScript

This design creates a professional, data-focused internal tool that motivates participation while maintaining clarity and usability across all devices.