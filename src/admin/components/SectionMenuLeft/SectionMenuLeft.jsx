import React, { useEffect, useRef, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AdminSidebarContext } from "../../../context/adminSidebarContext";
import {
    LayoutDashboard,
    Users,
    Calendar,
    Grid,
    Star,
    UserPlus,
    CreditCard
} from "lucide-react";
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Tooltip, useMediaQuery } from "@mui/material";

function SectionMenuLeft() {
    const { toggle, isSidebar } = useContext(AdminSidebarContext);
    const sidebarRef = useRef(null);
    const location = useLocation();
    
    const isMobile = useMediaQuery('(max-width:768px)');
    // isSidebar=true means collapsed on Desktop, but expanded on Mobile
    const isCollapsed = isSidebar && !isMobile; 

    // side bar close on outside clicking (only relevant on mobile when sidebar is open)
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
    }, [isSidebar, toggle]);

    const handleSidebarClose = () => {
        if (window.innerWidth <= 768) {
            toggle();
        }
    };

    const navItems = [
        { path: "/admin", name: "Dashboard", icon: <LayoutDashboard size={22} /> },
        { path: "/admin/doctors", name: "Doctors", icon: <UserPlus size={22} /> },
        { path: "/admin/patients", name: "Patients", icon: <Users size={22} /> },
        { path: "/admin/appointments", name: "Appointments", icon: <Calendar size={22} /> },
        { path: "/admin/payments", name: "Payments", icon: <CreditCard size={22} /> },
        { path: "/admin/categories", name: "Categories", icon: <Grid size={22} /> },
        { path: "/admin/reviews", name: "Reviews", icon: <Star size={22} /> }
    ];

    return (
        <Box
            ref={sidebarRef}
            className="section-menu-left"
            sx={{ 
                height: '100%',
                width: '100%',
                backgroundColor: '#ffffff',
                borderRight: '1px solid #e0e0e0',
                overflowX: 'hidden'
            }}
        >
            <Box className="center" sx={{ p: isCollapsed ? 1 : 2, pt: 3, transition: 'padding 0.3s' }}>
                <Typography 
                    variant="overline" 
                    color="text.secondary" 
                    sx={{ 
                        fontWeight: 700, 
                        ml: 2, 
                        letterSpacing: 1, 
                        display: isCollapsed ? 'none' : 'block', 
                        mb: 1,
                        fontSize: '0.75rem',
                        transition: 'opacity 0.3s'
                    }}
                >
                    MAIN MENU
                </Typography>
                <List sx={{ pt: isCollapsed ? 2 : 0 }}>
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        
                        const listItemContent = (
                            <ListItemButton
                                component={Link}
                                to={item.path}
                                onClick={handleSidebarClose}
                                selected={isActive}
                                sx={{
                                    minHeight: 48,
                                    justifyContent: isCollapsed ? 'center' : 'initial',
                                    px: isCollapsed ? 0 : 2.5,
                                    borderRadius: '8px',
                                    mb: 1,
                                    '&.Mui-selected': {
                                        backgroundColor: 'var(--primary)',
                                        color: '#ffffff',
                                        '& .MuiListItemIcon-root': {
                                            color: '#ffffff',
                                        },
                                        '&:hover': {
                                            backgroundColor: 'var(--primary)',
                                            filter: 'brightness(0.9)',
                                        }
                                    },
                                    '&:hover': {
                                        backgroundColor: isActive ? 'var(--primary)' : 'rgba(0, 0, 0, 0.04)',
                                    }
                                }}
                            >
                                <ListItemIcon 
                                    sx={{ 
                                        minWidth: 0, 
                                        mr: isCollapsed ? 0 : 2, 
                                        justifyContent: 'center',
                                        color: isActive ? 'inherit' : 'var(--text-muted)',
                                        display: 'flex'
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText 
                                    primary={item.name} 
                                    sx={{ opacity: isCollapsed ? 0 : 1, display: isCollapsed ? 'none' : 'block' }}
                                    primaryTypographyProps={{ 
                                        fontWeight: isActive ? 600 : 500,
                                        fontSize: '0.95rem',
                                        color: isActive ? 'inherit' : 'var(--text-muted)'
                                    }} 
                                />
                            </ListItemButton>
                        );

                        return (
                            <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>
                                {isCollapsed ? (
                                    <Tooltip title={item.name} placement="right" arrow>
                                        {listItemContent}
                                    </Tooltip>
                                ) : (
                                    listItemContent
                                )}
                            </ListItem>
                        );
                    })}
                </List>
            </Box>
        </Box>
    );
}

export default SectionMenuLeft;
