// Touch strip of Stream Deck +: 200x100 SVG for OBS Deck, same options as the key renderer.
'use strict';
module.exports = (R) => {
    const { t, meter, cut, P, strike, tiny } = R.internals;
    const { RED, GREEN, AMBER } = R.COLORS;
    let uid = 0;
    const X = 80, left = { a: 'start' };
    function frame(inner, o = {}) {
        const id = 'w' + (uid++);
        const ring = o.offline ? `<rect x="3" y="3" width="194" height="94" rx="12" fill="none" stroke="${P.dim}" stroke-width="4" stroke-dasharray="10 8"/>`
            : o.color ? `<rect x="3" y="3" width="194" height="94" rx="12" fill="none" stroke="${o.color}" stroke-width="5"/>` : '';
        return tiny(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100" viewBox="0 0 200 100"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.bg1}"/><stop offset="1" stop-color="${P.bg2}"/></linearGradient></defs>` +
            `<rect width="200" height="100" fill="url(#${id})"/>${o.hot ? `<rect width="200" height="100" fill="${P.hi}"/>` : ''}${ring}${inner}</svg>`);
    }
    function dots(d, y) {
        if (!d || d.n < 2) return '';
        const n = Math.min(d.n, 9), cur = Math.min(d.i, n - 1);
        let x = X, s = '';
        for (let i = 0; i < n; i++) { const r = i === cur ? 4 : 3; s += `<circle cx="${x + r}" cy="${y}" r="${r}" fill="${i === cur ? P.text : P.dim}"/>`; x += r * 2 + 5; }
        return s;
    }
    function idle(o) {
        return frame(R.icon(o.icon, 14, 24, 52, o.iconColor || P.icon, o.offline ? .38 : null) + t(X, 46, cut(o.name, 10), 15, o.offline ? P.cap : P.text, left) +
            t(X, 68, o.caption || '', 13, o.captionColor || P.cap, left), { offline: o.offline });
    }
    function track(tr, o = {}) {
        if (!tr) return idle({ icon: 'speaker', name: o.title || 'TRACK', caption: o.offline ? 'OBS OFFLINE' : 'SET UP', offline: o.offline });
        const c = tr.muted ? P.red : P.icon, quiet = o.offline ? -100 : null;
        let s = R.icon(tr.icon, 16, 18, 48, c, o.offline ? .38 : null) + (tr.muted ? strike(16, 18, 48) : '');
        s += t(X, 27, cut(tr.name, 11), 14, tr.muted ? P.red : P.cap, left);
        s += t(X, 56, tr.muted ? 'MUTED' : R.fmtDb(tr.vol), 26, tr.muted ? P.red : o.offline ? P.cap : P.text, left);
        s += meter(X, 66, 108, 10, quiet != null ? quiet : tr.lvl, quiet != null ? quiet : tr.peak, tr.vol, tr.muted);
        if (o.dots) { // centred under the icon, the meter needs the right side
            const n = Math.min(o.dots.n, 6), cur = Math.min(o.dots.i, n - 1);
            let x = 40 - (11 * n - 3) / 2;
            if (o.dots.n > 1) for (let i = 0; i < n; i++) { const r = i === cur ? 4 : 3; s += `<circle cx="${(x + r).toFixed(1)}" cy="82" r="${r}" fill="${i === cur ? P.text : P.dim}"/>`; x += r * 2 + 5; }
        }
        return frame(s, { offline: o.offline, hot: o.hot });
    }
    function scene(o) {
        if (!o.name) return idle({ icon: 'scene', name: 'SCENE', caption: o.offline ? 'OBS OFFLINE' : 'SET UP', offline: o.offline });
        const role = o.offline || o.missing ? '' : o.role, c = role === 'program' ? RED : role === 'preview' ? GREEN : null;
        let s = R.icon('scene', 14, 20, 52, P.icon, o.offline || o.missing ? .38 : .8);
        s += t(X, c ? 60 : 52, cut(o.name, 9), String(o.name).length > 7 ? 18 : 21, o.offline || o.missing ? P.cap : P.text, left);
        if (c) s += `<rect x="${X}" y="17" width="50" height="22" rx="6" fill="${c}"/>` + t(X + 25, 33, role === 'program' ? 'LIVE' : 'NEXT', 14, '#fff');
        s += o.missing ? t(X, 76, 'NOT FOUND', 13, P.red, left) : dots(o.dots, 78);
        return frame(s, { offline: o.offline, color: c });
    }
    const flash = (o) => idle({ icon: o.icon, name: o.name, caption: o.msg, iconColor: AMBER });
    return Object.assign({}, R, { idle, track, vu: track, scene, flash });
};
