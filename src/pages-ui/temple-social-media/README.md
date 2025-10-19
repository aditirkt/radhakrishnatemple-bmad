# Temple Social Media - Component Guide

## Hero Section

**Dynamic Carousel Features:**

- 6 rotating festival/event images
- 5-second auto-advance
- Manual navigation via indicators
- Smooth fade transitions
- Full-screen immersive design

**Images Used:**

1. Janmashtami Gallery-1
2. Diwali celebration
3. Highlights from events
4. Janmashtami Gallery-5
5. Diwali festivities
6. Community Gallery-3

## Gallery Section

**12 Curated Images** organized by:

- **Festival**: Janmashtami, Diwali, festive celebrations
- **Cultural**: Performances, programs, rituals
- **Spiritual**: Sacred gatherings, devotional events
- **Community**: Unity moments, joyful celebrations

**Interactive Features:**

- Category filtering
- Hover effects with overlays
- Full-screen lightbox view
- Responsive grid (1-4 columns)
- Call-to-action buttons

## Component Structure

```
HeroSection (Client Component)
├── Image Carousel (6 images)
├── Content Overlay
│   ├── Title
│   ├── Subtitle
│   ├── Description
│   └── Decorative Elements
├── Navigation Indicators
└── Scroll Indicator

GallerySection (Client Component)
├── Section Header
├── Category Filter (5 categories)
├── Image Grid (12 images)
│   └── Lightbox Modal
└── Call-to-Action Section
```

## Usage

Both components are client-side rendered ('use client') and integrated in:
`app/temple-social-media/page.client.tsx`

Order:

1. Navbar
2. **HeroSection** ← New enhanced version
3. **GallerySection** ← New component
4. YoutubeSection
5. InstagramSection
6. FacebookSection
7. TwitterSection
8. WhatsappSection
9. CTASection
10. Footer
