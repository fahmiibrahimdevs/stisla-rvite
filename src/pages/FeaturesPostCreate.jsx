import React, { useEffect } from "react";

export default function FeaturesPostCreate() {
    useEffect(() => {
        const cssLinks = ["https://cdnjs.cloudflare.com/ajax/libs/summernote/0.8.11/summernote-bs4.css", "/assets/modules/selectric/public/selectric.css", "/assets/modules/bootstrap-tagsinput/dist/bootstrap-tagsinput.css"];

        const jsLinks = ["https://cdnjs.cloudflare.com/ajax/libs/summernote/0.8.11/summernote-bs4.js", "/assets/modules/selectric/public/jquery.selectric.min.js", "/assets/modules/jquery_upload_preview/assets/js/jquery.uploadPreview.min.js", "/assets/modules/bootstrap-tagsinput/dist/bootstrap-tagsinput.min.js"];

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

            const pageScriptSrc = "/assets/js/page/features-post-create.js?t=" + new Date().getTime();
            const oldScript = document.querySelector(`script[src^="/assets/js/page/features-post-create.js"]`);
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
                    <div className="section-header-back">
                        <a href="/features-posts" className="btn btn-icon">
                            <i className="fas fa-arrow-left"></i>
                        </a>
                    </div>
                    <h1>Create New Post</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Posts</a>
                        </div>
                        <div className="breadcrumb-item">Create New Post</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">Create New Post</h2>
                    <p className="section-lead">On this page you can create a new post and fill in all fields.</p>

                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Write Your Post</h4>
                                </div>
                                <div className="card-body">
                                    <div className="form-group row mb-4">
                                        <label className="col-form-label text-md-right col-12 col-md-3 col-lg-3">Title</label>
                                        <div className="col-sm-12 col-md-7">
                                            <input type="text" className="form-control" />
                                        </div>
                                    </div>
                                    <div className="form-group row mb-4">
                                        <label className="col-form-label text-md-right col-12 col-md-3 col-lg-3">Category</label>
                                        <div className="col-sm-12 col-md-7">
                                            <select className="form-control selectric">
                                                <option>Tech</option>
                                                <option>News</option>
                                                <option>Political</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-group row mb-4">
                                        <label className="col-form-label text-md-right col-12 col-md-3 col-lg-3">Content</label>
                                        <div className="col-sm-12 col-md-7">
                                            <textarea className="summernote-simple"></textarea>
                                        </div>
                                    </div>
                                    <div className="form-group row mb-4">
                                        <label className="col-form-label text-md-right col-12 col-md-3 col-lg-3">Thumbnail</label>
                                        <div className="col-sm-12 col-md-7">
                                            <div id="image-preview" className="image-preview">
                                                <label htmlFor="image-upload" id="image-label">
                                                    Choose File
                                                </label>
                                                <input type="file" name="image" id="image-upload" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group row mb-4">
                                        <label className="col-form-label text-md-right col-12 col-md-3 col-lg-3">Tags</label>
                                        <div className="col-sm-12 col-md-7">
                                            <input type="text" className="form-control inputtags" />
                                        </div>
                                    </div>
                                    <div className="form-group row mb-4">
                                        <label className="col-form-label text-md-right col-12 col-md-3 col-lg-3">Status</label>
                                        <div className="col-sm-12 col-md-7">
                                            <select className="form-control selectric">
                                                <option>Publish</option>
                                                <option>Draft</option>
                                                <option>Pending</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-group row mb-4">
                                        <label className="col-form-label text-md-right col-12 col-md-3 col-lg-3"></label>
                                        <div className="col-sm-12 col-md-7">
                                            <button className="btn btn-primary">Create Post</button>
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
