import React, { useEffect } from "react";

export default function ModulesSparkline() {
    useEffect(() => {
        const cssLinks = [];

        const jsLinks = ["https://cdnjs.cloudflare.com/ajax/libs/jquery-sparklines/2.1.2/jquery.sparkline.min.js"];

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
            const pageScriptSrc = "/assets/js/page/modules-sparkline.js?t=" + new Date().getTime(); // force reload to execute
            const oldScript = document.querySelector(`script[src^="/assets/js/page/modules-sparkline.js"]`);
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
                    <h1>Sparkline</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Modules</a>
                        </div>
                        <div className="breadcrumb-item">Sparkline</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Sparkline</h2>
                    <p className="section-lead">
                        We use 'Sparkline' made by 'Gareth Watts'. You can check the full documentation <a href="https://omnipotent.net/jquery.sparkline/">here</a>.
                    </p>

                    <div className="row">
                        <div className="col-12 col-md-6 col-lg-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Line Chart</h4>
                                </div>
                                <div className="card-body">
                                    <div className="sparkline-inline"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Bar Chart</h4>
                                </div>
                                <div className="card-body">
                                    <div className="sparkline-bar"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12 col-md-6 col-lg-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Line Chart #2</h4>
                                </div>
                                <div className="card-body">
                                    <div className="sparkline-line"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Pie Chart</h4>
                                </div>
                                <div className="card-body">
                                    <div className="text-center">
                                        <div className="sparkline-pie d-inline"></div>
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
