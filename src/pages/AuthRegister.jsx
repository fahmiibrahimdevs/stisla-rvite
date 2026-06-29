import React, { useEffect, useState } from "react";

export default function AuthRegister() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        // Force background color to match the image
        document.body.style.backgroundColor = "#fafafa";
        return () => {
            document.body.style.backgroundColor = "";
        };
    }, []);

    const navyBlue = "#203a7a";

    return (
        <div className="custom-login-container" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fafafa", padding: "40px 24px" }}>
            <style>
                {`
                .custom-login-card {
                    background: #ffffff;
                    border-radius: 16px;
                    box-shadow: 0 8px 30px rgba(0,0,0,0.08);
                    width: 100%;
                    max-width: 540px;
                    padding: 48px;
                    box-sizing: border-box;
                }
                .custom-input {
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    padding: 12px 16px;
                    font-size: 15px;
                    width: 100%;
                    color: #333;
                    outline: none;
                    transition: all 0.2s;
                    box-sizing: border-box;
                }
                .custom-input::placeholder {
                    color: #94a3b8;
                }
                .custom-input:focus {
                    border-color: ${navyBlue};
                    box-shadow: 0 0 0 3px rgba(32, 58, 122, 0.1);
                }
                .custom-label {
                    font-size: 14px;
                    font-weight: 500;
                    color: #475569;
                    margin-bottom: 8px;
                    display: block;
                }
                .custom-btn {
                    background-color: ${navyBlue};
                    color: white;
                    border: none;
                    border-radius: 8px;
                    padding: 14px;
                    font-size: 16px;
                    font-weight: 500;
                    width: 100%;
                    cursor: pointer;
                    transition: background-color 0.2s;
                    margin-top: 12px;
                }
                .custom-btn:hover {
                    background-color: #172a5a;
                }
                .password-wrapper {
                    position: relative;
                }
                .password-toggle {
                    position: absolute;
                    right: 14px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #94a3b8;
                    cursor: pointer;
                    background: none;
                    border: none;
                    padding: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    outline: none;
                    font-size: 16px;
                }
                .password-toggle:hover {
                    color: #475569;
                }
                .custom-checkbox-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 28px;
                    margin-top: 20px;
                }
                .custom-checkbox-wrapper input[type="checkbox"] {
                    width: 16px;
                    height: 16px;
                    border: 1px solid #e2e8f0;
                    border-radius: 4px;
                    accent-color: ${navyBlue};
                    cursor: pointer;
                    margin: 0;
                }
                .custom-checkbox-wrapper label {
                    font-size: 14px;
                    color: #64748b;
                    margin: 0;
                    cursor: pointer;
                }
                .input-row {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 20px;
                }
                .input-col {
                    flex: 1;
                }
                @media (max-width: 540px) {
                    .input-row {
                        flex-direction: column;
                        gap: 20px;
                    }
                }
                `}
            </style>
            
            <div className="custom-login-card">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "36px" }}>
                    <div style={{
                        backgroundColor: navyBlue,
                        width: "64px",
                        height: "64px",
                        borderRadius: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "16px"
                    }}>
                        <i className="fas fa-book" style={{ color: "white", fontSize: "28px" }}></i>
                    </div>
                    <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#1e293b", margin: "0 0 6px 0", fontFamily: "inherit" }}>Psychorobotic</h1>
                    <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>Sistem Manajemen Organisasi</p>
                </div>

                <div style={{ textAlign: "center", marginBottom: "32px" }}>
                    <h2 style={{ fontSize: "26px", fontWeight: "700", color: "#1e293b", margin: "0 0 8px 0", fontFamily: "inherit" }}>Daftar Akun</h2>
                    <p style={{ fontSize: "15px", color: "#64748b", margin: 0 }}>Lengkapi data Anda untuk mendaftar</p>
                </div>

                <form method="POST" onSubmit={(e) => e.preventDefault()}>
                    <div className="input-row">
                        <div className="input-col">
                            <label className="custom-label" htmlFor="first_name">Nama Depan</label>
                            <input type="text" id="first_name" className="custom-input" required />
                        </div>
                        <div className="input-col">
                            <label className="custom-label" htmlFor="last_name">Nama Belakang</label>
                            <input type="text" id="last_name" className="custom-input" required />
                        </div>
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <label className="custom-label" htmlFor="email">Email</label>
                        <input type="email" id="email" className="custom-input" placeholder="emailanda@stu.pnj.ac.id" required />
                    </div>

                    <div className="input-row">
                        <div className="input-col">
                            <label className="custom-label" htmlFor="password">Password</label>
                            <div className="password-wrapper">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    id="password" 
                                    className="custom-input" 
                                    style={{ paddingRight: "44px" }} 
                                    required 
                                />
                                <button 
                                    type="button" 
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    tabIndex="-1"
                                >
                                    <i className={`far ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                </button>
                            </div>
                        </div>
                        <div className="input-col">
                            <label className="custom-label" htmlFor="password_confirm">Konfirmasi Password</label>
                            <div className="password-wrapper">
                                <input 
                                    type={showConfirmPassword ? "text" : "password"} 
                                    id="password_confirm" 
                                    className="custom-input" 
                                    style={{ paddingRight: "44px" }} 
                                    required 
                                />
                                <button 
                                    type="button" 
                                    className="password-toggle"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    tabIndex="-1"
                                >
                                    <i className={`far ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="custom-checkbox-wrapper">
                        <input type="checkbox" id="agree" required />
                        <label htmlFor="agree">Saya setuju dengan syarat dan ketentuan</label>
                    </div>

                    <button type="submit" className="custom-btn">Daftar</button>
                </form>

                <div style={{ marginTop: "28px", textAlign: "center", fontSize: "14px", color: "#64748b" }}>
                    Sudah punya akun? <a href="/auth-login" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: "500" }}>Masuk di sini</a>
                </div>
            </div>
        </div>
    );
}
