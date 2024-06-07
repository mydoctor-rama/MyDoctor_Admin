import './App.css';
import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router-dom';

// Lazy loaded components for frontend
const Login = lazy(() => import('./frontend/pages/login/Login'));
const Signup = lazy(() => import('./frontend/pages/Signup/Signup'));
const Home = lazy(() => import('./frontend/pages/Home/Home'));
const FrontendNavbar = lazy(() => import('./frontend/components/Navbar/Navbar'));
const FrontendFooter = lazy(() => import('./frontend/components/Footer/Footer'));
const OtpVerification = lazy(() => import('./frontend/pages/Otp_verification/OtpVerification'));
const MyOrders = lazy(() => import('./frontend/pages/My_Orders/MyOrders'));
const Notification = lazy(() => import('./frontend/pages/Notification/Notification'));
const Profile = lazy(() => import('./frontend/pages/Profile/Profile'));
const CategoryWithImg = lazy(() => import('./frontend/sub_pages/Category_with_cover_img/CategoryWithImg'));
const CategoryWithIcon = lazy(() => import('./frontend/sub_pages/Category_with_icon/CategoryWithIcon'));
const StoreDetails = lazy(() => import('./frontend/sub_pages/Store_Details/StoreDetails'));
const StoreViews = lazy(() => import('./frontend/sub_pages/Store_views/StoreViews'));
const ProductServices = lazy(() => import('./frontend/sub_pages/Product_Services/ProductServices'));

// Lazy loaded components for admin
const AdminLogin = lazy(() => import('./admin/Pages/AdminLogin'));
const AdminHome = lazy(() => import('./admin/Pages/AdminHome/AdminHome'));
const AdminComponents = lazy(() => import('./admin/Pages/AdminComponents/AdminComponents'));
const AddProducts = lazy(() => import('./admin/Pages/AddProducts/AddProducts'));
const CategoryList = lazy(() => import('./admin/Pages/CategoryList/CategoryList'));
const NewCategory = lazy(() => import('./admin/Pages/NewCategory/NewCategory'));
const SubCategory = lazy(() => import('./admin/Pages/SubCategory/SubCategory'));
const SubCategoryList = lazy(() => import('./admin/Pages/SubCategorylist/SubCategoryList'));

function App() {
	let currentUser = localStorage.getItem('authToken')

	const ProtectedRouteFrontend = ({ children }) => {
		if (currentUser) {
			return children;
		}
		return <Navigate to="/login" />;
	};

	const LayoutFrontEnd = () => {
		return (
			<>
				<Suspense fallback={<div>Loading...</div>}>
					<FrontendNavbar />
					<Outlet />
					<FrontendFooter />
				</Suspense>
			</>
		);
	};

	const router = createBrowserRouter([
		{
			path: '/',
			element: (
				<ProtectedRouteFrontend>
					<LayoutFrontEnd />
				</ProtectedRouteFrontend>
			),
			children: [
				{
					path: '/',
					element: <Home />,
				},
			],
		},
		{
			path: '/login',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<Login />
				</Suspense>
			),
		},
		{
			path: '/signup',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<Signup />
				</Suspense>
			),
		},

		
		// admin section
		{
			path: '/admin/home',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<AdminHome />
				</Suspense>
			),
		},
		{
			path: '/admin/add/products',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<AddProducts />
				</Suspense>
			),
		},
		{
			path: '/admin/category/list',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<CategoryList />
				</Suspense>
			),
		},
		{
			path: '/admin/components',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<AdminComponents />
				</Suspense>
			),
		},
		{
			path: '/admin/new/category',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<NewCategory />
				</Suspense>
			),
		},
		{
			path: '/admin/sub/category',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<SubCategory />
				</Suspense>
			),
		},
		{
			path: '/admin/sub/category/list',
			element: (
				<Suspense fallback={<div>Loading...</div>}>
					<SubCategoryList />
				</Suspense>
			),
		},
	]);

	return <RouterProvider router={router} />;
}

export default App;
