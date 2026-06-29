import React from "react";
import { useLocation, Link } from "react-router-dom";

const sidebarData = [
    { type: "header", title: "Dashboard" },
    {
        type: "dropdown",
        title: "Dashboard",
        icon: "fas fa-fire",
        links: [
            { name: "General Dashboard", path: "/dashboard" },
            { name: "Ecommerce Dashboard", path: "/dashboard-ecommerce" },
        ],
    },
    { type: "header", title: "Starter" },
    {
        type: "dropdown",
        title: "Layout",
        icon: "fas fa-columns",
        links: [
            { name: "Default Layout", path: "/layout-default" },
            { name: "Transparent Sidebar", path: "/layout-transparent" },
            { name: "Top Navigation", path: "/layout-top-navigation" },
        ],
    },
    { type: "single", title: "Blank Page", icon: "far fa-square", path: "/blank" },
    {
        type: "dropdown",
        title: "Bootstrap",
        icon: "fas fa-th",
        links: [
            { name: "Alert", path: "/bootstrap-alert" },
            { name: "Badge", path: "/bootstrap-badge" },
            { name: "Breadcrumb", path: "/bootstrap-breadcrumb" },
            { name: "Buttons", path: "/bootstrap-buttons" },
            { name: "Card", path: "/bootstrap-card" },
            { name: "Carousel", path: "/bootstrap-carousel" },
            { name: "Collapse", path: "/bootstrap-collapse" },
            { name: "Dropdown", path: "/bootstrap-dropdown" },
            { name: "Form", path: "/bootstrap-form" },
            { name: "List Group", path: "/bootstrap-list-group" },
            { name: "Media Object", path: "/bootstrap-media-object" },
            { name: "Modal", path: "/bootstrap-modal" },
            { name: "Nav", path: "/bootstrap-nav" },
            { name: "Navbar", path: "/bootstrap-navbar" },
            { name: "Pagination", path: "/bootstrap-pagination" },
            { name: "Popover", path: "/bootstrap-popover" },
            { name: "Progress", path: "/bootstrap-progress" },
            { name: "Table", path: "/bootstrap-table" },
            { name: "Tooltip", path: "/bootstrap-tooltip" },
            { name: "Typography", path: "/bootstrap-typography" },
        ],
    },
    { type: "header", title: "Stisla" },
    {
        type: "dropdown",
        title: "Components",
        icon: "fas fa-th-large",
        links: [
            { name: "Article", path: "/components-article" },
            { name: "Avatar", path: "/components-avatar", className: "beep beep-sidebar" },
            { name: "Chat Box", path: "/components-chat-box" },
            { name: "Empty State", path: "/components-empty-state", className: "beep beep-sidebar" },
            { name: "Gallery", path: "/components-gallery" },
            { name: "Hero", path: "/components-hero", className: "beep beep-sidebar" },
            { name: "Multiple Upload", path: "/components-multiple-upload" },
            { name: "Pricing", path: "/components-pricing", className: "beep beep-sidebar" },
            { name: "Statistic", path: "/components-statistic" },
            { name: "Tab", path: "/components-tab" },
            { name: "Table", path: "/components-table" },
            { name: "User", path: "/components-user" },
            { name: "Wizard", path: "/components-wizard", className: "beep beep-sidebar" },
        ],
    },
    {
        type: "dropdown",
        title: "Forms",
        icon: "far fa-file-alt",
        links: [
            { name: "Advanced Form", path: "/forms-advanced-form" },
            { name: "Editor", path: "/forms-editor" },
            { name: "Validation", path: "/forms-validation" },
        ],
    },
    {
        type: "dropdown",
        title: "Google Maps",
        icon: "fas fa-map-marker-alt",
        links: [
            { name: "Advanced Route", path: "/gmaps-advanced-route" },
            { name: "Draggable Marker", path: "/gmaps-draggable-marker" },
            { name: "Geocoding", path: "/gmaps-geocoding" },
            { name: "Geolocation", path: "/gmaps-geolocation" },
            { name: "Marker", path: "/gmaps-marker" },
            { name: "Multiple Marker", path: "/gmaps-multiple-marker" },
            { name: "Route", path: "/gmaps-route" },
            { name: "Simple", path: "/gmaps-simple" },
        ],
    },
    {
        type: "dropdown",
        title: "Modules",
        icon: "fas fa-plug",
        links: [
            { name: "Calendar", path: "/modules-calendar" },
            { name: "ChartJS", path: "/modules-chartjs" },
            { name: "DataTables", path: "/modules-datatables" },
            { name: "Flag", path: "/modules-flag" },
            { name: "Font Awesome", path: "/modules-font-awesome" },
            { name: "Ion Icons", path: "/modules-ion-icons" },
            { name: "Owl Carousel", path: "/modules-owl-carousel" },
            { name: "Sparkline", path: "/modules-sparkline" },
            { name: "Sweet Alert", path: "/modules-sweet-alert" },
            { name: "Toastr", path: "/modules-toastr" },
            { name: "Vector Map", path: "/modules-vector-map" },
            { name: "Weather Icon", path: "/modules-weather-icon" },
        ],
    },
    { type: "header", title: "Pages" },
    {
        type: "dropdown",
        title: "Auth",
        icon: "far fa-user",
        links: [
            { name: "Forgot Password", path: "/auth-forgot-password" },
            { name: "Login", path: "/auth-login" },
            { name: "Login 2", path: "/auth-login-2", className: "beep beep-sidebar" },
            { name: "Register", path: "/auth-register" },
            { name: "Reset Password", path: "/auth-reset-password" },
        ],
    },
    {
        type: "dropdown",
        title: "Errors",
        icon: "fas fa-exclamation",
        links: [
            { name: "503", path: "/errors-503" },
            { name: "403", path: "/errors-403" },
            { name: "404", path: "/errors-404" },
            { name: "500", path: "/errors-500" },
        ],
    },
    {
        type: "dropdown",
        title: "Features",
        icon: "fas fa-bicycle",
        links: [
            { name: "Activities", path: "/features-activities" },
            { name: "Post Create", path: "/features-post-create" },
            { name: "Posts", path: "/features-posts" },
            { name: "Profile", path: "/features-profile" },
            { name: "Settings", path: "/features-settings" },
            { name: "Setting Detail", path: "/features-setting-detail" },
            { name: "Tickets", path: "/features-tickets" },
        ],
    },
    {
        type: "dropdown",
        title: "Utilities",
        icon: "fas fa-ellipsis-h",
        links: [
            { name: "Contact", path: "/utilities-contact" },
            { name: "Invoice", path: "/utilities-invoice" },
            { name: "Subscribe", path: "/utilities-subscribe" },
        ],
    },
    { type: "single", title: "Credits", icon: "fas fa-pencil-ruler", path: "/credits" },
];

