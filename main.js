/*
 * Injected by TizenBrew into each page this module opens. ES5 only (Tizen 3.0 is Chromium 47).
 * On Jellyfin's sign-in page it starts Quick Connect, so the TV can be signed in from another
 * device (or an automation) without typing a password with the remote.
 */
(function () {
    'use strict';
    if (window.__jellyfinLan) return;
    window.__jellyfinLan = true;
    if (!/\/web\//.test(location.pathname)) return;   // only the Jellyfin web app

    var lastClick = 0;
    setInterval(function () {
        if (location.hash.indexOf('login') < 0) return;
        var btn = document.querySelector('.btnQuick');
        if (!btn || btn.classList.contains('hide') || btn.offsetParent === null) return;
        if (document.querySelector('.dialogContainer .dialog')) return;   // code already showing
        if (Date.now() - lastClick < 60000) return;
        lastClick = Date.now();
        btn.click();
    }, 1500);
})();
