import React, { useEffect } from "react";

export default function GmapsDraggableMarker() {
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

            const pageScriptSrc = "/assets/js/page/gmaps-draggable-marker.js?t=" + new Date().getTime();
            const oldScript = document.querySelector(`script[src^="/assets/js/page/gmaps-draggable-marker.js"]`);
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
                    <h1>Draggable Marker</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Google Maps</a>
                        </div>
                        <div className="breadcrumb-item">Draggable Marker</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Draggable Marker</h2>
                    <p className="section-lead">
                        Here is a simple example using the map, we use the plugin <code>gmaps.js</code> made by{" "}
                        <a href="https://github.com/hpneo" target="_blank">
                            @hpneo
                        </a>
                        . You can learn more about this plugin{" "}
                        <a href="https://github.com/hpneo/gmaps" target="_blank">
                            here
                        </a>
                        .
                    </p>

                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Draggable Marker</h4>
                                </div>
                                <div className="card-body">
                                    <div className="row mb-4">
                                        <div className="col-12 col-md-6 col-lg-4">
                                            <div className="input-group">
                                                <input type="text" className="form-control" id="input-lat" placeholder="Latitude" />
                                                <input type="text" className="form-control" id="input-lng" placeholder="Longitude" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="alert alert-info">You can drag the marker, change the value of longitude and latitude at the above input and click on the desired position on the map to change the position of the marker.</div>
                                    <div id="map" data-height="400"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
