import React, { useEffect } from "react";

export default function ModulesVectorMap() {
    useEffect(() => {
        const cssLinks = ["https://cdnjs.cloudflare.com/ajax/libs/izitoast/1.4.0/css/iziToast.min.css", "https://cdnjs.cloudflare.com/ajax/libs/jqvmap/1.5.1/jqvmap.min.css", "https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/css/flag-icon.min.css"];

        const jsLinks = ["https://cdnjs.cloudflare.com/ajax/libs/izitoast/1.4.0/js/iziToast.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jqvmap/1.5.1/jquery.vmap.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jqvmap/1.5.1/maps/jquery.vmap.world.js", "https://cdn.jsdelivr.net/npm/jqvmap@1.5.1/dist/maps/jquery.vmap.indonesia.js"];

        const loadScript = (src) =>
            new Promise((resolve) => {
                if (document.querySelector(`script[src="${src}"]`)) return resolve();
                const script = document.createElement("script");
                script.src = src;
                script.onload = resolve;
                script.onerror = resolve;
                document.body.appendChild(script);
            });

        const loadCSS = (href) => {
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
        };

        cssLinks.forEach(loadCSS);

        const initAll = async () => {
            for (const src of jsLinks) {
                await loadScript(src);
            }

            // Load page specific script
            const pageScriptSrc = "/assets/js/page/modules-vector-map.js?t=" + new Date().getTime(); // force reload to execute
            const oldScript = document.querySelector(`script[src^="/assets/js/page/modules-vector-map.js"]`);
            if (oldScript) oldScript.remove();

            const script = document.createElement("script");
            script.src = pageScriptSrc;
            document.body.appendChild(script);
        };

        initAll();
    }, []);

    return (
        <>
            <section className="section">
                <div className="section-header">
                    <h1>Vector Map</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Modules</a>
                        </div>
                        <div className="breadcrumb-item">Vector Map</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Vector Map</h2>
                    <p className="section-lead">We use the 'jQuery Vector Map Library' plugin to create vector maps. This plugin is created by @manifestinteractive</p>

                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Vector Map</h4>
                                </div>
                                <div className="card-body">
                                    <div id="visitorMap"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Vector Map With Flag Icon</h4>
                                </div>
                                <div className="card-body">
                                    <div className="alert alert-primary">Click on the map below to change the icon</div>
                                    <div className="row align-items-center mb-4">
                                        <div className="col-6 text-right">
                                            <div className="font-weight-bold">You Choose: </div>
                                        </div>
                                        <div className="col-6">
                                            <span className="flag-icon flag-icon-id flag-icon-shadow" id="flag-icon"></span>
                                        </div>
                                    </div>
                                    <div id="visitorMap2"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Indonesian Map</h4>
                                </div>
                                <div className="card-body">
                                    <div id="visitorMap3"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
