# VCE CMS Architecture

This project is a Next.js 15 App Router application with Payload CMS 3.x embedded in the same runtime.

## Public Website

- `src/app/(site)` contains the public routes.
- `src/components` contains reusable layout, navigation, cards, gallery and search UI.
- `src/seed/vce-data.ts` is a local fallback dataset sourced from the current VCE homepage snapshot and used before the CMS is seeded.
- `src/app/robots.ts` and `src/app/sitemap.ts` provide SEO infrastructure.

## CMS

- Payload admin is mounted at `/admin`.
- REST API is mounted under `/api`.
- GraphQL is mounted at `/api/graphql`.
- `src/payload/collections` defines structured content for departments, faculty, courses, events, news, notices, research, placements, gallery, videos, downloads, calendar and FAQ.
- `src/payload/globals/SiteSettings.ts` manages global navigation and institution metadata.

## Content Migration

The current `vce.ac.in` navigation should be migrated into structured records instead of recreated as deep dropdowns:

- Existing static pages become CMS pages or downloads.
- Repeated notice-board entries become `notices`.
- Department microsites become `departments`, `faculty`, `courses`, `events`, `news`, `downloads`, and `gallery-images`.
- Placement pages become `placement-statistics`, `recruiters`, `news`, and `downloads`.

## Deployment

- Vercel can host the Next.js/Payload app.
- PostgreSQL is required through `DATABASE_URI`.
- Docker support is provided for local or container deployment.