import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AdminSidebarContext } from "../../../context/adminSidebarContext";
import { User, LogOut, Menu, Bell } from "lucide-react";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const { toggle } = useContext(AdminSidebarContext);

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin/login";
    };

    return (
        <header className="admin-header">
            <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <img src={process.env.PUBLIC_URL + "/doctorlogo.png"} alt="Logo" style={{ height: '35px', width: 'auto', objectFit: 'contain' }} />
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
                    <button className="logout-btn" onClick={handleLogout} title="Logout">
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
