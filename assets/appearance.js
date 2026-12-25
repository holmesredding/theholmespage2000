// Resolve the palette before the first paint, even when storage is unavailable.
(() => {
    const root = document.documentElement;
    let theme;
    let stars = root.dataset.starfield === 'true';
    try {
        theme = localStorage.getItem('site-theme');
        const savedStars = localStorage.getItem('site-starfield');
        if (savedStars !== null) stars = savedStars === 'true';
    } catch {}
    if (theme !== 'light' && theme !== 'dark') {
        root.setAttribute('data-auto-theme', '');
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    root.dataset.theme = theme;
    root.dataset.starfield = String(root.dataset.starfieldLocked === 'true' || stars);
})();
