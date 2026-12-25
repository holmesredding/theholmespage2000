// Let readers turn through the illustrations in place or enlarge them in the site gallery.
document.querySelectorAll('.plates').forEach(plates => {
    const illustrations = plates.querySelectorAll('figure');
    const [previous, next] = plates.querySelectorAll('button');
    let current = 0;

    function turnPage(step) {
        illustrations[current].hidden = true;
        current = (current + step + illustrations.length) % illustrations.length;
        illustrations[current].hidden = false;
    }

    previous.addEventListener('click', () => turnPage(-1));
    next.addEventListener('click', () => turnPage(1));
    previous.hidden = next.hidden = false;
});

// Keep the normal embed available if the title card or JavaScript fails.
const cover = document.querySelector('.film-cover');
const poster = cover.querySelector('img');
const frame = document.querySelector('.video-switcher iframe');
function showCover() {
    if (!poster.naturalWidth) return;
    frame.hidden = true;
    cover.hidden = false;
}
if (poster.complete) showCover();
else poster.addEventListener('load', showCover, { once: true });

cover.addEventListener('click', () => {
    const video = new URL(frame.src);
    video.searchParams.set('autoplay', '1');
    frame.src = video.href;
    cover.hidden = true;
    frame.hidden = false;
    frame.focus({ preventScroll: true });
});
