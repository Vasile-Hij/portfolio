const SITE_NAV = [
    ['index', 'About', '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>'],
    ['stack', 'Stack', '<path d="M12 3 3 7.5 12 12l9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>'],
    ['experience', 'Experience', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>'],
    ['projects', 'Projects', '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'],
    ['education', 'Education', '<path d="m2 9 10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>'],
    ['contact', 'Contact', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'],
];

const navIcon = (paths) => `<svg class="nav-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

const siteNavLinks = (page) => SITE_NAV
    .map(([slug, label, icon]) => `<a href="/${slug === 'index' ? '' : slug}" title="${label}"${slug === page ? ' aria-current="page"' : ''}>${navIcon(icon)}<span class="nav-label">${label}</span></a>`)
    .join('');

customElements.define('site-header', class extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<header class="site-header">
    <div class="wrap header-inner">
        <nav class="header-nav" aria-label="Main">${siteNavLinks(this.getAttribute('page'))}</nav>
        <div class="header-actions">
            <div class="theme-toggle" role="radiogroup" aria-label="Theme">
                <button type="button" data-mode="light" role="radio" aria-checked="false" tabindex="-1" aria-label="Light theme"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span>light</span></button>
                <button type="button" data-mode="auto" role="radio" aria-checked="true" tabindex="0" aria-label="Auto theme, follows system"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg><span>auto</span></button>
                <button type="button" data-mode="dark" role="radio" aria-checked="false" tabindex="-1" aria-label="Dark theme"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><span>dark</span></button>
            </div>
        </div>
    </div>
</header>`;
    }
});

customElements.define('site-pager', class extends HTMLElement {
    connectedCallback() {
        const at = SITE_NAV.findIndex(([slug]) => slug === this.getAttribute('page'));
        const link = (offset, rel) => {
            const index = at + offset;
            const [slug, label] = SITE_NAV.at(index % SITE_NAV.length);
            const name = this.getAttribute(`${rel}-label`) ?? label;
            const text = rel === 'prev' ? `← ${name}` : `${name} →`;
            const wraps = index < 0 || index >= SITE_NAV.length;
            return `<a class="pager-link${rel === 'next' ? ' next' : ''}" href="/${slug === 'index' ? '' : slug}"${wraps ? '' : ` rel="${rel}"`}>${text}</a>`;
        };
        this.innerHTML = `<nav class="wrap pager" aria-label="Pages">${link(-1, 'prev')}${link(1, 'next')}</nav>`;
    }
});

customElements.define('site-footer', class extends HTMLElement {
    connectedCallback() {
        fetch('/partials/footer.html')
            .then((response) => response.text())
            .then((html) => {
                this.innerHTML = html;
                document.dispatchEvent(new Event('footer-loaded'));
            });
    }
});
