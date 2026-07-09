# Database Schema

Payload creates PostgreSQL tables from collection definitions.

Core relationships:

- `departments` has many `faculty`, `courses`, `events`, and `news`.
- `faculty` belongs to `departments` and has many `research-publications`.
- `research-projects` links to `faculty` and `departments`.
- `placement-statistics` has many `recruiters`.
- `events` has many `gallery-images`.
- `downloads` can be categorized and optionally linked to `departments`.

Role model:

- `super-admin`
- `administrator`
- `department-admin`
- `faculty-editor`
- `content-editor`
- `public-user`

Public read access is enabled for website content. Mutating access is restricted to authenticated editorial roles.