# Design Brief: Jay Makwana Creative Portfolio

## Overview
Premium creative portfolio for designer and AI creator. Dark cinematic luxury aesthetic with neon sophistication, showcasing graphic design and AI-powered creative work. Canvas-driven hero, glassmorphic components, choreographed motion.

## Aesthetic Direction
Dark cinematic luxury studio. Inspired by Spotify premium design, Apple editorial craftsmanship. Every surface intentional. Zero generic defaults. Neon glow accents signal interactivity and premium status.

## Palette (OKLCH)

| Semantic           | OKLCH L C H      | Hex         | Role                          |
|--------------------|------------------|-------------|-------------------------------|
| background         | 0.06 0 0         | #0a0a0a     | Deep void base               |
| foreground         | 0.92 0 0         | #ebebeb     | Primary text                 |
| card               | 0.12 0.005 258   | #1a1a2e     | Card/layer base              |
| primary (gold)     | 0.75 0.2 53      | #f4d03f     | CTAs, highlights             |
| secondary (red)    | 0.5 0.15 15      | #8b2e2e     | Accents, emphasis            |
| accent (gold)      | 0.68 0.22 50     | #ffd700     | Interactive elements         |
| destructive        | 0.58 0.25 15     | #dc143c     | Critical actions             |
| border             | 0.18 0.002 260   | #2a2a3e     | Subtle dividers              |
| muted              | 0.2 0 0          | #333333     | Secondary text               |

## Typography

| Category   | Font               | Weight | Scale  | Usage                    |
|------------|-------------------|--------|--------|--------------------------|
| Display    | Fraunces Serif     | 700    | 3.5rem | H1, hero branding       |
| Body       | GeneralSans        | 400    | 1rem   | Body copy, interface    |
| Emphasis   | GeneralSans        | 600    | 1rem   | Labels, CTAs             |
| Mono       | JetBrainsMono      | 400    | 0.875rem | Code snippets        |

## Structural Zones

| Zone       | Treatment                                 | Layer   |
|-----------|-------------------------------------------|---------|
| Navbar    | Glassmorphic, fixed, gold accent glow    | overlay |
| Hero      | Canvas particles, deep background, text | hero    |
| Portfolio | Card grid, glassmorphic, glow on hover  | content |
| Contact   | Glassmorphic form, red accent emphasis  | content |
| Footer    | Subtle dark, understated elegance        | footer  |

## Component Patterns
- **Buttons**: Glassmorphic base, gold glow on hover, scale transition
- **Cards**: 0.12 OKLCH background, 0.1 opacity, blur(12px), subtle border
- **Text Accents**: Gold (#ffd700) for primary CTAs, red (#dc143c) for secondary emphasis
- **Links**: Gold underline on hover, smooth transition

## Motion & Animation
- **Entrance**: fade-in-up on scroll (600ms, ease-out)
- **Hover**: scale(1.05) + glow shadow, 200ms transition
- **Continuous**: float-subtle on hero text (4s loop)
- **Interaction**: scale-in on click (300ms ease-out)

## Elevation & Depth
Three-layer model: (1) flat card 0.12 OKLCH, (2) elevated shadow-lg, (3) highest glow neon accent. Glassmorphism creates visual separation without hard lines.

## Constraints
- No gradients on text (crisp legibility)
- Glow effects sparingly (only on CTAs, hover states, hero)
- Opacity over color (neon authenticity)
- Smooth cubic-bezier curves (not linear)

## Signature Detail
Animated particle canvas in hero section — unique cinematic depth. Gold neon glow cascades on interactive surfaces. Fixed glassmorphic navbar with micro-animations on scroll.

## Responsive Breakpoints
Mobile-first: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`

## Learnings
- Glassmorphism + neon glow + dark background = premium perception
- Serif display + sans body fonts create editorial contrast
- Canvas particles ground the cinematic aesthetic authentically
- Motion choreography (fade-in-up staggered) guides visual hierarchy
