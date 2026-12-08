# Vasile Hij — Personal Portfolio

Personal portfolio site for Vasile Hij, backend developer (Python & Django): data integrations, data quality, Airflow pipelines, databases, and AI agents with LLM orchestration.
Live at [vasilehij.com](https://vasilehij.com)

## Stack for this portfolio site

- HTML5, CSS3, vanilla JavaScript
- Nginx (local dev via Docker)
- AWS Amplify (CI/CD + hosting)
- AWS Route 53 (DNS)
- Formspree (contact form)

## Features

- Separate pages: About (home), Stack, Experience, Projects, Education, Contact, with the current page marked in the header; on phones the menu shows an icon per page
- Previous/Next links above the footer, built from the same page list as the menu and looping (Contact → About)
- Light / auto / dark theme switch ("auto" follows the OS by default), saved in localStorage, with no flash of the wrong theme on load; keyboard-operable (arrow keys)
- Project illustrations in light and dark variants that follow the theme
- Layout adapted from the [Peaky](https://github.com/aymu-dev/peaky-astro-template) template (MIT, © Aymu), ported to plain HTML/CSS: Inter + JetBrains Mono fonts, the purple palette of the previous design with a glow, rounded cards, pill tags, plus a matching light palette
- Sticky header, fade-up reveal on scroll (off with reduced motion or no JS)
- Experience as a career timeline card: a bar per job (duration and Current/Past computed from the dates), each row expands to the job details, and companies with several roles collapse them into one group
- Dates stay current with no redeploy: the Experience durations and Current status, the "years in Python & Django" on the home page and the footer year are computed from today's date, and refresh on an open page when the month changes
- Responsive, with visible keyboard focus and inline SVG icons (no icon font)
- Contact page: social links, email with a copy button, location, and a map of Europe marking the UK and Romania with Suceava, London and Manchester (inline SVG drawn from [Natural Earth](https://www.naturalearthdata.com/) public-domain data, follows the theme)
- Contact form powered by Formspree, with an email format check before sending
- Back-to-top button that moves up to stay clear of the Previous/Next links
- No cookies, no tracking, no personal data collected
- SEO meta tags + Open Graph + robots.txt + sitemap.xml

## Local development

```bash
docker compose up
```

Open `http://localhost:8080` (or `http://<this computer's LAN IP>:8080` from a phone on the same network). Edit files locally and reload the browser to see changes. Nginx is configured with no-cache headers so changes are visible immediately on reload.

## Deployment

CI/CD is handled by AWS Amplify watching the `main` branch. Pushing to `main` triggers an automatic deploy of `public/` (see `amplify.yml`). DNS is managed via AWS Route 53.


