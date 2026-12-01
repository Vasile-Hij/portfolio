# Vasile Hij — Personal Portfolio

Personal portfolio site for Vasile Hij, backend developer (Python & Django): data integrations, data quality, Airflow pipelines, databases, and AI agents with LLM orchestration. A Digital Wire Labs (DWL) company site.

Live at [vasilehij.com](https://www.vasilehij.com)

## Stack

- HTML5, CSS3, vanilla JavaScript
- Nginx (local dev via Docker)
- AWS Amplify (CI/CD + hosting)
- AWS Route 53 (DNS)
- Formspree (contact form)

## Features

- Sections: About, Stack, Projects, Experience, Education, Contact
- Light / auto / dark theme switch ("auto" follows the OS by default), saved in localStorage, with no flash of the wrong theme on load; keyboard-operable (arrow keys)
- Project illustrations in light and dark variants that follow the theme
- Terminal-style layout in purple: single-column sections, two-column project grid on desktop
- Responsive, with visible keyboard focus and inline SVG icons (no icon font)
- Contact form powered by Formspree, plus email with a copy button
- Back-to-top button
- No cookies, no tracking, no personal data collected
- SEO meta tags + Open Graph + robots.txt + sitemap.xml

## Project layout

```
index.html            page markup + the inline pre-paint theme script
favicon.ico
assets/css/style.css  styles (light and dark variables)
assets/js/script.js   theme switch, back-to-top, copy button
assets/img/           project illustrations (<name>_light.svg / <name>_dark.svg)
assets/icons/         favicon SVG/PNGs and the web manifest
```

## Local development

```bash
docker compose up
```

Open `http://localhost:8080`. Edit files locally and reload the browser to see changes. Nginx is configured with no-cache headers so changes are visible immediately on reload.

## Deployment

CI/CD is handled by AWS Amplify watching the `main` branch. Pushing to `main` triggers an automatic deploy. DNS is managed via AWS Route 53.

