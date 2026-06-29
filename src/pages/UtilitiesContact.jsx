import React, { useEffect } from "react";

export default function UtilitiesContact() {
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

            const pageScriptSrc = "/assets/js/page/utilities-contact.js?t=" + new Date().getTime();
            const oldScript = document.querySelector(`script[src^="/assets/js/page/utilities-contact.js"]`);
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
                <div className="container mt-5">
                    <div className="row">
                        <div className="col-12 col-md-10 offset-md-1 col-lg-10 offset-lg-1">
                            <div className="login-brand">Stisla</div>

                            <div className="card card-primary">
                                <div className="row m-0">
                                    <div className="col-12 col-md-12 col-lg-5 p-0">
                                        <div className="card-header text-center">
                                            <h4>Contact Us</h4>
                                        </div>
                                        <div className="card-body">
                                            <form method="POST">
                                                <div className="form-group floating-addon">
                                                    <label>Name</label>
                                                    <div className="input-group">
                                                        <div className="input-group-prepend">
                                                            <div className="input-group-text">
                                                                <i className="far fa-user"></i>
                                                            </div>
                                                        </div>
                                                        <input id="name" type="text" className="form-control" name="name" autoFocus placeholder="Name" />
                                                    </div>
                                                </div>

                                                <div className="form-group floating-addon">
                                                    <label>Email</label>
                                                    <div className="input-group">
                                                        <div className="input-group-prepend">
                                                            <div className="input-group-text">
                                                                <i className="fas fa-envelope"></i>
                                                            </div>
                                                        </div>
                                                        <input id="email" type="email" className="form-control" name="email" placeholder="Email" />
                                                    </div>
                                                </div>

                                                <div className="form-group">
                                                    <label>Message</label>
                                                    <textarea className="form-control" placeholder="Type your message" data-height="150"></textarea>
                                                </div>

                                                <div className="form-group text-right">
                                                    <button type="submit" className="btn btn-round btn-lg btn-primary">
                                                        Send Message
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-12 col-lg-7 p-0">
                                        <div id="map" className="contact-map"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="simple-footer">Copyright &copy; Stisla 2018</div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
