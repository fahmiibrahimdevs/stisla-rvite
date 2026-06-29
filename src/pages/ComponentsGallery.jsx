import React, { useEffect } from "react";

export default function ComponentsGallery() {
    useEffect(() => {
        const cssLinks = ["https://cdn.jsdelivr.net/npm/chocolat@0.4.21/dist/css/chocolat.css"];

        const jsLinks = ["https://cdn.jsdelivr.net/npm/chocolat@0.4.21/dist/js/jquery.chocolat.min.js"];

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

            if (window.jQuery) {
                const $ = window.jQuery;
                $(".gallery .gallery-item").each(function () {
                    var me = $(this);
                    me.attr("href", me.data("image"));
                    me.attr("title", me.data("title"));
                    if (me.parent().hasClass("gallery-fw")) {
                        me.css({ height: me.parent().data("item-height") });
                        me.find("div").css({ lineHeight: me.parent().data("item-height") + "px" });
                    }
                    me.css({ backgroundImage: 'url("' + me.data("image") + '")' });
                });
                if ($.fn.Chocolat) {
                    $(".gallery").Chocolat({
                        className: "gallery",
                        imageSelector: ".gallery-item",
                    });
                }
            }
        };

        initAll();
    }, []);

    return (
        <>
            <section className="section">
                <div className="section-header">
                    <h1>Gallery</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Components</a>
                        </div>
                        <div className="breadcrumb-item">Gallery</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Gallery</h2>
                    <p className="section-lead">Grouping multiple images on one component.</p>

                    <div className="row">
                        <div className="col-12 col-sm-12 col-lg-4">
                            <div className="row">
                                <div className="col-12 col-sm-6 col-lg-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4>Gallery</h4>
                                        </div>
                                        <div className="card-body">
                                            <div className="gallery">
                                                <div className="gallery-item" data-image="../assets/img/news/img01.jpg" data-title="Image 1"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img02.jpg" data-title="Image 2"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img03.jpg" data-title="Image 3"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img04.jpg" data-title="Image 4"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img05.jpg" data-title="Image 5"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img06.jpg" data-title="Image 6"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img07.jpg" data-title="Image 7"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img08.jpg" data-title="Image 8"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12 col-sm-6 col-lg-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4>Gallery</h4>
                                        </div>
                                        <div className="card-body">
                                            <div className="gallery">
                                                <div className="gallery-item" data-image="../assets/img/news/img05.jpg" data-title="Image 1"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img08.jpg" data-title="Image 2"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img04.jpg" data-title="Image 3"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img11.jpg" data-title="Image 4"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img02.jpg" data-title="Image 5"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img05.jpg" data-title="Image 6"></div>
                                                <div className="gallery-item" data-image="../assets/img/news/img03.jpg" data-title="Image 7"></div>
                                                <div className="gallery-item gallery-more" data-image="../assets/img/news/img02.jpg" data-title="Image 8">
                                                    <div>+2</div>
                                                </div>
                                                <div className="gallery-item gallery-hide" data-image="../assets/img/news/img11.jpg" data-title="Image 9"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-4">
                            <div className="card">
                                <div className="card-header">
                                    <h4>
                                        Gallery <code>.gallery-md</code>
                                    </h4>
                                </div>
                                <div className="card-body">
                                    <div className="gallery gallery-md">
                                        <div className="gallery-item" data-image="../assets/img/news/img03.jpg" data-title="Image 1"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img14.jpg" data-title="Image 2"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img08.jpg" data-title="Image 3"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img05.jpg" data-title="Image 4"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img11.jpg" data-title="Image 5"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img09.jpg" data-title="Image 6"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img12.jpg" data-title="Image 8"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img13.jpg" data-title="Image 9"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img14.jpg" data-title="Image 10"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img15.jpg" data-title="Image 11"></div>
                                        <div className="gallery-item gallery-more" data-image="../assets/img/news/img08.jpg" data-title="Image 12">
                                            <div>+2</div>
                                        </div>
                                        <div className="gallery-item gallery-hide" data-image="../assets/img/news/img01.jpg" data-title="Image 9"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-4">
                            <div className="card">
                                <div className="card-header">
                                    <h4>
                                        Gallery <code>.gallery-fw</code>
                                    </h4>
                                </div>
                                <div className="card-body">
                                    <div className="gallery gallery-fw" data-item-height="100">
                                        <div className="gallery-item" data-image="../assets/img/news/img09.jpg" data-title="Image 1"></div>
                                        <div className="gallery-item" data-image="../assets/img/news/img10.jpg" data-title="Image 2"></div>
                                        <div className="gallery-item gallery-more" data-image="../assets/img/news/img08.jpg" data-title="Image 3">
                                            <div>+2</div>
                                        </div>
                                        <div className="gallery-item gallery-hide" data-image="../assets/img/news/img01.jpg" data-title="Image 4"></div>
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
