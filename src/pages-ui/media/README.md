# Media Page Components

This directory contains the components for the Radha Krishna Temple Media page (`/media`).

## Components Overview

### 1. HeroSection (`HeroSection.tsx`)

- **Purpose**: Main hero section with breadcrumb navigation and page title
- **Features**:
  - Gradient background with temple pattern overlay
  - Breadcrumb navigation (Home > Media)
  - Decorative icon and title
  - AOS animations for smooth entrance effects

### 2. MediaNavigation (`MediaNavigation.tsx`)

- **Purpose**: Tab navigation between different media sections
- **Features**:
  - Three tabs: Print Media, Online Media, Press Releases
  - Active state management
  - Responsive design
  - Smooth transitions

### 3. PrintMediaSection (`PrintMediaSection.tsx`)

- **Purpose**: Displays print media articles and coverage
- **Features**:
  - Grid layout for articles
  - Article cards with images, titles, descriptions, and sources
  - Hover effects and transitions
  - "Load More" functionality
  - Uses existing temple images from `/public/images/`

### 4. OnlineMediaSection (`OnlineMediaSection.tsx`)

- **Purpose**: Displays online media articles and digital publications
- **Features**:
  - Clean card-based layout
  - Article excerpts with source attribution
  - Text-focused design (no images)
  - Responsive grid (1-3 columns)

### 5. PressReleasesSection (`PressReleasesSection.tsx`)

- **Purpose**: Displays official press releases and announcements
- **Features**:
  - 4-column grid layout
  - Date badges on images
  - Press release cards with images
  - Source attribution
  - Uses existing temple images from `/public/images/`

## Page Structure

```
app/media/
├── page.tsx              # Main page component with metadata
└── page.client.tsx       # Client-side component with state management

src/pages-ui/media/
├── HeroSection.tsx       # Hero section with breadcrumb
├── MediaNavigation.tsx   # Tab navigation component
├── PrintMediaSection.tsx # Print media articles
├── OnlineMediaSection.tsx # Online media articles
└── PressReleasesSection.tsx # Press releases
```

## Usage

The media page is accessible at `/media` and includes:

1. **Navigation**: Added to the main navbar (both desktop and mobile)
2. **Responsive Design**: Works on all device sizes
3. **Animations**: Uses AOS (Animate On Scroll) for smooth effects
4. **Content Management**: Currently uses sample data, but structured for easy CMS integration

## Data Structure

All components use sample data arrays that can be easily replaced with API calls or CMS data:

- `printMediaData`: Array of print media articles
- `onlineMediaData`: Array of online media articles
- `pressReleasesData`: Array of press releases

## Styling

- Uses Tailwind CSS for styling
- Follows the existing design system (primary colors, fonts)
- Consistent with other temple pages
- Responsive breakpoints: mobile, tablet, desktop

## Future Enhancements

- Connect to CMS/API for dynamic content
- Add search and filtering functionality
- Implement pagination for large datasets
- Add social sharing features
- Include video content sections
