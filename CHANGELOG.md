# Changelog

All notable changes to the peace project will be documented in this file.

## [0.3.0] - 2026-12-29

### Changed
- New visual design: four rings around the heart, one for each barrier to peace, and structures and mindsets side by side
- Rubik as the typeface, with Latin, Cyrillic, Arabic and Hebrew letters, included in the build instead of fetched from Google

### Added
- Menu button on small screens, language names in their own scripts, and a print layout

## [0.2.0] - 2026-12-29

### Added
- Links to the sister site, faith for peace

### Changed
- License: 0BSD for code, CC0 1.0 for texts and symbols
- The footer is now translated

## [0.1.3] - 2025-01-08

### Added
- Analysis section

### Changed
- Expanded take action section 

## [0.1.2] - 2025-01-01

### Added
- Understanding section

### Changed
- Replaced Common Ground with Understanding

### Removed
- Current Conflicts for now

## [0.1.1] - 2024-12-28

### Added
- GitHub Pages deployment configuration
- Root redirect to default locale (/en)
- Proper base path handling for GitHub Pages

### Changed
- Simplified Discord server messaging across all languages
- Fixed Link component usage to follow Next.js best practices
- Optimized internalization setup for static export

### Technical
- Set up GitHub Actions workflow for automated deployment
- Configured Next.js for static HTML export
- Added post-build script for handling redirects
- Added .nojekyll file to prevent GitHub Pages Jekyll processing

## [0.1.0] - 2024-12-27

### Added
- Initial project setup with Next.js, TypeScript, and Tailwind CSS
- Internationalization support for multiple languages (en, uk, ru, zh, ar, es, fr, de, he)
- Basic website structure with three main sections:
  - Common Ground
  - Current Conflicts
  - Take Action
- Homepage with minimalist design and clear message
- Take Action page with inner peace focus
- Mobile-responsive header with peace message
- Language switcher component
- Basic routing structure
- Project documentation (README, CHANGELOG, CONTRIBUTING)

### Technical
- Set up Next.js 14 with App Router
- Implemented next-intl for internationalization
- Added Tailwind CSS for styling
- Created base component structure
- Set up development environment configurations
