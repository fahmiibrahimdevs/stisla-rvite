import React, { useEffect } from "react";

export default function ModulesSweetAlert() {
    useEffect(() => {
        const cssLinks = [];

        const jsLinks = ["https://cdnjs.cloudflare.com/ajax/libs/sweetalert/2.1.2/sweetalert.min.js"];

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
            const pageScriptSrc = "/assets/js/page/modules-sweetalert.js?t=" + new Date().getTime(); // force reload to execute
            const oldScript = document.querySelector(`script[src^="/assets/js/page/modules-sweetalert.js"]`);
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
                    <h1>Sweet Alert</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Modules</a>
                        </div>
                        <div className="breadcrumb-item">Sweet Alert</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Sweet Alert</h2>
                    <p className="section-lead">
                        We use 'Sweet Alert 2' made by 'Tristan Edwards'. You can check the full documentation <a href="https://sweetalert.js.org/">here</a>.
                    </p>

                    <div className="row">
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Simple Sweet Alert</div>
                                    <button className="btn btn-primary" id="swal-1">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Success Message</div>
                                    <button className="btn btn-primary" id="swal-2">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Warning Message</div>
                                    <button className="btn btn-primary" id="swal-3">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Info Message</div>
                                    <button className="btn btn-primary" id="swal-4">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Error Message</div>
                                    <button className="btn btn-primary" id="swal-5">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Confirmation</div>
                                    <button className="btn btn-primary" id="swal-6">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Input Text</div>
                                    <button className="btn btn-primary" id="swal-7">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Auto Hide</div>
                                    <button className="btn btn-primary" id="swal-8">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
