import { useEffect } from "react";

/**
 * Dynamically loads a single CSS stylesheet into <head>.
 * Skips if already present. Inserts before tailwind.css to preserve cascade order.
 */
function loadCSS(href) {
    if (document.querySelector(`link[href="${href}"]`)) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;

    const mainCss = document.querySelector('link[href*="tailwind.css"]');
    if (mainCss) {
        document.head.insertBefore(link, mainCss);
    } else {
        document.head.appendChild(link);
    }
}

/**
 * Dynamically loads a single JS script into <body>.
 * Returns a Promise that resolves when the script has loaded (or if it already exists).
 */
function loadScript(src) {
    return new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();

        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = resolve;
        document.body.appendChild(script);
    });
}

/**
 * Custom hook to load external CSS & JS assets, then run an initialization callback.
 *
 * @param {Object}   options
 * @param {string[]} [options.css=[]]     - CSS URLs to load (loaded in parallel).
 * @param {string[]} [options.js=[]]      - JS URLs to load (loaded sequentially to respect dependency order).
 * @param {Function} [options.onReady]    - Callback invoked after all scripts have loaded.
 * @param {Function} [options.onCleanup]  - Callback invoked on unmount for teardown (e.g. destroying plugin instances).
 *
 * @example
 * useExternalAssets({
 *   css: ['https://cdn.example.com/plugin.css'],
 *   js:  ['https://cdn.example.com/plugin.js', '/assets/js/page/init.js'],
 *   onReady: () => console.log('All assets loaded!'),
 * });
 */
export default function useExternalAssets({ css = [], js = [], onReady, onCleanup } = {}) {
    useEffect(() => {
        css.forEach(loadCSS);

        const initAll = async () => {
            for (const src of js) {
                await loadScript(src);
            }
            onReady?.();
        };

        initAll();

        return () => {
            onCleanup?.();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
