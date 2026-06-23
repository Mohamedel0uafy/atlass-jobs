# Dark Mode Implementation Guide

## How It Works

The dark mode toggle button in the navbar switches between light and dark themes by:

1. **Toggling the `dark` class** on the `<html>` element
2. **Saving preference** to localStorage
3. **Updating all components** that use dark mode classes

## Visual Indicators

### Light Mode (Default)
- Button shows: 🌙 Moon icon (gray)
- Background: White/Light colors
- Text: Dark colors

### Dark Mode
- Button shows: ☀️ Sun icon (yellow, pulsing)
- Background: Dark gray/Black colors
- Text: Light colors

## Button Features

- **Hover Effect**: Scales up slightly (1.1x)
- **Smooth Transition**: 200ms animation
- **Tooltip**: Shows "Switch to dark/light mode" on hover
- **Pulse Animation**: Sun icon pulses in dark mode for visibility

## Testing Dark Mode

### Manual Test
1. Open the website: http://localhost:5174
2. Look for the moon/sun icon in the navbar (top right)
3. Click the icon
4. The entire page should switch themes instantly
5. Refresh the page - theme should persist

### Browser Console Test
```javascript
// Check current theme
document.documentElement.classList.contains('dark')

// Toggle theme programmatically
document.documentElement.classList.toggle('dark')

// Check localStorage
localStorage.getItem('theme')
```

## Supported Components

All these components support dark mode:

### Pages
- ✅ Landing page
- ✅ Jobs page
- ✅ Contact page
- ✅ Login page
- ✅ Register page

### Components
- ✅ Navbar
- ✅ JobCard
- ✅ Footer
- ✅ Forms (inputs, buttons)
- ✅ Cards

## Dark Mode Classes

### Background Colors
```css
bg-white dark:bg-gray-900        /* Page background */
bg-white dark:bg-gray-800        /* Card background */
bg-bg dark:bg-gray-900           /* Secondary background */
```

### Text Colors
```css
text-navy dark:text-white        /* Headings */
text-text dark:text-gray-300     /* Body text */
text-text-muted dark:text-gray-400  /* Muted text */
```

### Borders
```css
border-border dark:border-gray-700
```

### Buttons
```css
btn-primary                      /* Auto dark mode support */
btn-outline dark:border-teal-light dark:text-teal-light
```

## Customizing Dark Mode

### Add Dark Mode to New Component

```jsx
// Example component
export default function MyComponent() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4">
      <h2 className="text-navy dark:text-white">Title</h2>
      <p className="text-text dark:text-gray-300">Content</p>
    </div>
  )
}
```

### Using Theme Store

```jsx
import { useThemeStore } from '../store/themeStore'

export default function MyComponent() {
  const { isDark, toggleTheme } = useThemeStore()
  
  return (
    <div>
      <p>Current theme: {isDark ? 'Dark' : 'Light'}</p>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  )
}
```

## Troubleshooting

### Dark Mode Not Working

**Issue**: Clicking button doesn't change theme

**Solutions**:
1. Check browser console for errors
2. Verify `themeStore` is initialized in `App.jsx`
3. Clear browser cache and localStorage
4. Restart frontend dev server

```bash
# Clear localStorage in browser console
localStorage.clear()

# Restart frontend
cd frontend
npm run dev
```

### Theme Not Persisting

**Issue**: Theme resets on page refresh

**Solution**: Check if `init()` is called in `App.jsx`:

```jsx
// App.jsx
useEffect(() => {
  initAuth()
  initTheme()  // ← This must be called
  initLanguage()
}, [])
```

### Some Components Not Dark

**Issue**: Some parts stay light in dark mode

**Solution**: Add dark mode classes:

```jsx
// Before
<div className="bg-white text-black">

// After
<div className="bg-white dark:bg-gray-800 text-black dark:text-white">
```

## Color Palette

### Light Mode
- Background: `#EDF2F7` (bg)
- Cards: `#FFFFFF` (white)
- Text: `#1A2744` (navy)
- Muted: `#6B7A99` (text-muted)

### Dark Mode
- Background: `#111827` (gray-900)
- Cards: `#1F2937` (gray-800)
- Text: `#F9FAFB` (gray-100)
- Muted: `#9CA3AF` (gray-400)

## Accessibility

- ✅ ARIA labels on toggle button
- ✅ Keyboard accessible (Tab + Enter)
- ✅ Tooltip on hover
- ✅ High contrast in both modes
- ✅ Smooth transitions (not instant flash)

## Browser Support

- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers
- ✅ Respects system preference on first visit

## System Preference Detection

On first visit, the app checks:
1. Is there a saved preference in localStorage?
2. If not, check system preference: `prefers-color-scheme: dark`
3. Apply the appropriate theme

```javascript
// In themeStore.js
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark)
```
