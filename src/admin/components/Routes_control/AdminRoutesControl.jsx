import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';


function AdminRoutesControl() {

    const auth = localStorage.getItem("");
    return auth ? <Outlet/> : <Navigate to ="/signup"/>
}

export default AdminRoutesControl