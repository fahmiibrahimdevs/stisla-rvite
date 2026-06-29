import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
    const location = useLocation();

    useEffect(() => {
        // We dynamically load Stisla scripts so they run AFTER React renders the DOM
        const loadScript = (src, id) => {
            return new Promise((resolve, reject) => {
                if (document.getElementById(id)) {
                    // If script already exists, just resolve
                    resolve();
                    return;
                }
                const script = document.createElement("script");
                script.src = src;
                script.id = id;
                script.async = false; // ensure execution order
                script.onload = resolve;
                script.onerror = reject;
                document.body.appendChild(script);
            });
        };

        const initStisla = async () => {
            try {
                await loadScript("/assets/js/stisla.js", "stisla-js");
                await loadScript("/assets/js/scripts.js", "scripts-js");

                // Dispatch custom event to let jQuery know DOM might have changed
                if (window.jQuery) {
                    // The sidebar DOM nodes are preserved across routes, so their original 
                    // event listeners from stisla.js will remain intact.
                    // We don't need to manually init everything because scripts.js does it,
                    // but if we navigate between pages, we might need to refresh nicescroll
                    if (window.jQuery(".main-sidebar").getNiceScroll) {
                        window.jQuery(".main-sidebar").getNiceScroll().resize();
                    }
                }
            } catch (err) {
                console.error("Error loading Stisla scripts:", err);
            }
        };

        initStisla();
    }, [location.pathname]); // Re-run when route changes to ensure plugins re-bind if needed

    return (
        <div id="app">
            <div className="main-wrapper main-wrapper-1">
                <div className="navbar-bg"></div>
                <Navbar />
                <Sidebar />
                <div className="main-content">
                    <section className="section">
                        <Outlet />
                    </section>
                </div>
                <Footer />
            </div>
        </div>
    );
}
