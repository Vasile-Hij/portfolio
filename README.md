# Vasile Hij, personal site

Source of my portfolio: backend developer working in Python and Django.
Live at [vasile.cv](https://vasile.cv).

## Stack

- HTML, CSS and vanilla JavaScript, no framework or build step
- AWS Amplify for hosting, deploying `public/` on every push to `main`
- AWS Route 53 for DNS
- Formspree for the contact form
- Nginx in Docker for local development

## Theme and design

Light, dark and auto (follows the OS), dark by default. The layout is the [Peaky](https://github.com/aymu-dev/peaky-astro-template) Astro template (MIT, © Aymu) ported to plain HTML and CSS, keeping the purple palette of the earlier version of this site.

## Run locally

```bash
docker compose up
```

Then open http://localhost:8080.
