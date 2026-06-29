import React, { useEffect } from "react";

export default function ModulesToastr() {
    useEffect(() => {
        const cssLinks = ["https://cdnjs.cloudflare.com/ajax/libs/izitoast/1.4.0/css/iziToast.min.css"];

        const jsLinks = ["https://cdnjs.cloudflare.com/ajax/libs/izitoast/1.4.0/js/iziToast.min.js"];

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
            const pageScriptSrc = "/assets/js/page/modules-toastr.js?t=" + new Date().getTime(); // force reload to execute
            const oldScript = document.querySelector(`script[src^="/assets/js/page/modules-toastr.js"]`);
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
                    <h1>Toastr</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Modules</a>
                        </div>
                        <div className="breadcrumb-item">Toastr</div>
                    </div>
                </div>
                <div className="section-body">
                    <h2 className="section-title">Toastr</h2>
                    <p className="section-lead">
                        We use 'iziToast' made by @Dolce. You can check the full documentation <a href="https://izitoast.marcelodolza.com/">here</a>.
                    </p>
                    <div className="row">
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Info Message</div>
                                    <button className="btn btn-primary" id="toastr-1">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Success Message</div>
                                    <button className="btn btn-primary" id="toastr-2">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Warning Message</div>
                                    <button className="btn btn-primary" id="toastr-3">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Error Message</div>
                                    <button className="btn btn-primary" id="toastr-4">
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
                                    <div className="mb-2">Toastr Right Bottom</div>
                                    <button className="btn btn-primary" id="toastr-5">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Toastr Center Bottom</div>
                                    <button className="btn btn-primary" id="toastr-6">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Toastr Left Bottom</div>
                                    <button className="btn btn-primary" id="toastr-7">
                                        Launch
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <div className="mb-2">Toastr Top Center</div>
                                    <button className="btn btn-primary" id="toastr-8">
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
