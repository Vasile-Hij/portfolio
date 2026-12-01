// Theme switch: light / auto / dark, built as a WAI-ARIA radio group.
// Resolving and storing the theme lives in the inline head script (window.siteTheme).
const siteTheme = window.siteTheme;
const themeToggle = document.querySelector('.theme-toggle');
const modeButtons = [...themeToggle.querySelectorAll('[role="radio"]')];

function syncToggle() {
    modeButtons.forEach((btn) => {
        const selected = btn.dataset.mode === siteTheme.mode;
        btn.setAttribute('aria-checked', String(selected));
        btn.tabIndex = selected ? 0 : -1; // roving tabindex: one Tab stop for the group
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
    const last = modeButtons.length - 1;
    let next;
    if (event.key in KEY_STEPS) next = (current + KEY_STEPS[event.key] + modeButtons.length) % modeButtons.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    chooseMode(modeButtons[next].dataset.mode, true);
});

siteTheme.media.addEventListener('change', () => {
    if (siteTheme.mode === 'auto') siteTheme.apply('auto');
});

syncToggle();

// Back to top button: shown once the page is scrolled down.
const SHOW_AFTER_PX = 400;
const scrollBtn = document.getElementById('scroll-btn');

scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollBtn.classList.toggle('visible', window.scrollY > SHOW_AFTER_PX);
        scrollTicking = false;
    });
}, { passive: true });

// Copy buttons: <button class="copy-btn" data-copy="text" data-copy-name="Email" data-copy-source="element-id">
const COPY_RESET_MS = 2000;

async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const scratch = document.createElement('textarea');
    scratch.value = text;
    scratch.setAttribute('readonly', '');
    scratch.style.position = 'fixed';
    scratch.style.opacity = '0';
    document.body.appendChild(scratch);
    scratch.select();
    const copied = document.execCommand('copy');
    scratch.remove();
    if (!copied) throw new Error('copy failed');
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
        let visible;
        let announced;
        try {
            await copyToClipboard(btn.dataset.copy);
            visible = 'copied';
            announced = `${name} copied to clipboard`;
            btn.classList.add('copied');
        } catch {
            selectText(document.getElementById(btn.dataset.copySource));
            visible = 'press Ctrl+C';
            announced = `Copy failed, ${name.toLowerCase()} selected`;
        }
        label.textContent = visible;
        if (status) status.textContent = announced;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            label.textContent = 'copy';
            btn.classList.remove('copied');
            if (status) status.textContent = '';
        }, COPY_RESET_MS);
    });
});
