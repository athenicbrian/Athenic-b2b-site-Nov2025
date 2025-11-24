# Athenic Finance Website Clone - Phase 1

This is a pixel-perfect clone of https://www.athenic.finance built with Next.js, TypeScript, and Tailwind CSS.

## Project Structure

```
├── app/
│   ├── components/          # React components for each section
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── StatsSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── SolutionsSection.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── FeatureBlocks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CollaborationSection.tsx
│   │   ├── ValuesSection.tsx
│   │   ├── TeamSection.tsx
│   │   ├── CareersCTA.tsx
│   │   ├── FinalCTA.tsx
│   │   └── Footer.tsx
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main homepage
│   ├── globals.css          # Tailwind CSS imports
│   └── original.css         # Original CSS from athenic.finance
├── public/
│   └── assets/
│       └── original/        # All downloaded images and icons
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Assets

All images and icons have been downloaded to `/public/assets/original/`:
- Logo and branding images
- Hero section images (stars, gradients, circles)
- Feature icons (arrows, pie chart, shield, target, user, smile)
- Section images (woman-laptop, two-women-laptop, solutions-image, etc.)
- Testimonial avatars
- Footer logos and social icons
- CTA map image

## CSS

The original CSS from athenic.finance has been downloaded and is imported in `app/original.css`. This ensures pixel-perfect styling matches the original site.

## Components

Each section of the homepage has been broken into separate components:
- **Navbar**: Navigation bar with logo and CTA buttons
- **Hero**: Main banner section with headline and gradient backgrounds
- **StatsSection**: Statistics display (0% fees, 255 cryptocurrencies, etc.)
- **FeaturesSection**: "We are more than just modern finance" section with feature cards
- **SolutionsSection**: "How we can help you" with product carousel
- **WhyChooseUs**: Scrolling text animation section
- **FeatureBlocks**: Three feature blocks with images
- **Testimonials**: Customer testimonials carousel
- **CollaborationSection**: "Success hinges on collaboration" CTA
- **ValuesSection**: Dark section with company values
- **TeamSection**: Team member showcase
- **CareersCTA**: Careers call-to-action with images
- **FinalCTA**: Final CTA with world map background
- **Footer**: Footer with links, social icons, and disclaimer

## Next Steps (Phase 2)

In Phase 2, we will:
- Replace all copy with new B2B-focused content
- Keep the same structure and styling
- Update headings, descriptions, and CTAs

## Notes

- All copy matches the original site exactly (as per Phase 1 requirements)
- Original CSS classes are preserved for maximum fidelity
- Images are loaded from local `/public/assets/original/` directory
- The site uses the same fonts (Lato and Inter) as the original

