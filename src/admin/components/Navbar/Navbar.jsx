import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AdminSidebarContext } from "../../../context/adminSidebarContext";
import { User, LogOut, Menu, Bell, AlertCircle } from "lucide-react";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const { toggle } = useContext(AdminSidebarContext);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin/login";
    };

    return (
        <>
            <header className="admin-header">
                <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <img src={process.env.PUBLIC_URL + "/logo.png"} alt="Logo" style={{ height: '35px', width: 'auto', objectFit: 'contain' }} />
                        </div>
                        <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>Doctor Admin</span>
                    </Link>
                    <button className="mobile-toggle-btn" onClick={toggle}>
                        <Menu size={24} color="var(--text-muted)" />
                    </button>
                </div>

                <div className="header-right">
                    <button className="header-icon-btn">
                        <Bell size={20} color="var(--text-muted)" />
                    </button>

                    <div className="admin-profile">
                        <div className="admin-avatar">
                            <User size={20} color="#FFFFFF" />
                        </div>
                        <div className="admin-info">
                            <span className="admin-name">Administrator</span>
                        </div>
                        <button className="logout-btn" onClick={() => setIsLogoutModalOpen(true)} title="Logout">
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </header>

            {isLogoutModalOpen && (
                <div className="admin-modal-overlay" style={{ zIndex: 1000, position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="fade-in admin-modal-content" style={{ background: '#fff', maxWidth: '350px', textAlign: 'center', padding: '30px 20px', borderRadius: '15px' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '50%', background: '#FEE2E2', color: 'var(--accent-danger)', marginBottom: '15px' }}>
                            <AlertCircle size={32} />
                        </div>
                        <h3 style={{ marginTop: 0, marginBottom: '10px', fontSize: '20px', color: 'var(--text-main)' }}>Confirm Logout</h3>
                        <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '25px', lineHeight: '1.5' }}>Are you sure you want to log out of the admin panel?</p>
                        
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <button onClick={() => setIsLogoutModalOpen(false)} style={{ flex: 1, padding: '12px', background: '#F1F5F9', color: 'var(--text-main)', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}>Cancel</button>
                            <button onClick={handleLogout} style={{ flex: 1, padding: '12px', background: 'var(--accent-danger)', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}>Logout</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Navbar;
