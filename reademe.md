# URL Path Converter

A simple web-based tool to convert between Windows paths and URL formats with SMB server support.

## Overview

Convert Windows backslash paths to forward slash URLs and vice versa. Optionally add SMB protocol prefix for server connections.

## Features

### Core Functionality
- Bidirectional path conversion: Windows format ↔ URL format
- Backslash (`\`) to forward slash (`/`) conversion
- Optional SMB protocol prefix (`smb://`)
- Clipboard copy functionality
- Real-time conversion

### User Interface
- Clean, minimal design using Pico CSS
- Dark mode toggle
- Responsive layout
- Convert From / Convert To selector
- Server URL checkbox option

## Technical Specifications

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **CSS Framework**: Pico CSS (classless CSS framework)
- **Theme**: Pico CSS with built-in dark mode support
- **APIs**: Clipboard API for copy functionality

### Layout Structure

**Header (GNB)**
- Site title/logo (left-aligned)
- Dark mode toggle button (right-aligned)

**Main Content**
- Conversion direction selector (Convert From / Convert To)
- Input textarea with label
- Output textarea with label (read-only)
- Server URL checkbox
- Copy to clipboard button

**Footer**
- Optional: Version info or credits

## Conversion Logic

### Basic Conversion Rules

**Windows to URL:**
```
Input:  \\server\folder\file.txt
Output: //server/folder/file.txt
```

**Windows to SMB URL (Server URL checked):**
```
Input:  \\server\folder\file.txt
Output: smb://server/folder/file.txt
```

**URL to Windows:**
```
Input:  //server/folder/file.txt
Output: \\server\folder\file.txt
```

**SMB URL to Windows:**
```
Input:  smb://server/folder/file.txt
Output: \\server\folder\file.txt
```

### Edge Cases
- Handle mixed slashes in input
- Trim whitespace from input
- Preserve multiple consecutive slashes if needed
- Handle empty input gracefully

## User Interactions

### Input Methods
1. Type directly into input field
2. Paste from clipboard (Ctrl+V / Cmd+V)
3. Drag and drop text (optional enhancement)

### Output Actions
1. Automatic real-time conversion
2. Copy button with visual feedback
3. Success toast/notification on copy

### Settings
- Dark mode persists via localStorage
- Conversion direction persists via localStorage (optional)
- Server URL checkbox state persists via localStorage (optional)

## Implementation Details

### File Structure
```
url-path-converter/
├── index.html          # Main HTML file
├── style.css           # Custom styles (minimal, supplements Pico CSS)
├── script.js           # JavaScript logic
└── README.md           # Project documentation
```

### Key Components

**HTML Structure:**
- Use semantic HTML5 elements
- Leverage Pico CSS default styling (minimal custom classes)
- Form elements for conversion interface
- Button elements for actions

**JavaScript Functions:**
- `convertPath()`: Main conversion logic
- `copyToClipboard()`: Clipboard API wrapper
- `toggleDarkMode()`: Theme switcher
- `savePreferences()`: localStorage handler
- Event listeners for real-time updates

**CSS Customization:**
- Minimal custom CSS on top of Pico CSS
- Custom properties for brand colors (if needed)
- Responsive adjustments for mobile devices

## User Experience

### Visual Feedback
- Copy button state change on click ("Copy" → "Copied!")
- Input/output fields clearly labeled
- Disabled state for output field (read-only)
- Smooth transitions for dark mode toggle

### Accessibility
- Proper ARIA labels
- Keyboard navigation support
- Focus states visible
- High contrast in both themes

### Performance
- Instant conversion (no backend required)
- Lightweight (single page, minimal dependencies)
- Works offline after initial load

## Future Enhancements (Optional)

- Batch conversion (multiple paths at once)
- Conversion history
- Custom protocol prefix options (ftp://, file://, etc.)
- Export results to file
- URL encoding/decoding option
- Path validation with error messages

## Browser Compatibility

- Modern browsers with ES6+ support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Clipboard API support required for copy functionality

## Deployment

- Static hosting (Netlify, Vercel, GitHub Pages)
- No backend required
- Single HTML file option for maximum portability
- CDN delivery for Pico CSS

## Success Metrics

- Fast conversion (<100ms)
- Intuitive UX (minimal learning curve)
- Mobile-friendly responsive design
- Accessible (WCAG 2.1 AA compliance)