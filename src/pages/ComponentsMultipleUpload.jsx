import React from "react";
import SectionHeader from "../components/SectionHeader";
import Card from "../components/Card";
import useExternalAssets from "../hooks/useExternalAssets";

const DROPZONE_CSS = ["https://cdnjs.cloudflare.com/ajax/libs/dropzone/5.9.3/min/dropzone.min.css"];

const DROPZONE_JS = ["https://cdnjs.cloudflare.com/ajax/libs/dropzone/5.9.3/min/dropzone.min.js", "/assets/js/page/components-multiple-upload.js"];

const BREADCRUMB = [{ label: "Dashboard", href: "#", active: true }, { label: "Components", href: "#" }, { label: "Multiple Upload" }];

const DROPZONE_ELEMENT_ID = "mydropzone";

/**
 * Destroys any existing Dropzone instance on the target element
 * to prevent "Dropzone already attached" errors on re-mount.
 */
function destroyExistingDropzone() {
    if (window.Dropzone && document.getElementById(DROPZONE_ELEMENT_ID)) {
        const existing = window.Dropzone.instances.find((dz) => dz.element.id === DROPZONE_ELEMENT_ID);
        if (existing) existing.destroy();
    }
}

export default function ComponentsMultipleUpload() {
    useExternalAssets({
        css: DROPZONE_CSS,
        js: DROPZONE_JS,
        onReady: destroyExistingDropzone,
        onCleanup: destroyExistingDropzone,
    });

    return (
        <section className="section">
            <SectionHeader title="Multiple Upload" breadcrumb={BREADCRUMB} />

            <div className="section-body">
                <h2 className="section-title">Multiple Upload</h2>
                <p className="section-lead">
                    We use 'Dropzone.js' made by @Dropzone. You can check the full documentation <a href="http://www.dropzonejs.com/">here</a>.
                </p>

                <div className="row">
                    <div className="col-12">
                        <Card title="Multiple Upload">
                            <form action="#" className="dropzone" id={DROPZONE_ELEMENT_ID}>
                                <div className="fallback">
                                    <input name="file" type="file" multiple />
                                </div>
                            </form>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
