const siteTheme = window.siteTheme;
const themeToggle = document.querySelector('.theme-toggle');
const modeButtons = [...themeToggle.querySelectorAll('[role="radio"]')];

function syncToggle() {
    modeButtons.forEach((btn) => {
        const selected = btn.dataset.mode === siteTheme.mode;
        btn.setAttribute('aria-checked', String(selected));
        btn.tabIndex = selected ? 0 : -1;
    });
}

function chooseMode(mode, moveFocus) {
    siteTheme.choose(mode);
    syncToggle();
    if (moveFocus) modeButtons.find((btn) => btn.dataset.mode === mode).focus();
}

modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => chooseMode(btn.dataset.mode));
});

const KEY_STEPS = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

themeToggle.addEventListener('keydown', (event) => {
    const current = modeButtons.findIndex((btn) => btn.dataset.mode === siteTheme.mode);
    const count = modeButtons.length;
    const next = event.key in KEY_STEPS ? (current + KEY_STEPS[event.key] + count) % count
        : event.key === 'Home' ? 0
        : event.key === 'End' ? count - 1
        : null;
    if (next === null) return;
    event.preventDefault();
    chooseMode(modeButtons[next].dataset.mode, true);
});

siteTheme.media.addEventListener('change', () => {
    if (siteTheme.mode === 'auto') siteTheme.apply('auto');
});

syncToggle();

const toMonths = (ym) => {
    const [y, m] = ym.split('-').map(Number);
    return y * 12 + m - 1;
};
const monthsNow = () => {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
};

const career = document.querySelector('.career');
const pods = career ? [...career.querySelectorAll('.pod')] : [];
let selectedYear = new Date().getFullYear();

pods.filter((pod) => pod.classList.contains('parent')).forEach((parent) => {
    const children = [];
    for (let next = parent.nextElementSibling; next?.classList.contains('child'); next = next.nextElementSibling) children.push(next);
    if (!children.length) return;
    parent.classList.add('has-children');
    parent.querySelector('.pod-name').dataset.count = children.length;
    const sync = () => children.forEach((child) => {
        child.hidden = !parent.open;
        if (!parent.open) child.open = false;
    });
    parent.addEventListener('toggle', sync);
    sync();
});

const age = (months) => {
    const y = Math.floor(months / 12);
    const m = months % 12;
    return y ? `${y}y${m ? `${m}mo` : ''}` : `${m}mo`;
};

function renderCareer(nowMonths) {
    const firstYear = Math.min(...pods.map((pod) => Number(pod.dataset.start.slice(0, 4))));
    const currentYear = Math.floor(nowMonths / 12);
    const years = currentYear + 1 - firstYear;
    const pct = (months) => `${((months - firstYear * 12) / (years * 12)) * 100}%`;
    const firstTick = firstYear + ((currentYear - firstYear) % 2);

    const table = career.querySelector('.career-table');
    table.style.setProperty('--grid-step', `${200 / years}%`);
    table.style.setProperty('--grid-pos', `${(100 * (firstTick - firstYear)) / (years - 2)}%`);

    const ticks = career.querySelector('.career-years');
    ticks.replaceChildren();
    for (let year = firstTick; year <= currentYear; year += 2) {
        ticks.insertAdjacentHTML('beforeend', `<button type="button" data-year="${year}" style="left:${pct(year * 12)}" aria-label="Open roles from ${year}" aria-pressed="${year === selectedYear}">${year}</button>`);
    }

    pods.forEach((pod) => {
        const start = toMonths(pod.dataset.start);
        const running = !pod.dataset.end;
        const end = running ? nowMonths : toMonths(pod.dataset.end);
        const bar = pod.querySelector('.bar');
        bar.style.setProperty('--from', pct(start));
        bar.style.setProperty('--span', pct(firstYear * 12 + end - start + 1));
        pod.querySelector('.age').textContent = age(end - start + 1);
        const status = pod.querySelector('.status');
        status.textContent = running ? 'Current' : 'Past';
        status.classList.toggle('running', running);
    });
}

const podEnd = (pod) => (pod.dataset.end ? toMonths(pod.dataset.end) : monthsNow());

function openYear(year) {
    pods.forEach((pod) => {
        pod.open = !pod.classList.contains('child') && toMonths(pod.dataset.start) <= year * 12 + 11 && podEnd(pod) >= year * 12;
    });
}

function selectYear(year) {
    selectedYear = year;
    career.querySelectorAll('.career-years [data-year]').forEach((el) => {
        el.setAttribute('aria-pressed', Number(el.dataset.year) === year);
    });
    if (year) openYear(year);
}

