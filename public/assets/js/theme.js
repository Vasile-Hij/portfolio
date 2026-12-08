(function () {
    var KEY = 'theme';
    var MODES = ['light', 'auto', 'dark'];
    var DEFAULT_MODE = 'auto';
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    var root = document.documentElement;

    function readMode() {
        try {
            var saved = localStorage.getItem(KEY);
            return MODES.indexOf(saved) > -1 ? saved : DEFAULT_MODE;
        } catch (e) {
            return DEFAULT_MODE;
        }
    }

    function saveMode(m) {
        try { localStorage.setItem(KEY, m); } catch (e) {}
    }

    var mode = readMode();

    function apply(m) {
        mode = m;
        var dark = m === 'dark' || (m === 'auto' && media.matches);
        root.setAttribute('data-theme', dark ? 'dark' : 'light');
        root.setAttribute('data-mode', m);
    }

    apply(mode);
    root.classList.add('js');

    window.siteTheme = {
        MODES: MODES,
        media: media,
        get mode() { return mode; },
        apply: apply,
        choose: function (m) { saveMode(m); apply(m); }
    };
})();
