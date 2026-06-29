import React from "react";

export default function FeaturesSettingDetail() {
    return (
        <>
            <section className="section">
                <div className="section-header">
                    <div className="section-header-back">
                        <a href="/features-settings" className="btn btn-icon">
                            <i className="fas fa-arrow-left"></i>
                        </a>
                    </div>
                    <h1>General Settings</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item active">
                            <a href="#">Settings</a>
                        </div>
                        <div className="breadcrumb-item">General Settings</div>
                    </div>
                </div>

                <div className="section-body">
                    <h2 className="section-title">All About General Settings</h2>
                    <p className="section-lead">You can adjust all general settings here</p>

                    <div id="output-status"></div>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Jump To</h4>
                                </div>
                                <div className="card-body">
                                    <ul className="nav nav-pills flex-column">
                                        <li className="nav-item">
                                            <a href="#" className="nav-link active">
                                                General
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#" className="nav-link">
                                                SEO
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#" className="nav-link">
                                                Email
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#" className="nav-link">
                                                System
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#" className="nav-link">
                                                Security
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#" className="nav-link">
                                                Automation
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8">
                            <form id="setting-form">
                                <div className="card" id="settings-card">
                                    <div className="card-header">
                                        <h4>General Settings</h4>
                                    </div>
                                    <div className="card-body">
                                        <p className="text-muted">General settings such as, site title, site description, address and so on.</p>
                                        <div className="form-group row align-items-center">
                                            <label htmlFor="site-title" className="form-control-label col-sm-3 text-md-right">
                                                Site Title
                                            </label>
                                            <div className="col-sm-6 col-md-9">
                                                <input type="text" name="site_title" className="form-control" id="site-title" />
                                            </div>
                                        </div>
                                        <div className="form-group row align-items-center">
                                            <label htmlFor="site-description" className="form-control-label col-sm-3 text-md-right">
                                                Site Description
                                            </label>
                                            <div className="col-sm-6 col-md-9">
                                                <textarea className="form-control" name="site_description" id="site-description"></textarea>
                                            </div>
                                        </div>
                                        <div className="form-group row align-items-center">
                                            <label className="form-control-label col-sm-3 text-md-right">Site Logo</label>
                                            <div className="col-sm-6 col-md-9">
                                                <div className="custom-file">
                                                    <input type="file" name="site_logo" className="custom-file-input" id="site-logo" />
                                                    <label className="custom-file-label">Choose File</label>
                                                </div>
                                                <div className="form-text text-muted">The image must have a maximum size of 1MB</div>
                                            </div>
                                        </div>
                                        <div className="form-group row align-items-center">
                                            <label className="form-control-label col-sm-3 text-md-right">Favicon</label>
                                            <div className="col-sm-6 col-md-9">
                                                <div className="custom-file">
                                                    <input type="file" name="site_favicon" className="custom-file-input" id="site-favicon" />
                                                    <label className="custom-file-label">Choose File</label>
                                                </div>
                                                <div className="form-text text-muted">The image must have a maximum size of 1MB</div>
                                            </div>
                                        </div>
                                        <div className="form-group row">
                                            <label className="form-control-label col-sm-3 mt-3 text-md-right">Google Analytics Code</label>
                                            <div className="col-sm-6 col-md-9">
                                                <textarea className="form-control codeeditor" name="google_analytics_code"></textarea>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-footer bg-whitesmoke text-md-right">
                                        <button className="btn btn-primary" id="save-btn">
                                            Save Changes
                                        </button>
                                        <button className="btn btn-secondary" type="button">
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
