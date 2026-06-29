import React, { useEffect } from "react";

export default function GmapsAdvancedRoute() {
    useEffect(() => {
        const cssLinks = [];

        const jsLinks = ["http://maps.google.com/maps/api/js?key=AIzaSyB55Np3_WsZwUQ9NS7DP-HnneleZLYZDNw&sensor=true", "https://cdnjs.cloudflare.com/ajax/libs/gmaps.js/0.4.24/gmaps.min.js"];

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

            const pageScriptSrc = "/assets/js/page/gmaps-advanced-route.js?t=" + new Date().getTime();
            const oldScript = document.querySelector(`script[src^="/assets/js/page/gmaps-advanced-route.js"]`);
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
                    <h1>Advanced Route</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Google Maps</a>
                        </div>
                        <div className="breadcrumb-item">Advanced Route</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Advanced Route</h2>
                    <p className="section-lead">The same as the 'route' example, but in this example it will be a bit cooler. Click the 'Start Travel' button to start seeing magic.</p>

                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Advanced Routes</h4>
                                </div>
                                <div className="card-body">
                                    <div id="map" data-height="300"></div>
                                    <div className="text-center mt-4">
                                        <a href="javascript:;" className="btn btn-primary btn-icon icon-left" id="start-travel">
                                            <i className="fas fa-play"></i> Start Travel
                                        </a>
                                    </div>
                                    <div className="mt-4">
                                        <ul id="instructions" className="list-unstyled list-unstyled-border"></ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
