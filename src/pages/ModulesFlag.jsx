import React, { useEffect } from "react";

export default function ModulesFlag() {
    useEffect(() => {
        const cssLinks = ["https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/css/flag-icon.min.css"];

        const jsLinks = [];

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
        };

        initAll();
    }, []);

    return (
        <>
            <section className="section">
                <div className="section-header">
                    <h1>Flag</h1>
                    <div className="section-header-breadcrumb">
                        <div className="breadcrumb-item active">
                            <a href="#">Dashboard</a>
                        </div>
                        <div className="breadcrumb-item">
                            <a href="#">Modules</a>
                        </div>
                        <div className="breadcrumb-item">Flag</div>
                    </div>
                </div>
                <div className="section-body">
                    <h2 className="section-title">Flag</h2>
                    <p className="section-lead">We also added the 'flag-icon-css' library to make it easier for you to display the country icon. This library was created by @lipis</p>

                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <h4>Flag</h4>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Afghanistan" data-continent="Asia">
                                                <div className="mb-2" title="Afghanistan">
                                                    <span className="badge badge-primary">AF</span>
                                                    Afghanistan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/af.svg" alt="Afghanistan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Aland Islands" data-continent="Europe">
                                                <div className="mb-2" title="Aland Islands">
                                                    <span className="badge badge-primary">AX</span>
                                                    Aland Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ax.svg" alt="Aland Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Albania" data-continent="Europe">
                                                <div className="mb-2" title="Albania">
                                                    <span className="badge badge-primary">AL</span>
                                                    Albania
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/al.svg" alt="Albania Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Algeria" data-continent="Africa">
                                                <div className="mb-2" title="Algeria">
                                                    <span className="badge badge-primary">DZ</span>
                                                    Algeria
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/dz.svg" alt="Algeria Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="American Samoa" data-continent="Oceania">
                                                <div className="mb-2" title="American Samoa">
                                                    <span className="badge badge-primary">AS</span>
                                                    American Samoa
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/as.svg" alt="American Samoa Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Andorra" data-continent="Europe">
                                                <div className="mb-2" title="Andorra">
                                                    <span className="badge badge-primary">AD</span>
                                                    Andorra
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ad.svg" alt="Andorra Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Angola" data-continent="Africa">
                                                <div className="mb-2" title="Angola">
                                                    <span className="badge badge-primary">AO</span>
                                                    Angola
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ao.svg" alt="Angola Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Anguilla" data-continent="North America">
                                                <div className="mb-2" title="Anguilla">
                                                    <span className="badge badge-primary">AI</span>
                                                    Anguilla
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ai.svg" alt="Anguilla Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Antigua and Barbuda" data-continent="North America">
                                                <div className="mb-2" title="Antigua and Barbuda">
                                                    <span className="badge badge-primary">AG</span>
                                                    Antigua and Barbuda
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ag.svg" alt="Antigua and Barbuda Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Argentina" data-continent="South America">
                                                <div className="mb-2" title="Argentina">
                                                    <span className="badge badge-primary">AR</span>
                                                    Argentina
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ar.svg" alt="Argentina Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Armenia" data-continent="Asia">
                                                <div className="mb-2" title="Armenia">
                                                    <span className="badge badge-primary">AM</span>
                                                    Armenia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/am.svg" alt="Armenia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Aruba" data-continent="South America">
                                                <div className="mb-2" title="Aruba">
                                                    <span className="badge badge-primary">AW</span>
                                                    Aruba
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/aw.svg" alt="Aruba Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Australia" data-continent="Oceania">
                                                <div className="mb-2" title="Australia">
                                                    <span className="badge badge-primary">AU</span>
                                                    Australia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/au.svg" alt="Australia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Austria" data-continent="Europe">
                                                <div className="mb-2" title="Austria">
                                                    <span className="badge badge-primary">AT</span>
                                                    Austria
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/at.svg" alt="Austria Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Azerbaijan" data-continent="Asia">
                                                <div className="mb-2" title="Azerbaijan">
                                                    <span className="badge badge-primary">AZ</span>
                                                    Azerbaijan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/az.svg" alt="Azerbaijan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bahamas" data-continent="North America">
                                                <div className="mb-2" title="Bahamas">
                                                    <span className="badge badge-primary">BS</span>
                                                    Bahamas
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bs.svg" alt="Bahamas Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bahrain" data-continent="Asia">
                                                <div className="mb-2" title="Bahrain">
                                                    <span className="badge badge-primary">BH</span>
                                                    Bahrain
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bh.svg" alt="Bahrain Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bangladesh" data-continent="Asia">
                                                <div className="mb-2" title="Bangladesh">
                                                    <span className="badge badge-primary">BD</span>
                                                    Bangladesh
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bd.svg" alt="Bangladesh Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Barbados" data-continent="North America">
                                                <div className="mb-2" title="Barbados">
                                                    <span className="badge badge-primary">BB</span>
                                                    Barbados
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bb.svg" alt="Barbados Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Belarus" data-continent="Europe">
                                                <div className="mb-2" title="Belarus">
                                                    <span className="badge badge-primary">BY</span>
                                                    Belarus
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/by.svg" alt="Belarus Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Belgium" data-continent="Europe">
                                                <div className="mb-2" title="Belgium">
                                                    <span className="badge badge-primary">BE</span>
                                                    Belgium
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/be.svg" alt="Belgium Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Belize" data-continent="North America">
                                                <div className="mb-2" title="Belize">
                                                    <span className="badge badge-primary">BZ</span>
                                                    Belize
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bz.svg" alt="Belize Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Benin" data-continent="Africa">
                                                <div className="mb-2" title="Benin">
                                                    <span className="badge badge-primary">BJ</span>
                                                    Benin
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bj.svg" alt="Benin Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bermuda" data-continent="North America">
                                                <div className="mb-2" title="Bermuda">
                                                    <span className="badge badge-primary">BM</span>
                                                    Bermuda
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bm.svg" alt="Bermuda Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bhutan" data-continent="Asia">
                                                <div className="mb-2" title="Bhutan">
                                                    <span className="badge badge-primary">BT</span>
                                                    Bhutan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bt.svg" alt="Bhutan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bolivia (Plurinational State of)" data-continent="South America">
                                                <div className="mb-2" title="Bolivia (Plurinational State of)">
                                                    <span className="badge badge-primary">BO</span>
                                                    Bolivia (Plurinational State of)
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bo.svg" alt="Bolivia (Plurinational State of) Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bonaire, Sint Eustatius and Saba" data-continent="South America">
                                                <div className="mb-2" title="Bonaire, Sint Eustatius and Saba">
                                                    <span className="badge badge-primary">BQ</span>
                                                    Bonaire, Sint Eustatius and Saba
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bq.svg" alt="Bonaire, Sint Eustatius and Saba Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bosnia and Herzegovina" data-continent="Europe">
                                                <div className="mb-2" title="Bosnia and Herzegovina">
                                                    <span className="badge badge-primary">BA</span>
                                                    Bosnia and Herzegovina
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ba.svg" alt="Bosnia and Herzegovina Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Botswana" data-continent="Africa">
                                                <div className="mb-2" title="Botswana">
                                                    <span className="badge badge-primary">BW</span>
                                                    Botswana
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bw.svg" alt="Botswana Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Brazil" data-continent="South America">
                                                <div className="mb-2" title="Brazil">
                                                    <span className="badge badge-primary">BR</span>
                                                    Brazil
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/br.svg" alt="Brazil Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="British Indian Ocean Territory" data-continent="Asia">
                                                <div className="mb-2" title="British Indian Ocean Territory">
                                                    <span className="badge badge-primary">IO</span>
                                                    British Indian Ocean Territory
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/io.svg" alt="British Indian Ocean Territory Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Brunei Darussalam" data-continent="Asia">
                                                <div className="mb-2" title="Brunei Darussalam">
                                                    <span className="badge badge-primary">BN</span>
                                                    Brunei Darussalam
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bn.svg" alt="Brunei Darussalam Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Bulgaria" data-continent="Europe">
                                                <div className="mb-2" title="Bulgaria">
                                                    <span className="badge badge-primary">BG</span>
                                                    Bulgaria
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bg.svg" alt="Bulgaria Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Burkina Faso" data-continent="Africa">
                                                <div className="mb-2" title="Burkina Faso">
                                                    <span className="badge badge-primary">BF</span>
                                                    Burkina Faso
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bf.svg" alt="Burkina Faso Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Burundi" data-continent="Africa">
                                                <div className="mb-2" title="Burundi">
                                                    <span className="badge badge-primary">BI</span>
                                                    Burundi
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bi.svg" alt="Burundi Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cabo Verde" data-continent="Africa">
                                                <div className="mb-2" title="Cabo Verde">
                                                    <span className="badge badge-primary">CV</span>
                                                    Cabo Verde
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cv.svg" alt="Cabo Verde Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cambodia" data-continent="Asia">
                                                <div className="mb-2" title="Cambodia">
                                                    <span className="badge badge-primary">KH</span>
                                                    Cambodia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/kh.svg" alt="Cambodia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cameroon" data-continent="Africa">
                                                <div className="mb-2" title="Cameroon">
                                                    <span className="badge badge-primary">CM</span>
                                                    Cameroon
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cm.svg" alt="Cameroon Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Canada" data-continent="North America">
                                                <div className="mb-2" title="Canada">
                                                    <span className="badge badge-primary">CA</span>
                                                    Canada
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ca.svg" alt="Canada Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cayman Islands" data-continent="North America">
                                                <div className="mb-2" title="Cayman Islands">
                                                    <span className="badge badge-primary">KY</span>
                                                    Cayman Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ky.svg" alt="Cayman Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Central African Republic" data-continent="Africa">
                                                <div className="mb-2" title="Central African Republic">
                                                    <span className="badge badge-primary">CF</span>
                                                    Central African Republic
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cf.svg" alt="Central African Republic Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Chad" data-continent="Africa">
                                                <div className="mb-2" title="Chad">
                                                    <span className="badge badge-primary">TD</span>
                                                    Chad
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/td.svg" alt="Chad Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Chile" data-continent="South America">
                                                <div className="mb-2" title="Chile">
                                                    <span className="badge badge-primary">CL</span>
                                                    Chile
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cl.svg" alt="Chile Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="China" data-continent="Asia">
                                                <div className="mb-2" title="China">
                                                    <span className="badge badge-primary">CN</span>
                                                    China
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cn.svg" alt="China Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Christmas Island" data-continent="Asia">
                                                <div className="mb-2" title="Christmas Island">
                                                    <span className="badge badge-primary">CX</span>
                                                    Christmas Island
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cx.svg" alt="Christmas Island Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cocos (Keeling) Islands" data-continent="Asia">
                                                <div className="mb-2" title="Cocos (Keeling) Islands">
                                                    <span className="badge badge-primary">CC</span>
                                                    Cocos (Keeling) Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cc.svg" alt="Cocos (Keeling) Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Colombia" data-continent="South America">
                                                <div className="mb-2" title="Colombia">
                                                    <span className="badge badge-primary">CO</span>
                                                    Colombia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/co.svg" alt="Colombia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Comoros" data-continent="Africa">
                                                <div className="mb-2" title="Comoros">
                                                    <span className="badge badge-primary">KM</span>
                                                    Comoros
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/km.svg" alt="Comoros Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cook Islands" data-continent="Oceania">
                                                <div className="mb-2" title="Cook Islands">
                                                    <span className="badge badge-primary">CK</span>
                                                    Cook Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ck.svg" alt="Cook Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Costa Rica" data-continent="North America">
                                                <div className="mb-2" title="Costa Rica">
                                                    <span className="badge badge-primary">CR</span>
                                                    Costa Rica
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cr.svg" alt="Costa Rica Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Croatia" data-continent="Europe">
                                                <div className="mb-2" title="Croatia">
                                                    <span className="badge badge-primary">HR</span>
                                                    Croatia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/hr.svg" alt="Croatia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cuba" data-continent="North America">
                                                <div className="mb-2" title="Cuba">
                                                    <span className="badge badge-primary">CU</span>
                                                    Cuba
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cu.svg" alt="Cuba Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Curaçao" data-continent="South America">
                                                <div className="mb-2" title="Curaçao">
                                                    <span className="badge badge-primary">CW</span>
                                                    Curaçao
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cw.svg" alt="Curaçao Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Cyprus" data-continent="Europe">
                                                <div className="mb-2" title="Cyprus">
                                                    <span className="badge badge-primary">CY</span>
                                                    Cyprus
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cy.svg" alt="Cyprus Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Czech Republic" data-continent="Europe">
                                                <div className="mb-2" title="Czech Republic">
                                                    <span className="badge badge-primary">CZ</span>
                                                    Czech Republic
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cz.svg" alt="Czech Republic Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Côte d&#39;Ivoire" data-continent="Africa">
                                                <div className="mb-2" title="Côte d&#39;Ivoire">
                                                    <span className="badge badge-primary">CI</span>
                                                    Côte d&#39;Ivoire
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ci.svg" alt="Côte d&#39;Ivoire Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Democratic Republic of the Congo" data-continent="Africa">
                                                <div className="mb-2" title="Democratic Republic of the Congo">
                                                    <span className="badge badge-primary">CD</span>
                                                    Democratic Republic of the Congo
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cd.svg" alt="Democratic Republic of the Congo Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Denmark" data-continent="Europe">
                                                <div className="mb-2" title="Denmark">
                                                    <span className="badge badge-primary">DK</span>
                                                    Denmark
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/dk.svg" alt="Denmark Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Djibouti" data-continent="Africa">
                                                <div className="mb-2" title="Djibouti">
                                                    <span className="badge badge-primary">DJ</span>
                                                    Djibouti
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/dj.svg" alt="Djibouti Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Dominica" data-continent="North America">
                                                <div className="mb-2" title="Dominica">
                                                    <span className="badge badge-primary">DM</span>
                                                    Dominica
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/dm.svg" alt="Dominica Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Dominican Republic" data-continent="North America">
                                                <div className="mb-2" title="Dominican Republic">
                                                    <span className="badge badge-primary">DO</span>
                                                    Dominican Republic
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/do.svg" alt="Dominican Republic Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Ecuador" data-continent="South America">
                                                <div className="mb-2" title="Ecuador">
                                                    <span className="badge badge-primary">EC</span>
                                                    Ecuador
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ec.svg" alt="Ecuador Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Egypt" data-continent="Africa">
                                                <div className="mb-2" title="Egypt">
                                                    <span className="badge badge-primary">EG</span>
                                                    Egypt
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/eg.svg" alt="Egypt Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="El Salvador" data-continent="North America">
                                                <div className="mb-2" title="El Salvador">
                                                    <span className="badge badge-primary">SV</span>
                                                    El Salvador
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sv.svg" alt="El Salvador Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Equatorial Guinea" data-continent="Africa">
                                                <div className="mb-2" title="Equatorial Guinea">
                                                    <span className="badge badge-primary">GQ</span>
                                                    Equatorial Guinea
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gq.svg" alt="Equatorial Guinea Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Eritrea" data-continent="Africa">
                                                <div className="mb-2" title="Eritrea">
                                                    <span className="badge badge-primary">ER</span>
                                                    Eritrea
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/er.svg" alt="Eritrea Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Estonia" data-continent="Europe">
                                                <div className="mb-2" title="Estonia">
                                                    <span className="badge badge-primary">EE</span>
                                                    Estonia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ee.svg" alt="Estonia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Ethiopia" data-continent="Africa">
                                                <div className="mb-2" title="Ethiopia">
                                                    <span className="badge badge-primary">ET</span>
                                                    Ethiopia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/et.svg" alt="Ethiopia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Falkland Islands" data-continent="South America">
                                                <div className="mb-2" title="Falkland Islands">
                                                    <span className="badge badge-primary">FK</span>
                                                    Falkland Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/fk.svg" alt="Falkland Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Faroe Islands" data-continent="Europe">
                                                <div className="mb-2" title="Faroe Islands">
                                                    <span className="badge badge-primary">FO</span>
                                                    Faroe Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/fo.svg" alt="Faroe Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Federated States of Micronesia" data-continent="Oceania">
                                                <div className="mb-2" title="Federated States of Micronesia">
                                                    <span className="badge badge-primary">FM</span>
                                                    Federated States of Micronesia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/fm.svg" alt="Federated States of Micronesia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Fiji" data-continent="Oceania">
                                                <div className="mb-2" title="Fiji">
                                                    <span className="badge badge-primary">FJ</span>
                                                    Fiji
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/fj.svg" alt="Fiji Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Finland" data-continent="Europe">
                                                <div className="mb-2" title="Finland">
                                                    <span className="badge badge-primary">FI</span>
                                                    Finland
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/fi.svg" alt="Finland Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Former Yugoslav Republic of Macedonia" data-continent="Europe">
                                                <div className="mb-2" title="Former Yugoslav Republic of Macedonia">
                                                    <span className="badge badge-primary">MK</span>
                                                    Former Yugoslav Republic of Macedonia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mk.svg" alt="Former Yugoslav Republic of Macedonia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="France" data-continent="Europe">
                                                <div className="mb-2" title="France">
                                                    <span className="badge badge-primary">FR</span>
                                                    France
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/fr.svg" alt="France Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="French Guiana" data-continent="South America">
                                                <div className="mb-2" title="French Guiana">
                                                    <span className="badge badge-primary">GF</span>
                                                    French Guiana
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gf.svg" alt="French Guiana Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="French Polynesia" data-continent="Oceania">
                                                <div className="mb-2" title="French Polynesia">
                                                    <span className="badge badge-primary">PF</span>
                                                    French Polynesia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pf.svg" alt="French Polynesia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="French Southern Territories" data-continent="Africa">
                                                <div className="mb-2" title="French Southern Territories">
                                                    <span className="badge badge-primary">TF</span>
                                                    French Southern Territories
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tf.svg" alt="French Southern Territories Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Gabon" data-continent="Africa">
                                                <div className="mb-2" title="Gabon">
                                                    <span className="badge badge-primary">GA</span>
                                                    Gabon
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ga.svg" alt="Gabon Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Gambia" data-continent="Africa">
                                                <div className="mb-2" title="Gambia">
                                                    <span className="badge badge-primary">GM</span>
                                                    Gambia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gm.svg" alt="Gambia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Georgia" data-continent="Asia">
                                                <div className="mb-2" title="Georgia">
                                                    <span className="badge badge-primary">GE</span>
                                                    Georgia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ge.svg" alt="Georgia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Germany" data-continent="Europe">
                                                <div className="mb-2" title="Germany">
                                                    <span className="badge badge-primary">DE</span>
                                                    Germany
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/de.svg" alt="Germany Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Ghana" data-continent="Africa">
                                                <div className="mb-2" title="Ghana">
                                                    <span className="badge badge-primary">GH</span>
                                                    Ghana
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gh.svg" alt="Ghana Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Gibraltar" data-continent="Europe">
                                                <div className="mb-2" title="Gibraltar">
                                                    <span className="badge badge-primary">GI</span>
                                                    Gibraltar
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gi.svg" alt="Gibraltar Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Greece" data-continent="Europe">
                                                <div className="mb-2" title="Greece">
                                                    <span className="badge badge-primary">GR</span>
                                                    Greece
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gr.svg" alt="Greece Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Greenland" data-continent="North America">
                                                <div className="mb-2" title="Greenland">
                                                    <span className="badge badge-primary">GL</span>
                                                    Greenland
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gl.svg" alt="Greenland Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Grenada" data-continent="North America">
                                                <div className="mb-2" title="Grenada">
                                                    <span className="badge badge-primary">GD</span>
                                                    Grenada
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gd.svg" alt="Grenada Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Guadeloupe" data-continent="North America">
                                                <div className="mb-2" title="Guadeloupe">
                                                    <span className="badge badge-primary">GP</span>
                                                    Guadeloupe
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gp.svg" alt="Guadeloupe Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Guam" data-continent="Oceania">
                                                <div className="mb-2" title="Guam">
                                                    <span className="badge badge-primary">GU</span>
                                                    Guam
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gu.svg" alt="Guam Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Guatemala" data-continent="North America">
                                                <div className="mb-2" title="Guatemala">
                                                    <span className="badge badge-primary">GT</span>
                                                    Guatemala
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gt.svg" alt="Guatemala Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Guernsey" data-continent="Europe">
                                                <div className="mb-2" title="Guernsey">
                                                    <span className="badge badge-primary">GG</span>
                                                    Guernsey
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gg.svg" alt="Guernsey Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Guinea" data-continent="Africa">
                                                <div className="mb-2" title="Guinea">
                                                    <span className="badge badge-primary">GN</span>
                                                    Guinea
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gn.svg" alt="Guinea Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Guinea-Bissau" data-continent="Africa">
                                                <div className="mb-2" title="Guinea-Bissau">
                                                    <span className="badge badge-primary">GW</span>
                                                    Guinea-Bissau
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gw.svg" alt="Guinea-Bissau Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Guyana" data-continent="South America">
                                                <div className="mb-2" title="Guyana">
                                                    <span className="badge badge-primary">GY</span>
                                                    Guyana
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gy.svg" alt="Guyana Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Haiti" data-continent="North America">
                                                <div className="mb-2" title="Haiti">
                                                    <span className="badge badge-primary">HT</span>
                                                    Haiti
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ht.svg" alt="Haiti Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Holy See" data-continent="Europe">
                                                <div className="mb-2" title="Holy See">
                                                    <span className="badge badge-primary">VA</span>
                                                    Holy See
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/va.svg" alt="Holy See Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Honduras" data-continent="North America">
                                                <div className="mb-2" title="Honduras">
                                                    <span className="badge badge-primary">HN</span>
                                                    Honduras
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/hn.svg" alt="Honduras Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Hong Kong" data-continent="Asia">
                                                <div className="mb-2" title="Hong Kong">
                                                    <span className="badge badge-primary">HK</span>
                                                    Hong Kong
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/hk.svg" alt="Hong Kong Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Hungary" data-continent="Europe">
                                                <div className="mb-2" title="Hungary">
                                                    <span className="badge badge-primary">HU</span>
                                                    Hungary
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/hu.svg" alt="Hungary Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Iceland" data-continent="Europe">
                                                <div className="mb-2" title="Iceland">
                                                    <span className="badge badge-primary">IS</span>
                                                    Iceland
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/is.svg" alt="Iceland Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="India" data-continent="Asia">
                                                <div className="mb-2" title="India">
                                                    <span className="badge badge-primary">IN</span>
                                                    India
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/in.svg" alt="India Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Indonesia" data-continent="Asia">
                                                <div className="mb-2" title="Indonesia">
                                                    <span className="badge badge-primary">ID</span>
                                                    Indonesia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/id.svg" alt="Indonesia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Iran (Islamic Republic of)" data-continent="Asia">
                                                <div className="mb-2" title="Iran (Islamic Republic of)">
                                                    <span className="badge badge-primary">IR</span>
                                                    Iran (Islamic Republic of)
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ir.svg" alt="Iran (Islamic Republic of) Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Iraq" data-continent="Asia">
                                                <div className="mb-2" title="Iraq">
                                                    <span className="badge badge-primary">IQ</span>
                                                    Iraq
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/iq.svg" alt="Iraq Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Ireland" data-continent="Europe">
                                                <div className="mb-2" title="Ireland">
                                                    <span className="badge badge-primary">IE</span>
                                                    Ireland
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ie.svg" alt="Ireland Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Isle of Man" data-continent="Europe">
                                                <div className="mb-2" title="Isle of Man">
                                                    <span className="badge badge-primary">IM</span>
                                                    Isle of Man
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/im.svg" alt="Isle of Man Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Israel" data-continent="Asia">
                                                <div className="mb-2" title="Israel">
                                                    <span className="badge badge-primary">IL</span>
                                                    Israel
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/il.svg" alt="Israel Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Italy" data-continent="Europe">
                                                <div className="mb-2" title="Italy">
                                                    <span className="badge badge-primary">IT</span>
                                                    Italy
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/it.svg" alt="Italy Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Jamaica" data-continent="North America">
                                                <div className="mb-2" title="Jamaica">
                                                    <span className="badge badge-primary">JM</span>
                                                    Jamaica
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/jm.svg" alt="Jamaica Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Japan" data-continent="Asia">
                                                <div className="mb-2" title="Japan">
                                                    <span className="badge badge-primary">JP</span>
                                                    Japan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/jp.svg" alt="Japan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Jersey" data-continent="Europe">
                                                <div className="mb-2" title="Jersey">
                                                    <span className="badge badge-primary">JE</span>
                                                    Jersey
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/je.svg" alt="Jersey Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Jordan" data-continent="Asia">
                                                <div className="mb-2" title="Jordan">
                                                    <span className="badge badge-primary">JO</span>
                                                    Jordan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/jo.svg" alt="Jordan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Kazakhstan" data-continent="Asia">
                                                <div className="mb-2" title="Kazakhstan">
                                                    <span className="badge badge-primary">KZ</span>
                                                    Kazakhstan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/kz.svg" alt="Kazakhstan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Kenya" data-continent="Africa">
                                                <div className="mb-2" title="Kenya">
                                                    <span className="badge badge-primary">KE</span>
                                                    Kenya
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ke.svg" alt="Kenya Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Kiribati" data-continent="Oceania">
                                                <div className="mb-2" title="Kiribati">
                                                    <span className="badge badge-primary">KI</span>
                                                    Kiribati
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ki.svg" alt="Kiribati Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Kuwait" data-continent="Asia">
                                                <div className="mb-2" title="Kuwait">
                                                    <span className="badge badge-primary">KW</span>
                                                    Kuwait
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/kw.svg" alt="Kuwait Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Kyrgyzstan" data-continent="Asia">
                                                <div className="mb-2" title="Kyrgyzstan">
                                                    <span className="badge badge-primary">KG</span>
                                                    Kyrgyzstan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/kg.svg" alt="Kyrgyzstan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Laos" data-continent="Asia">
                                                <div className="mb-2" title="Laos">
                                                    <span className="badge badge-primary">LA</span>
                                                    Laos
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/la.svg" alt="Laos Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Latvia" data-continent="Europe">
                                                <div className="mb-2" title="Latvia">
                                                    <span className="badge badge-primary">LV</span>
                                                    Latvia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/lv.svg" alt="Latvia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Lebanon" data-continent="Asia">
                                                <div className="mb-2" title="Lebanon">
                                                    <span className="badge badge-primary">LB</span>
                                                    Lebanon
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/lb.svg" alt="Lebanon Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Lesotho" data-continent="Africa">
                                                <div className="mb-2" title="Lesotho">
                                                    <span className="badge badge-primary">LS</span>
                                                    Lesotho
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ls.svg" alt="Lesotho Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Liberia" data-continent="Africa">
                                                <div className="mb-2" title="Liberia">
                                                    <span className="badge badge-primary">LR</span>
                                                    Liberia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/lr.svg" alt="Liberia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Libya" data-continent="Africa">
                                                <div className="mb-2" title="Libya">
                                                    <span className="badge badge-primary">LY</span>
                                                    Libya
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ly.svg" alt="Libya Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Liechtenstein" data-continent="Europe">
                                                <div className="mb-2" title="Liechtenstein">
                                                    <span className="badge badge-primary">LI</span>
                                                    Liechtenstein
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/li.svg" alt="Liechtenstein Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Lithuania" data-continent="Europe">
                                                <div className="mb-2" title="Lithuania">
                                                    <span className="badge badge-primary">LT</span>
                                                    Lithuania
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/lt.svg" alt="Lithuania Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Luxembourg" data-continent="Europe">
                                                <div className="mb-2" title="Luxembourg">
                                                    <span className="badge badge-primary">LU</span>
                                                    Luxembourg
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/lu.svg" alt="Luxembourg Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Macau" data-continent="Asia">
                                                <div className="mb-2" title="Macau">
                                                    <span className="badge badge-primary">MO</span>
                                                    Macau
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mo.svg" alt="Macau Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Madagascar" data-continent="Africa">
                                                <div className="mb-2" title="Madagascar">
                                                    <span className="badge badge-primary">MG</span>
                                                    Madagascar
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mg.svg" alt="Madagascar Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Malawi" data-continent="Africa">
                                                <div className="mb-2" title="Malawi">
                                                    <span className="badge badge-primary">MW</span>
                                                    Malawi
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mw.svg" alt="Malawi Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Malaysia" data-continent="Asia">
                                                <div className="mb-2" title="Malaysia">
                                                    <span className="badge badge-primary">MY</span>
                                                    Malaysia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/my.svg" alt="Malaysia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Maldives" data-continent="Asia">
                                                <div className="mb-2" title="Maldives">
                                                    <span className="badge badge-primary">MV</span>
                                                    Maldives
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mv.svg" alt="Maldives Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Mali" data-continent="Africa">
                                                <div className="mb-2" title="Mali">
                                                    <span className="badge badge-primary">ML</span>
                                                    Mali
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ml.svg" alt="Mali Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Malta" data-continent="Europe">
                                                <div className="mb-2" title="Malta">
                                                    <span className="badge badge-primary">MT</span>
                                                    Malta
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mt.svg" alt="Malta Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Marshall Islands" data-continent="Oceania">
                                                <div className="mb-2" title="Marshall Islands">
                                                    <span className="badge badge-primary">MH</span>
                                                    Marshall Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mh.svg" alt="Marshall Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Martinique" data-continent="North America">
                                                <div className="mb-2" title="Martinique">
                                                    <span className="badge badge-primary">MQ</span>
                                                    Martinique
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mq.svg" alt="Martinique Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Mauritania" data-continent="Africa">
                                                <div className="mb-2" title="Mauritania">
                                                    <span className="badge badge-primary">MR</span>
                                                    Mauritania
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mr.svg" alt="Mauritania Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Mauritius" data-continent="Africa">
                                                <div className="mb-2" title="Mauritius">
                                                    <span className="badge badge-primary">MU</span>
                                                    Mauritius
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mu.svg" alt="Mauritius Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Mayotte" data-continent="Africa">
                                                <div className="mb-2" title="Mayotte">
                                                    <span className="badge badge-primary">YT</span>
                                                    Mayotte
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/yt.svg" alt="Mayotte Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Mexico" data-continent="North America">
                                                <div className="mb-2" title="Mexico">
                                                    <span className="badge badge-primary">MX</span>
                                                    Mexico
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mx.svg" alt="Mexico Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Moldova" data-continent="Europe">
                                                <div className="mb-2" title="Moldova">
                                                    <span className="badge badge-primary">MD</span>
                                                    Moldova
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/md.svg" alt="Moldova Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Monaco" data-continent="Europe">
                                                <div className="mb-2" title="Monaco">
                                                    <span className="badge badge-primary">MC</span>
                                                    Monaco
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mc.svg" alt="Monaco Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Mongolia" data-continent="Asia">
                                                <div className="mb-2" title="Mongolia">
                                                    <span className="badge badge-primary">MN</span>
                                                    Mongolia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mn.svg" alt="Mongolia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Montenegro" data-continent="Europe">
                                                <div className="mb-2" title="Montenegro">
                                                    <span className="badge badge-primary">ME</span>
                                                    Montenegro
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/me.svg" alt="Montenegro Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Montserrat" data-continent="North America">
                                                <div className="mb-2" title="Montserrat">
                                                    <span className="badge badge-primary">MS</span>
                                                    Montserrat
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ms.svg" alt="Montserrat Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Morocco" data-continent="Africa">
                                                <div className="mb-2" title="Morocco">
                                                    <span className="badge badge-primary">MA</span>
                                                    Morocco
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ma.svg" alt="Morocco Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Mozambique" data-continent="Africa">
                                                <div className="mb-2" title="Mozambique">
                                                    <span className="badge badge-primary">MZ</span>
                                                    Mozambique
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mz.svg" alt="Mozambique Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Myanmar" data-continent="Asia">
                                                <div className="mb-2" title="Myanmar">
                                                    <span className="badge badge-primary">MM</span>
                                                    Myanmar
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mm.svg" alt="Myanmar Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Namibia" data-continent="Africa">
                                                <div className="mb-2" title="Namibia">
                                                    <span className="badge badge-primary">NA</span>
                                                    Namibia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/na.svg" alt="Namibia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Nauru" data-continent="Oceania">
                                                <div className="mb-2" title="Nauru">
                                                    <span className="badge badge-primary">NR</span>
                                                    Nauru
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/nr.svg" alt="Nauru Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Nepal" data-continent="Asia">
                                                <div className="mb-2" title="Nepal">
                                                    <span className="badge badge-primary">NP</span>
                                                    Nepal
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/np.svg" alt="Nepal Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Netherlands" data-continent="Europe">
                                                <div className="mb-2" title="Netherlands">
                                                    <span className="badge badge-primary">NL</span>
                                                    Netherlands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/nl.svg" alt="Netherlands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="New Caledonia" data-continent="Oceania">
                                                <div className="mb-2" title="New Caledonia">
                                                    <span className="badge badge-primary">NC</span>
                                                    New Caledonia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/nc.svg" alt="New Caledonia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="New Zealand" data-continent="Oceania">
                                                <div className="mb-2" title="New Zealand">
                                                    <span className="badge badge-primary">NZ</span>
                                                    New Zealand
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/nz.svg" alt="New Zealand Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Nicaragua" data-continent="North America">
                                                <div className="mb-2" title="Nicaragua">
                                                    <span className="badge badge-primary">NI</span>
                                                    Nicaragua
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ni.svg" alt="Nicaragua Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Niger" data-continent="Africa">
                                                <div className="mb-2" title="Niger">
                                                    <span className="badge badge-primary">NE</span>
                                                    Niger
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ne.svg" alt="Niger Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Nigeria" data-continent="Africa">
                                                <div className="mb-2" title="Nigeria">
                                                    <span className="badge badge-primary">NG</span>
                                                    Nigeria
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ng.svg" alt="Nigeria Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Niue" data-continent="Oceania">
                                                <div className="mb-2" title="Niue">
                                                    <span className="badge badge-primary">NU</span>
                                                    Niue
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/nu.svg" alt="Niue Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Norfolk Island" data-continent="Oceania">
                                                <div className="mb-2" title="Norfolk Island">
                                                    <span className="badge badge-primary">NF</span>
                                                    Norfolk Island
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/nf.svg" alt="Norfolk Island Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="North Korea" data-continent="Asia">
                                                <div className="mb-2" title="North Korea">
                                                    <span className="badge badge-primary">KP</span>
                                                    North Korea
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/kp.svg" alt="North Korea Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Northern Mariana Islands" data-continent="Oceania">
                                                <div className="mb-2" title="Northern Mariana Islands">
                                                    <span className="badge badge-primary">MP</span>
                                                    Northern Mariana Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mp.svg" alt="Northern Mariana Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Norway" data-continent="Europe">
                                                <div className="mb-2" title="Norway">
                                                    <span className="badge badge-primary">NO</span>
                                                    Norway
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/no.svg" alt="Norway Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Oman" data-continent="Asia">
                                                <div className="mb-2" title="Oman">
                                                    <span className="badge badge-primary">OM</span>
                                                    Oman
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/om.svg" alt="Oman Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Pakistan" data-continent="Asia">
                                                <div className="mb-2" title="Pakistan">
                                                    <span className="badge badge-primary">PK</span>
                                                    Pakistan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pk.svg" alt="Pakistan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Palau" data-continent="Oceania">
                                                <div className="mb-2" title="Palau">
                                                    <span className="badge badge-primary">PW</span>
                                                    Palau
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pw.svg" alt="Palau Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Panama" data-continent="North America">
                                                <div className="mb-2" title="Panama">
                                                    <span className="badge badge-primary">PA</span>
                                                    Panama
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pa.svg" alt="Panama Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Papua New Guinea" data-continent="Oceania">
                                                <div className="mb-2" title="Papua New Guinea">
                                                    <span className="badge badge-primary">PG</span>
                                                    Papua New Guinea
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pg.svg" alt="Papua New Guinea Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Paraguay" data-continent="South America">
                                                <div className="mb-2" title="Paraguay">
                                                    <span className="badge badge-primary">PY</span>
                                                    Paraguay
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/py.svg" alt="Paraguay Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Peru" data-continent="South America">
                                                <div className="mb-2" title="Peru">
                                                    <span className="badge badge-primary">PE</span>
                                                    Peru
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pe.svg" alt="Peru Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Philippines" data-continent="Asia">
                                                <div className="mb-2" title="Philippines">
                                                    <span className="badge badge-primary">PH</span>
                                                    Philippines
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ph.svg" alt="Philippines Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Pitcairn" data-continent="Oceania">
                                                <div className="mb-2" title="Pitcairn">
                                                    <span className="badge badge-primary">PN</span>
                                                    Pitcairn
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pn.svg" alt="Pitcairn Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Poland" data-continent="Europe">
                                                <div className="mb-2" title="Poland">
                                                    <span className="badge badge-primary">PL</span>
                                                    Poland
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pl.svg" alt="Poland Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Portugal" data-continent="Europe">
                                                <div className="mb-2" title="Portugal">
                                                    <span className="badge badge-primary">PT</span>
                                                    Portugal
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pt.svg" alt="Portugal Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Puerto Rico" data-continent="North America">
                                                <div className="mb-2" title="Puerto Rico">
                                                    <span className="badge badge-primary">PR</span>
                                                    Puerto Rico
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pr.svg" alt="Puerto Rico Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Qatar" data-continent="Asia">
                                                <div className="mb-2" title="Qatar">
                                                    <span className="badge badge-primary">QA</span>
                                                    Qatar
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/qa.svg" alt="Qatar Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Republic of the Congo" data-continent="Africa">
                                                <div className="mb-2" title="Republic of the Congo">
                                                    <span className="badge badge-primary">CG</span>
                                                    Republic of the Congo
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/cg.svg" alt="Republic of the Congo Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Romania" data-continent="Europe">
                                                <div className="mb-2" title="Romania">
                                                    <span className="badge badge-primary">RO</span>
                                                    Romania
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ro.svg" alt="Romania Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Russia" data-continent="Europe">
                                                <div className="mb-2" title="Russia">
                                                    <span className="badge badge-primary">RU</span>
                                                    Russia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ru.svg" alt="Russia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Rwanda" data-continent="Africa">
                                                <div className="mb-2" title="Rwanda">
                                                    <span className="badge badge-primary">RW</span>
                                                    Rwanda
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/rw.svg" alt="Rwanda Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Réunion" data-continent="Africa">
                                                <div className="mb-2" title="Réunion">
                                                    <span className="badge badge-primary">RE</span>
                                                    Réunion
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/re.svg" alt="Réunion Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saint Barthélemy" data-continent="North America">
                                                <div className="mb-2" title="Saint Barthélemy">
                                                    <span className="badge badge-primary">BL</span>
                                                    Saint Barthélemy
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/bl.svg" alt="Saint Barthélemy Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saint Helena, Ascension and Tristan da Cunha" data-continent="Africa">
                                                <div className="mb-2" title="Saint Helena, Ascension and Tristan da Cunha">
                                                    <span className="badge badge-primary">SH</span>
                                                    Saint Helena, Ascension and Tristan da Cunha
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sh.svg" alt="Saint Helena, Ascension and Tristan da Cunha Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saint Kitts and Nevis" data-continent="North America">
                                                <div className="mb-2" title="Saint Kitts and Nevis">
                                                    <span className="badge badge-primary">KN</span>
                                                    Saint Kitts and Nevis
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/kn.svg" alt="Saint Kitts and Nevis Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saint Lucia" data-continent="North America">
                                                <div className="mb-2" title="Saint Lucia">
                                                    <span className="badge badge-primary">LC</span>
                                                    Saint Lucia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/lc.svg" alt="Saint Lucia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saint Martin" data-continent="North America">
                                                <div className="mb-2" title="Saint Martin">
                                                    <span className="badge badge-primary">MF</span>
                                                    Saint Martin
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/mf.svg" alt="Saint Martin Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saint Pierre and Miquelon" data-continent="North America">
                                                <div className="mb-2" title="Saint Pierre and Miquelon">
                                                    <span className="badge badge-primary">PM</span>
                                                    Saint Pierre and Miquelon
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/pm.svg" alt="Saint Pierre and Miquelon Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saint Vincent and the Grenadines" data-continent="North America">
                                                <div className="mb-2" title="Saint Vincent and the Grenadines">
                                                    <span className="badge badge-primary">VC</span>
                                                    Saint Vincent and the Grenadines
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/vc.svg" alt="Saint Vincent and the Grenadines Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Samoa" data-continent="Oceania">
                                                <div className="mb-2" title="Samoa">
                                                    <span className="badge badge-primary">WS</span>
                                                    Samoa
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ws.svg" alt="Samoa Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="San Marino" data-continent="Europe">
                                                <div className="mb-2" title="San Marino">
                                                    <span className="badge badge-primary">SM</span>
                                                    San Marino
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sm.svg" alt="San Marino Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Sao Tome and Principe" data-continent="Africa">
                                                <div className="mb-2" title="Sao Tome and Principe">
                                                    <span className="badge badge-primary">ST</span>
                                                    Sao Tome and Principe
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/st.svg" alt="Sao Tome and Principe Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Saudi Arabia" data-continent="Asia">
                                                <div className="mb-2" title="Saudi Arabia">
                                                    <span className="badge badge-primary">SA</span>
                                                    Saudi Arabia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sa.svg" alt="Saudi Arabia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Senegal" data-continent="Africa">
                                                <div className="mb-2" title="Senegal">
                                                    <span className="badge badge-primary">SN</span>
                                                    Senegal
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sn.svg" alt="Senegal Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Serbia" data-continent="Europe">
                                                <div className="mb-2" title="Serbia">
                                                    <span className="badge badge-primary">RS</span>
                                                    Serbia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/rs.svg" alt="Serbia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Seychelles" data-continent="Africa">
                                                <div className="mb-2" title="Seychelles">
                                                    <span className="badge badge-primary">SC</span>
                                                    Seychelles
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sc.svg" alt="Seychelles Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Sierra Leone" data-continent="Africa">
                                                <div className="mb-2" title="Sierra Leone">
                                                    <span className="badge badge-primary">SL</span>
                                                    Sierra Leone
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sl.svg" alt="Sierra Leone Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Singapore" data-continent="Asia">
                                                <div className="mb-2" title="Singapore">
                                                    <span className="badge badge-primary">SG</span>
                                                    Singapore
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sg.svg" alt="Singapore Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Sint Maarten" data-continent="North America">
                                                <div className="mb-2" title="Sint Maarten">
                                                    <span className="badge badge-primary">SX</span>
                                                    Sint Maarten
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sx.svg" alt="Sint Maarten Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Slovakia" data-continent="Europe">
                                                <div className="mb-2" title="Slovakia">
                                                    <span className="badge badge-primary">SK</span>
                                                    Slovakia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sk.svg" alt="Slovakia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Slovenia" data-continent="Europe">
                                                <div className="mb-2" title="Slovenia">
                                                    <span className="badge badge-primary">SI</span>
                                                    Slovenia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/si.svg" alt="Slovenia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Solomon Islands" data-continent="Oceania">
                                                <div className="mb-2" title="Solomon Islands">
                                                    <span className="badge badge-primary">SB</span>
                                                    Solomon Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sb.svg" alt="Solomon Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Somalia" data-continent="Africa">
                                                <div className="mb-2" title="Somalia">
                                                    <span className="badge badge-primary">SO</span>
                                                    Somalia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/so.svg" alt="Somalia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="South Africa" data-continent="Africa">
                                                <div className="mb-2" title="South Africa">
                                                    <span className="badge badge-primary">ZA</span>
                                                    South Africa
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/za.svg" alt="South Africa Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="South Georgia and the South Sandwich Islands" data-continent="Antarctica">
                                                <div className="mb-2" title="South Georgia and the South Sandwich Islands">
                                                    <span className="badge badge-primary">GS</span>
                                                    South Georgia and the South Sandwich Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gs.svg" alt="South Georgia and the South Sandwich Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="South Korea" data-continent="Asia">
                                                <div className="mb-2" title="South Korea">
                                                    <span className="badge badge-primary">KR</span>
                                                    South Korea
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/kr.svg" alt="South Korea Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="South Sudan" data-continent="Africa">
                                                <div className="mb-2" title="South Sudan">
                                                    <span className="badge badge-primary">SS</span>
                                                    South Sudan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ss.svg" alt="South Sudan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Spain" data-continent="Europe">
                                                <div className="mb-2" title="Spain">
                                                    <span className="badge badge-primary">ES</span>
                                                    Spain
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/es.svg" alt="Spain Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Sri Lanka" data-continent="Asia">
                                                <div className="mb-2" title="Sri Lanka">
                                                    <span className="badge badge-primary">LK</span>
                                                    Sri Lanka
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/lk.svg" alt="Sri Lanka Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="State of Palestine" data-continent="Asia">
                                                <div className="mb-2" title="State of Palestine">
                                                    <span className="badge badge-primary">PS</span>
                                                    State of Palestine
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ps.svg" alt="State of Palestine Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Sudan" data-continent="Africa">
                                                <div className="mb-2" title="Sudan">
                                                    <span className="badge badge-primary">SD</span>
                                                    Sudan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sd.svg" alt="Sudan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Suriname" data-continent="South America">
                                                <div className="mb-2" title="Suriname">
                                                    <span className="badge badge-primary">SR</span>
                                                    Suriname
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sr.svg" alt="Suriname Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Svalbard and Jan Mayen" data-continent="Europe">
                                                <div className="mb-2" title="Svalbard and Jan Mayen">
                                                    <span className="badge badge-primary">SJ</span>
                                                    Svalbard and Jan Mayen
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sj.svg" alt="Svalbard and Jan Mayen Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Swaziland" data-continent="Africa">
                                                <div className="mb-2" title="Swaziland">
                                                    <span className="badge badge-primary">SZ</span>
                                                    Swaziland
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sz.svg" alt="Swaziland Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Sweden" data-continent="Europe">
                                                <div className="mb-2" title="Sweden">
                                                    <span className="badge badge-primary">SE</span>
                                                    Sweden
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/se.svg" alt="Sweden Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Switzerland" data-continent="Europe">
                                                <div className="mb-2" title="Switzerland">
                                                    <span className="badge badge-primary">CH</span>
                                                    Switzerland
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ch.svg" alt="Switzerland Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Syrian Arab Republic" data-continent="Asia">
                                                <div className="mb-2" title="Syrian Arab Republic">
                                                    <span className="badge badge-primary">SY</span>
                                                    Syrian Arab Republic
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/sy.svg" alt="Syrian Arab Republic Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Taiwan" data-continent="Asia">
                                                <div className="mb-2" title="Taiwan">
                                                    <span className="badge badge-primary">TW</span>
                                                    Taiwan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tw.svg" alt="Taiwan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Tajikistan" data-continent="Asia">
                                                <div className="mb-2" title="Tajikistan">
                                                    <span className="badge badge-primary">TJ</span>
                                                    Tajikistan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tj.svg" alt="Tajikistan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Tanzania" data-continent="Africa">
                                                <div className="mb-2" title="Tanzania">
                                                    <span className="badge badge-primary">TZ</span>
                                                    Tanzania
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tz.svg" alt="Tanzania Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Thailand" data-continent="Asia">
                                                <div className="mb-2" title="Thailand">
                                                    <span className="badge badge-primary">TH</span>
                                                    Thailand
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/th.svg" alt="Thailand Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Timor-Leste" data-continent="Asia">
                                                <div className="mb-2" title="Timor-Leste">
                                                    <span className="badge badge-primary">TL</span>
                                                    Timor-Leste
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tl.svg" alt="Timor-Leste Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Togo" data-continent="Africa">
                                                <div className="mb-2" title="Togo">
                                                    <span className="badge badge-primary">TG</span>
                                                    Togo
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tg.svg" alt="Togo Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Tokelau" data-continent="Oceania">
                                                <div className="mb-2" title="Tokelau">
                                                    <span className="badge badge-primary">TK</span>
                                                    Tokelau
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tk.svg" alt="Tokelau Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Tonga" data-continent="Oceania">
                                                <div className="mb-2" title="Tonga">
                                                    <span className="badge badge-primary">TO</span>
                                                    Tonga
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/to.svg" alt="Tonga Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Trinidad and Tobago" data-continent="South America">
                                                <div className="mb-2" title="Trinidad and Tobago">
                                                    <span className="badge badge-primary">TT</span>
                                                    Trinidad and Tobago
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tt.svg" alt="Trinidad and Tobago Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Tunisia" data-continent="Africa">
                                                <div className="mb-2" title="Tunisia">
                                                    <span className="badge badge-primary">TN</span>
                                                    Tunisia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tn.svg" alt="Tunisia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Turkey" data-continent="Asia">
                                                <div className="mb-2" title="Turkey">
                                                    <span className="badge badge-primary">TR</span>
                                                    Turkey
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tr.svg" alt="Turkey Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Turkmenistan" data-continent="Asia">
                                                <div className="mb-2" title="Turkmenistan">
                                                    <span className="badge badge-primary">TM</span>
                                                    Turkmenistan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tm.svg" alt="Turkmenistan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Turks and Caicos Islands" data-continent="North America">
                                                <div className="mb-2" title="Turks and Caicos Islands">
                                                    <span className="badge badge-primary">TC</span>
                                                    Turks and Caicos Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tc.svg" alt="Turks and Caicos Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Tuvalu" data-continent="Oceania">
                                                <div className="mb-2" title="Tuvalu">
                                                    <span className="badge badge-primary">TV</span>
                                                    Tuvalu
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/tv.svg" alt="Tuvalu Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Uganda" data-continent="Africa">
                                                <div className="mb-2" title="Uganda">
                                                    <span className="badge badge-primary">UG</span>
                                                    Uganda
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ug.svg" alt="Uganda Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Ukraine" data-continent="Europe">
                                                <div className="mb-2" title="Ukraine">
                                                    <span className="badge badge-primary">UA</span>
                                                    Ukraine
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ua.svg" alt="Ukraine Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="United Arab Emirates" data-continent="Asia">
                                                <div className="mb-2" title="United Arab Emirates">
                                                    <span className="badge badge-primary">AE</span>
                                                    United Arab Emirates
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ae.svg" alt="United Arab Emirates Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="United Kingdom" data-continent="Europe">
                                                <div className="mb-2" title="United Kingdom">
                                                    <span className="badge badge-primary">GB</span>
                                                    United Kingdom
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/gb.svg" alt="United Kingdom Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="United States Minor Outlying Islands" data-continent="North America">
                                                <div className="mb-2" title="United States Minor Outlying Islands">
                                                    <span className="badge badge-primary">UM</span>
                                                    United States Minor Outlying Islands
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/um.svg" alt="United States Minor Outlying Islands Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="United States of America" data-continent="North America">
                                                <div className="mb-2" title="United States of America">
                                                    <span className="badge badge-primary">US</span>
                                                    United States of America
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/us.svg" alt="United States of America Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Uruguay" data-continent="South America">
                                                <div className="mb-2" title="Uruguay">
                                                    <span className="badge badge-primary">UY</span>
                                                    Uruguay
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/uy.svg" alt="Uruguay Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Uzbekistan" data-continent="Asia">
                                                <div className="mb-2" title="Uzbekistan">
                                                    <span className="badge badge-primary">UZ</span>
                                                    Uzbekistan
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/uz.svg" alt="Uzbekistan Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Vanuatu" data-continent="Oceania">
                                                <div className="mb-2" title="Vanuatu">
                                                    <span className="badge badge-primary">VU</span>
                                                    Vanuatu
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/vu.svg" alt="Vanuatu Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Venezuela (Bolivarian Republic of)" data-continent="South America">
                                                <div className="mb-2" title="Venezuela (Bolivarian Republic of)">
                                                    <span className="badge badge-primary">VE</span>
                                                    Venezuela (Bolivarian Republic of)
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ve.svg" alt="Venezuela (Bolivarian Republic of) Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Vietnam" data-continent="Asia">
                                                <div className="mb-2" title="Vietnam">
                                                    <span className="badge badge-primary">VN</span>
                                                    Vietnam
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/vn.svg" alt="Vietnam Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Virgin Islands (British)" data-continent="North America">
                                                <div className="mb-2" title="Virgin Islands (British)">
                                                    <span className="badge badge-primary">VG</span>
                                                    Virgin Islands (British)
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/vg.svg" alt="Virgin Islands (British) Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Virgin Islands (U.S.)" data-continent="North America">
                                                <div className="mb-2" title="Virgin Islands (U.S.)">
                                                    <span className="badge badge-primary">VI</span>
                                                    Virgin Islands (U.S.)
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/vi.svg" alt="Virgin Islands (U.S.) Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Wallis and Futuna" data-continent="Oceania">
                                                <div className="mb-2" title="Wallis and Futuna">
                                                    <span className="badge badge-primary">WF</span>
                                                    Wallis and Futuna
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/wf.svg" alt="Wallis and Futuna Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Western Sahara" data-continent="Africa">
                                                <div className="mb-2" title="Western Sahara">
                                                    <span className="badge badge-primary">EH</span>
                                                    Western Sahara
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/eh.svg" alt="Western Sahara Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Yemen" data-continent="Asia">
                                                <div className="mb-2" title="Yemen">
                                                    <span className="badge badge-primary">YE</span>
                                                    Yemen
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/ye.svg" alt="Yemen Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Zambia" data-continent="Africa">
                                                <div className="mb-2" title="Zambia">
                                                    <span className="badge badge-primary">ZM</span>
                                                    Zambia
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/zm.svg" alt="Zambia Flag" />
                                            </div>
                                        </div>
                                        <div className="col-6 col-md-3 col-lg-2 mb-5">
                                            <div className="country" data-name="Zimbabwe" data-continent="Africa">
                                                <div className="mb-2" title="Zimbabwe">
                                                    <span className="badge badge-primary">ZW</span>
                                                    Zimbabwe
                                                </div>
                                                <img className="img-fluid" src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.2.1/flags/4x3/zw.svg" alt="Zimbabwe Flag" />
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
