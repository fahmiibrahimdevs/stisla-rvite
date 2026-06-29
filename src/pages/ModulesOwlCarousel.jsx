import React, { useEffect } from "react";

export default function ModulesOwlCarousel() {
    useEffect(() => {
        const cssLinks = ["https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css", "https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css"];

        const jsLinks = ["https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js"];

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
            const pageScriptSrc = "/assets/js/page/modules-slider.js?t=" + new Date().getTime(); // force reload to execute
            const oldScript = document.querySelector(`script[src^="/assets/js/page/modules-slider.js"]`);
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
                    <h1>Owl Carousel</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Modules</a>
                        </div>
                        <div className="breadcrumb-item">Owl Carousel</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Owl Carousel</h2>
                    <p className="section-lead">Display multiple images alternately within a few seconds.</p>

                    <div className="row">
                        <div className="col-12 col-sm-6 col-lg-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Sliders</h4>
                                </div>
                                <div className="card-body">
                                    <div className="owl-carousel owl-theme slider" id="slider1">
                                        <div>
                                            <img alt="image" src="../assets/img/news/img01.jpg" />
                                        </div>
                                        <div>
                                            <img alt="image" src="../assets/img/news/img08.jpg" />
                                        </div>
                                        <div>
                                            <img alt="image" src="../assets/img/news/img10.jpg" />
                                        </div>
                                        <div>
                                            <img alt="image" src="../assets/img/news/img09.jpg" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-6">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Sliders (Caption)</h4>
                                </div>
                                <div className="card-body">
                                    <div className="owl-carousel owl-theme slider" id="slider2">
                                        <div>
                                            <img alt="image" src="../assets/img/news/img01.jpg" />
                                            <div className="slider-caption">
                                                <div className="slider-title">Image 1</div>
                                                <div className="slider-description">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</div>
                                            </div>
                                        </div>
                                        <div>
                                            <img alt="image" src="../assets/img/news/img08.jpg" />
                                            <div className="slider-caption">
                                                <div className="slider-title">Image 2</div>
                                                <div className="slider-description">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</div>
                                            </div>
                                        </div>
                                        <div>
                                            <img alt="image" src="../assets/img/news/img10.jpg" />
                                            <div className="slider-caption">
                                                <div className="slider-title">Image 3</div>
                                                <div className="slider-description">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</div>
                                            </div>
                                        </div>
                                        <div>
                                            <img alt="image" src="../assets/img/news/img09.jpg" />
                                            <div className="slider-caption">
                                                <div className="slider-title">Image 4</div>
                                                <div className="slider-description">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</div>
                                            </div>
                                        </div>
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
