import "./App.css";
import React, { Suspense, lazy, useContext } from "react";
import {
    createBrowserRouter,
    Navigate,
    Outlet,
    RouterProvider,
} from "react-router-dom";
import { AdminSidebarContextProvider, AdminSidebarContext } from "./context/adminSidebarContext";
import Loading from "./Loading/Loading";

// Lazy loaded components for admin
const AdminLogin = lazy(() => import("./admin/Pages/AdminLogin/AdminLogin"));
const AdminNavbar = lazy(() => import("./admin/components/Navbar/Navbar"));
const AdminFooter = lazy(() => import("./admin/components/Footer/Footer"));
const Dashboard = lazy(() => import("./admin/Pages/Dashboard/Dashboard"));
const DoctorsList = lazy(() => import("./admin/Pages/Doctors/DoctorsList"));
const PatientsList = lazy(() => import("./admin/Pages/Patients/PatientsList"));
const AppointmentsList = lazy(() => import("./admin/Pages/Appointments/AppointmentsList"));
const CategoriesList = lazy(() => import("./admin/Pages/Categories/CategoriesList"));
const ReviewsList = lazy(() => import("./admin/Pages/Reviews/ReviewsList"));
const PaymentsList = lazy(() => import("./admin/Pages/Payments/PaymentsList"));
const SectionMenuLeft = lazy(() => import("./admin/components/SectionMenuLeft/SectionMenuLeft"));

// Global fetch interceptor to handle 401 Unauthorized globally
const originalFetch = window.fetch;
window.fetch = async function () {
    const response = await originalFetch.apply(this, arguments);
    if (response.status === 401) {
        localStorage.removeItem('adminToken');
        if (window.location.pathname !== '/admin/login') {
            window.location.href = '/admin/login';
        }
    }
    return response;
};

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
        return <Navigate to="/admin/login" replace />;
    }
    return children;
};

const AppLayoutAdmin = () => {
    const { isSidebar } = useContext(AdminSidebarContext);
    return (
        <div className="wrapper">
            <Suspense fallback={<Loading />}>
                <AdminNavbar />
                <div className={`main-container ${isSidebar ? "active" : ""}`}>
                    <div className="sidebar-wrapper">
                        <SectionMenuLeft />
                    </div>
                    <div className="content-wrapper">
                        <Outlet />
                    </div>
                </div>
                <AdminFooter />
            </Suspense>
        </div>
    );
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/admin" replace />,
    },
    {
        path: "/admin/login",
        element: (
            <Suspense fallback={<Loading />}>
                <AdminLogin />
            </Suspense>
        ),
    },
    {
        path: "/admin",
        element: (
            <ProtectedRoute>
                <AdminSidebarContextProvider>
                    <AppLayoutAdmin />
                </AdminSidebarContextProvider>
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: "doctors",
                element: <DoctorsList />,
            },
            {
                path: "patients",
                element: <PatientsList />,
            },
            {
                path: "appointments",
                element: <AppointmentsList />,
            },
            {
                path: "payments",
                element: <PaymentsList />,
            },
            {
                path: "categories",
                element: <CategoriesList />,
            },
            {
                path: "reviews",
                element: <ReviewsList />,
            },
            {
                path: "*",
                element: <div>Page Not Found</div>,
            },
        ],
    },
    {
        path: "*",
        element: <Navigate to="/admin" replace />,
    }
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;
