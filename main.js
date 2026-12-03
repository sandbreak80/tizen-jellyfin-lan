/*
 * Injected by TizenBrew into each page this module opens. ES5 only (Tizen 3.0 is Chromium 47).
 * On Jellyfin's sign-in page it starts Quick Connect, so the TV can be signed in from another
 * device (or an automation) without typing a password with the remote. Back on the home or
 * sign-in screen returns to TizenBrew's module list.
 */
(function () {
    'use strict';
    if (window.__jellyfinLan) return;
    window.__jellyfinLan = true;
    if (!/\/web\//.test(location.pathname)) return;   // only the Jellyfin web app

    // Leaving the app: Back on Jellyfin's home or sign-in screen (or anything that calls
    // window.close) goes back to TizenBrew's module list in the same session, so nothing is
    // killed (TizenBrew's services, TV Stats included, keep running). The module list is the
    // first page in this tab's history, because TizenBrew opens modules with location.href.
    function backToMenu() {
        if (history.length > 1) history.go(-(history.length - 1));
    }
    window.close = backToMenu;
    window.addEventListener('keydown', function (e) {
        if (e.keyCode !== 10009) return;                                  // Back
        if (document.querySelector('.dialogContainer .dialog')) return;   // let Back close a dialog
        if (!/^#!?\/(home|login|selectserver|startup)|^#?$/.test(location.hash)) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        backToMenu();
    }, true);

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
