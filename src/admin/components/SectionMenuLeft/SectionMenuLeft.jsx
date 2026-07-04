import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { AdminSidebarContext } from "../../../context/adminSidebarContext";
import { useContext } from "react";
import logo from "../../../logo.png";
import {
    LayoutDashboard,
    Users,
    Calendar,
    Grid,
    Star,
    Sidebar,
    UserPlus
} from "lucide-react";

function SectionMenuLeft() {
    const { toggle, isSidebar } = useContext(AdminSidebarContext);
    const sidebarRef = useRef(null);
    const location = useLocation();

    // side bar close on outside clicking
    const handleClickOutside = (event) => {
        if (
            sidebarRef.current &&
            !sidebarRef.current.contains(event.target) &&
            window.innerWidth <= 768
        ) {
            if (isSidebar) {
                toggle();
            }
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isSidebar]);

    const handleSidebarClose = () => {
        if (window.innerWidth <= 768) {
            toggle();
        }
    };

    const navItems = [
        { path: "/admin", name: "Dashboard", icon: <LayoutDashboard size={18} /> },
        { path: "/admin/doctors", name: "Doctors", icon: <UserPlus size={18} /> },
        { path: "/admin/patients", name: "Patients", icon: <Users size={18} /> },
        { path: "/admin/appointments", name: "Appointments", icon: <Calendar size={18} /> },
        { path: "/admin/categories", name: "Categories", icon: <Grid size={18} /> },
        { path: "/admin/reviews", name: "Reviews", icon: <Star size={18} /> }
    ];

    return (
        <div
            ref={sidebarRef}
            className="section-menu-left"
            style={{ left: isSidebar ? "0px" : "-100%" }}
        >
            <div
                className="box-logo"
                style={{ left: isSidebar ? "0px" : "-100%" }}
            >
                <Link to="/admin" id="site-logo-inner">
                    <img
                        className=""
                        id="logo_header"
                        alt="logo"
                        src={logo}
                        style={{ height: "40px" }}
                    />
                </Link>
                <div className="button-show-hide" onClick={toggle}>
                    <Sidebar size={16} />
                </div>
            </div>
            <div className="center">
                <div className="center-item">
                    <div className="center-heading">Main Menu</div>
                    <ul className="menu-list">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <li className="menu-item" key={item.path}>
                                    <Link
                                        to={item.path}
                                        className={`menu-item-button ${isActive ? "active" : ""}`}
                                        onClick={handleSidebarClose}
                                    >
                                        <div className="icon">{item.icon}</div>
                                        <div className="text">{item.name}</div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default SectionMenuLeft;