const MenuHeader = ({ title }) => <li className="menu-header">{title}</li>;

const NavItem = ({ title, icon, path }) => {
    const location = useLocation();
    const isActive = location.pathname === path;

    return (
        <li className={isActive ? "active" : ""}>
            <Link className="nav-link" to={path}>
                <i className={icon}></i> <span>{title}</span>
            </Link>
        </li>
    );
};

const NavDropdown = ({ title, icon, links }) => {
    const location = useLocation();
    const isActive = links.some((link) => location.pathname === link.path);

    return (
        <li className={`nav-item dropdown ${isActive ? "active" : ""}`}>
            <a href="#" className="nav-link has-dropdown">
                <i className={icon}></i> <span>{title}</span>
            </a>
            <ul className="dropdown-menu">
                {links.map((link, idx) => (
                    <li key={idx} className={location.pathname === link.path ? "active" : ""}>
                        <Link className={`nav-link ${link.className || ""}`} to={link.path}>
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </li>
    );
};

export default function Sidebar() {
    const location = useLocation();
    const isTransparent = location.pathname === "/layout-transparent";

    return (
        <div className="main-sidebar sidebar-style-2">
            <aside id="sidebar-wrapper">
                <div className={`sidebar-brand ${isTransparent ? "sidebar-gone-show" : ""}`}>
                    <Link to="/">Stisla</Link>
                </div>
                <div className={`sidebar-brand sidebar-brand-sm ${isTransparent ? "sidebar-gone-show" : ""}`}>
                    <Link to="/">St</Link>
                </div>
                <ul className="sidebar-menu">
                    {sidebarData.map((item, idx) => {
                        if (item.type === "header") {
                            return <MenuHeader key={idx} title={item.title} />;
                        }
                        if (item.type === "single") {
                            return <NavItem key={idx} title={item.title} icon={item.icon} path={item.path} />;
                        }
                        if (item.type === "dropdown") {
                            return <NavDropdown key={idx} title={item.title} icon={item.icon} links={item.links} />;
                        }
                        return null;
                    })}
                </ul>

                <div className="mt-4 mb-4 p-3 hide-sidebar-mini">
                    <a href="https://getstisla.com/docs" className="btn btn-primary btn-lg btn-block btn-icon-split">
                        <i className="fas fa-rocket"></i> <div>Documentation</div>
                    </a>
                </div>
            </aside>
        </div>
    );
}
