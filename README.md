# Zouhair Nasser Portfolio

A personal portfolio website built with Astro, Tailwind CSS, and modern web tooling.

## Overview

This project showcases the work, experience, and contact details of a web developer. The site is a static portfolio with a clean layout, responsive design, and content-driven structure.

## Features

- Built with **Astro** for fast static site rendering
- Uses **Tailwind CSS** via `@tailwindcss/vite`
- Includes **sitemap generation** via `@astrojs/sitemap`
- Content is managed in a single data file for easy updates
- Performance-first frontend with accessible page structure

## Tech Stack

- Astro
- Tailwind CSS
- Vite
- @astrojs/sitemap
- Fontsource fonts

## Project Structure

- `src/pages/index.astro` — main homepage layout
- `src/layouts/Base.astro` — base layout wrapper
- `src/components` — portfolio sections such as Hero, Work, About, Experience, Contact
- `src/islands` — interactive island components used on the page
- `src/data/portfolio.ts` — primary content source for profile, projects, experience, stack, and contact details
- `public/` — static assets and images

## Getting Started

### Install dependencies

```bash
npm install
```

### Start local development

```bash
npm run dev
```

Open the local URL shown in the terminal to preview the site.

### Build for production

```bash
npm run build
```

### Preview production build locally

```bash
npm run preview
```

## Editing Content

Most portfolio content is centralized in `src/data/portfolio.ts`.
Update this file to change:

- name, title, and personal summary
- hero statement and CTA links
- project list and featured work
- experience timeline
- technology stack
- contact information

## Deployment

The site is configured as a static Astro project and can be deployed to any static hosting platform that supports Astro, such as Vercel, Netlify, or Cloudflare Pages.

## Notes

- The site `site` URL is currently set to `https://me.zouhair-nasser-ite.workers.dev/` in `astro.config.mjs`.
- Fonts are loaded using `@fontsource-variable` packages in the project dependencies.

## Contact

- Email: `zouhair.nasser.ite@gmail.com`
- GitHub: https://github.com/ZouhairITE
- LinkedIn: https://linkedin.com/in/zouhair-nasser