if (career) {
    career.querySelector('.career-years').addEventListener('click', (event) => {
        const button = event.target.closest('[data-year]');
        if (!button) return;
        selectYear(Number(button.dataset.year));
    });
    career.querySelector('.career-reset').addEventListener('click', () => {
        pods.forEach((pod) => { pod.open = false; });
        selectYear(null);
    });
}

function renderDates() {
    const nowMonths = monthsNow();
    document.querySelectorAll('[data-years-since]').forEach((el) => {
        el.textContent = `${Math.floor((nowMonths - toMonths(el.dataset.yearsSince) + 1) / 12)}+`;
    });
    document.querySelectorAll('[data-current-year]').forEach((el) => {
        el.textContent = Math.floor(nowMonths / 12);
    });
    if (pods.length) renderCareer(nowMonths);
    return nowMonths;
}

let renderedMonth = renderDates();
if (career) selectYear(selectedYear);
const refreshIfNewMonth = () => {
    if (monthsNow() !== renderedMonth) renderedMonth = renderDates();
};
setInterval(refreshIfNewMonth, 60 * 60 * 1000);
document.addEventListener('visibilitychange', refreshIfNewMonth);
document.addEventListener('footer-loaded', renderDates);

const revealed = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
        entry.target.style.setProperty('--delay', `${i * 0.08}s`);
        entry.target.classList.add('in');
        revealed.unobserve(entry.target);
    });
}, { rootMargin: '0px 0px -8% 0px' });

document.querySelectorAll('.reveal').forEach((el) => revealed.observe(el));

const headerNav = document.querySelector('.header-nav');
const currentLink = headerNav.querySelector('[aria-current]');
const centerCurrentLink = () => {
    headerNav.scrollLeft = currentLink.offsetLeft - (headerNav.clientWidth - currentLink.offsetWidth) / 2;
};
if (currentLink) document.fonts.ready.then(centerCurrentLink);

const SHOW_AFTER_PX = 400;
const scrollBtn = document.getElementById('scroll-btn');

scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(updateScrollBtn);
}, { passive: true });

function scrollBtnLift() {
    const btn = scrollBtn.getBoundingClientRect();
    const lift = parseFloat(scrollBtn.style.getPropertyValue('--lift')) || 0;
    const top = btn.top + lift;
    const bottom = btn.bottom + lift;
    const hits = [...document.querySelectorAll('.pager-link')]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.left < btn.right && r.right > btn.left && r.top < bottom + 12 && r.bottom > top - 12);
    return Math.max(0, ...hits.map((r) => bottom - r.top + 12));
}

function updateScrollBtn() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    scrollBtn.classList.toggle('visible', window.scrollY > Math.min(SHOW_AFTER_PX, scrollable / 2));
    scrollBtn.style.setProperty('--lift', `${scrollBtnLift()}px`);
    scrollTicking = false;
}

const COPY_RESET_MS = 2000;

function copyWithTextarea(text) {
    const scratch = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
    scratch.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(scratch);
    scratch.select();
    const copied = document.execCommand('copy');
    scratch.remove();
    return copied;
}

function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).then(() => true, () => false);
    }
    return Promise.resolve(copyWithTextarea(text));
}

function selectText(element) {
    if (!element) return;
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
}

document.querySelectorAll('.copy-btn').forEach((btn) => {
    const label = btn.querySelector('.copy-label');
    const status = btn.parentElement.querySelector('.copy-status');
    const name = btn.dataset.copyName || 'Text';
    let resetTimer;

    btn.addEventListener('click', async () => {
        const copied = await copyToClipboard(btn.dataset.copy);
        if (!copied) selectText(document.getElementById(btn.dataset.copySource));
        btn.classList.toggle('copied', copied);
        label.textContent = copied ? 'copied' : 'press Ctrl+C';
        if (status) status.textContent = copied ? `${name} copied to clipboard` : `Copy failed, ${name.toLowerCase()} selected`;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            label.textContent = 'copy';
            btn.classList.remove('copied');
            if (status) status.textContent = '';
        }, COPY_RESET_MS);
    });
});

const BLAZE_CARDS = '.card, .project, .entry, .stat, .map-card, .stack-row, .info-card, .contact-form, .hero-actions .btn';
const touchOnly = window.matchMedia('(hover: none)');
let litCard = null;

document.addEventListener('click', (event) => {
    if (!touchOnly.matches) return;
    const card = event.target.closest(BLAZE_CARDS);
    if (card === litCard) return;
    litCard?.classList.remove('lit');
    litCard = card;
    litCard?.classList.add('lit');
});
