# Responsive Design, Dark Mode & Language Switching - Implementation

## Features Implemented

### 1. Responsive Navigation Bar
- **Desktop**: Full horizontal menu with all links visible
- **Mobile**: Hamburger menu with collapsible navigation
- **Navigation Links**: Home, Job Offers, Contact
- **Breakpoint**: `md` (768px) - switches between mobile and desktop layouts

### 2. Dark Mode
- **Toggle Button**: Sun/Moon icon in navbar (both desktop and mobile)
- **Persistence**: Theme preference saved in localStorage
- **Auto-detection**: Respects system preference on first visit
- **Smooth Transitions**: All color changes animated
- **Coverage**: All pages and components support dark mode

### 3. Language Switching (French/Arabic)
- **Languages**: French (default) and Arabic
- **UI Elements**: 
  - Desktop: Globe icon with flag dropdown
  - Mobile: Full language selector buttons
- **RTL Support**: Automatic right-to-left layout for Arabic
- **Persistence**: Language preference saved in localStorage
- **Translations**: All UI text translated

### 4. Responsive Design
- **Mobile-First**: Optimized for phones (320px+)
- **Tablet**: Adjusted layouts for medium screens (768px+)
- **Desktop**: Full-width layouts for large screens (1024px+)
- **Touch-Friendly**: Larger tap targets on mobile
- **Flexible Grids**: Job cards adapt from 1 to 3 columns

## Files Created

### Store Management
1. **`frontend/src/store/themeStore.js`**
   - Dark mode state management
   - Theme toggle functionality
   - localStorage persistence
   - System preference detection

2. **`frontend/src/store/languageStore.js`**
   - Language state management (fr/ar)
   - Translation function
   - RTL/LTR direction switching
   - localStorage persistence

### Pages
3. **`frontend/src/pages/public/Contact.jsx`**
   - Contact form
   - Contact information display
   - Fully responsive
   - Dark mode support
   - Bilingual (fr/ar)

## Files Modified

### Core Application
1. **`frontend/src/App.jsx`**
   - Added store initialization on mount
   - Added Contact route
   - Imports for theme and language stores

2. **`frontend/tailwind.config.js`**
   - Enabled dark mode with `class` strategy
   - Allows toggling via className

3. **`frontend/src/index.css`**
   - Added dark mode variants for all components
   - Dark mode colors for buttons, cards, inputs
   - Smooth transitions

### Components
4. **`frontend/src/components/ui/Navbar.jsx`**
   - Complete redesign with responsive layout
   - Mobile hamburger menu
   - Dark mode toggle button
   - Language selector (desktop dropdown, mobile buttons)
   - Smooth animations and transitions

5. **`frontend/src/components/ui/JobCard.jsx`**
   - Added dark mode color variants
   - Maintained responsive layout

6. **`frontend/src/pages/public/Landing.jsx`**
   - Added translation support
   - Dark mode color variants
   - Improved mobile responsiveness
   - Flexible search bar layout

## Color Scheme

### Light Mode
- Background: `#EDF2F7` (bg)
- Cards: `#FFFFFF` (white)
- Text: `#1A2744` (navy)
- Accent: `#26A69A` (teal)

### Dark Mode
- Background: `#111827` (gray-900)
- Cards: `#1F2937` (gray-800)
- Text: `#F9FAFB` (gray-100)
- Accent: `#00ACC1` (teal-light)

## Responsive Breakpoints

```css
/* Mobile: default (< 768px) */
/* Tablet: md (>= 768px) */
/* Desktop: lg (>= 1024px) */
```

## Usage

### Initialize Stores
The stores are automatically initialized in `App.jsx` on mount:
```javascript
useEffect(() => {
  initAuth()
  initTheme()
  initLanguage()
}, [])
```

### Toggle Dark Mode
```javascript
const { isDark, toggleTheme } = useThemeStore()
<button onClick={toggleTheme}>Toggle Theme</button>
```

### Switch Language
```javascript
const { language, setLanguage, t } = useLanguageStore()
<button onClick={() => setLanguage('ar')}>العربية</button>
<button onClick={() => setLanguage('fr')}>Français</button>
```

### Use Translations
```javascript
const { t } = useLanguageStore()
<h1>{t('home')}</h1>
```

## Testing Checklist

- [ ] Navbar displays correctly on mobile (< 768px)
- [ ] Navbar displays correctly on desktop (>= 768px)
- [ ] Hamburger menu opens/closes on mobile
- [ ] Dark mode toggle works
- [ ] Dark mode persists after page reload
- [ ] Language switch works (fr/ar)
- [ ] Arabic displays RTL layout
- [ ] Language persists after page reload
- [ ] All pages are responsive
- [ ] Contact form is accessible
- [ ] Job cards adapt to screen size
- [ ] Search bar is usable on mobile

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support

## Accessibility

- Semantic HTML elements
- ARIA labels on icon buttons
- Keyboard navigation support
- Focus indicators
- Color contrast meets WCAG AA standards
- Touch targets >= 44x44px on mobile
