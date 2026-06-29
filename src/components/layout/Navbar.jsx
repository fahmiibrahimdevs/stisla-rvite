import { useLocation } from "react-router-dom";

export default function Navbar() {
    const location = useLocation();
    const isTransparent = location.pathname === "/layout-transparent";

    return (
        <nav className="navbar navbar-expand-lg main-navbar">
            {isTransparent ? (
                <>
                    <a href="/" className="navbar-brand sidebar-gone-hide">
                        Stisla
                    </a>
                    <a href="#" className="nav-link sidebar-gone-show" data-toggle="sidebar">
                        <i className="fas fa-bars"></i>
                    </a>
                    <div className="nav-collapse">
                        <a className="sidebar-gone-show nav-collapse-toggle nav-link" href="#">
                            <i className="fas fa-ellipsis-v"></i>
                        </a>
                        <ul className="navbar-nav">
                            <li className="nav-item active">
                                <a href="#" className="nav-link">
                                    Application
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#" className="nav-link">
                                    Report Something
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#" className="nav-link">
                                    Server Status
                                </a>
                            </li>
                        </ul>
                    </div>
                    <form className="form-inline ml-auto">
                        <ul className="navbar-nav">
                            <li>
                                <a href="#" data-toggle="search" className="nav-link nav-link-lg d-sm-none">
                                    <i className="fas fa-search"></i>
                                </a>
                            </li>
                        </ul>
                        <div className="search-element">
                            <input className="form-control" type="search" placeholder="Search" aria-label="Search" data-width="250" />
                            <button className="btn" type="submit">
                                <i className="fas fa-search"></i>
                            </button>
                        </div>
                    </form>
                </>
            ) : (
                <form className="form-inline mr-auto">
                    <ul className="navbar-nav mr-3">
                        <li>
                            <a href="#" data-toggle="sidebar" className="nav-link nav-link-lg">
                                <i className="fas fa-bars"></i>
                            </a>
                        </li>
                        <li>
                            <a href="#" data-toggle="search" className="nav-link nav-link-lg d-sm-none">
                                <i className="fas fa-search"></i>
                            </a>
                        </li>
                    </ul>
                    <div className="search-element">
                        <input className="form-control" type="search" placeholder="Search" aria-label="Search" data-width="250" />
                        <button className="btn" type="submit">
                            <i className="fas fa-search"></i>
                        </button>
                    </div>
                </form>
            )}
            <ul className="navbar-nav navbar-right">
                <li className="dropdown">
                    <a href="#" data-toggle="dropdown" className="nav-link dropdown-toggle nav-link-lg nav-link-user">
                        <img alt="image" src="/assets/img/avatar/avatar-1.png" className="rounded-circle mr-2" />
                        <div className="d-sm-none d-lg-inline-block">Hi, Admin</div>
                    </a>
                    <div className="dropdown-menu dropdown-menu-right">
                        <div className="dropdown-title">Logged in 5 min ago</div>
                        <a href="#" className="dropdown-item has-icon">
                            {" "}
                            <i className="far fa-user"></i> Profile{" "}
                        </a>
                        <a href="#" className="dropdown-item has-icon">
                            {" "}
                            <i className="fas fa-bolt"></i> Activities{" "}
                        </a>
                        <a href="#" className="dropdown-item has-icon">
                            {" "}
                            <i className="fas fa-cog"></i> Settings{" "}
                        </a>
                        <div className="dropdown-divider"></div>
                        <a href="#" className="dropdown-item has-icon text-danger">
                            {" "}
                            <i className="fas fa-sign-out-alt"></i> Logout{" "}
                        </a>
                    </div>
                </li>
            </ul>
        </nav>
    );
}
