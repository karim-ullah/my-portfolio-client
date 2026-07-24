# Karim Ullah Portfolio

A modern, responsive personal portfolio for Karim Ullah, built as a full-stack developer profile with polished sections, reusable content data, and dynamic project detail pages.

## Overview

This portfolio presents Karim Ullah as a Full-Stack Developer focused on the MERN stack, React, Next.js, TypeScript, Node.js, Express, and MongoDB. The site is designed to feel clean, professional, and easy to maintain.

## Tech Stack

- Next.js App Router
- React
- Tailwind CSS
- HeroUI
- Framer Motion
- React Icons

## Sections

- Sticky responsive navbar with active section indicator
- Hero section with professional photo, resume CTA, and social buttons
- Stats section
- About Me section with editable temporary biography content
- Skills section grouped by category
- Services section
- Featured Projects section
- Dynamic project detail pages
- Contact section with validation-ready form UI
- Compact footer with navigation and social links

## Project Structure

```txt
src/
  app/
    page.js
    layout.js
    globals.css
    projects/[slug]/page.js
  components/
    Home/
    shared/
  data/
    portfolio.js
public/
  resume.pdf
```

Most editable portfolio content lives in:

```txt
src/data/portfolio.js
```

Update this file to change profile details, navigation links, social links, stats, skills, services, projects, contact details, and WhatsApp URL generation.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

On Windows PowerShell, if script execution blocks `npm`, use:

```bash
npm.cmd run dev
```

Open:

```txt
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production server after building.

```bash
npm run lint
```

Runs ESLint.

## Editable Placeholders

Replace these before publishing:

- `public/resume.pdf` with the final resume file
- Social links in `src/data/portfolio.js`
  - `[GITHUB_URL]`
  - `[LINKEDIN_URL]`
  - `[TWITTER_URL]`
  - `[FACEBOOK_URL]`
- Project GitHub and live preview URLs
- Temporary About Me biography content
- Any project descriptions/images that should reflect real work

## Contact Form

The contact form UI includes:

- Name, email, subject, and message fields
- Client-side validation
- Loading state
- Clear placeholder error state

No email provider is connected yet. To make submissions work, connect one of these in `src/components/Home/Contact.jsx`:

- Formspree
- EmailJS
- Resend
- A custom Next.js API route

The current form intentionally does not show a fake success message before a real integration exists.

## Deployment

The project can be deployed to Vercel or any platform that supports Next.js.

Recommended deployment checks:

```bash
npm run lint
npm run build
```

On Windows PowerShell:

```bash
npm.cmd run lint
npm.cmd run build
```

## Notes

- Remote images are handled with `next/image`.
- Project details are generated from centralized data using `/projects/[slug]`.
- Framer Motion animations are subtle and respect reduced-motion preferences.
- Keep personal links and project URLs accurate; do not leave placeholder URLs in production.
