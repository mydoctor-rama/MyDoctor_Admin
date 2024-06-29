import './App.css';
import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router-dom';
import { AdminSidebarContextProvider } from './context/adminSidebarContext'
import Preload from './admin/components/Preload/Preload'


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
const AdminLogin = lazy(() => import('./admin/Pages/AdminLogin/AdminLogin'));
const AdminNavbar = lazy(() => import('./admin/components/Navbar/Navbar'));
const AdminFooter = lazy(() => import('./admin/components/Footer/Footer'));
const AdminHome = lazy(() => import('./admin/Pages/AdminHome/AdminHome'));
const AdminComponents = lazy(() => import('./admin/Pages/AdminComponents/AdminComponents'));
const AddStore = lazy(() => import('./admin/Pages/AddStore/AddStore'));
const StoreList = lazy(() => import('./admin/Pages/StoreList/StoreList'));
const CategoryList = lazy(() => import('./admin/Pages/CategoryList/CategoryList'));
const NewCategory = lazy(() => import('./admin/Pages/NewCategory/NewCategory'));
const SubCategory = lazy(() => import('./admin/Pages/SubCategory/SubCategory'));
const SubCategoryList = lazy(() => import('./admin/Pages/SubCategorylist/SubCategoryList'));
const AddBanners = lazy(() => import('./admin/Pages/AddBanners/AddBanners'));
const AllBanners = lazy(() => import('./admin/Pages/AllBanners/AllBanners'));
const CategoryUpdate = lazy(() => import('./admin/Pages/CategoryUpdate/CategoryUpdate'));
const SubCategoryUpdateForm = lazy(() => import('./admin/Pages/SubCategoryUpdate/SubCategoryUpdate'))
const Notifications = lazy(() => import('./admin/Pages/Notifications/Notifications'))
const BannersImages = lazy(()=> import('./admin/Pages/BannersImages/BannersImages'))
const AdminAccount = lazy(()=> import('./admin/Pages/AdminAccount/AdminAccount'))

function App() {
	let currentUser = localStorage.getItem('userAuthToken')
	let currentAdmin = localStorage.getItem('adminAuthToken')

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


	const ProtectedRouteAdmin = ({ children }) => {
		if (currentAdmin) {
			return children;
		}
		return <Navigate to="/admin/login" />;
	};

	const LayoutAdmin = () => {
		return (
			<>
				<Suspense fallback={<Preload/>}>
					<AdminNavbar />
					<Outlet />
					<AdminFooter />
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

		//admin routes
		{
			path: '/admin',
			element: (
				<ProtectedRouteAdmin>
					<LayoutAdmin />
				</ProtectedRouteAdmin>
			),
			children: [
				{
					path: '/admin',
					element: <AdminHome />,
				},
				{
					path: '/admin/store/add',
					element: <AddStore />,
				},
				{
					path: '/admin/store/list',
					element: <StoreList />,
				},
				{
					path: '/admin/banner/add',
					element: <AddBanners />,
				},
				{
					path: '/admin/banner/list',
					element: <AllBanners />,
				},
				{
					path: '/admin/banner/images/:uid',
					element: <BannersImages />,
				},
				{
					path: '/admin/category/list',
					element: <CategoryList />,
				},
				{
					path: '/admin/components',
					element: <AdminComponents />,
				},
				{
					path: '/admin/category/add',
					element: <NewCategory />,
				},
				{
					path: '/admin/category/update/:uid',
					element: <CategoryUpdate />,
				},
				{
					path: '/admin/sub-category/update/:uid',
					element: <SubCategoryUpdateForm />,
				},
				{
					path: '/admin/sub-category/add',
					element: <SubCategory />,
				},
				{
					path: '/admin/sub-category/list',
					element: <SubCategoryList />,
				},
				{
					path: '/admin/sub-category/list/:uid',
					element: <SubCategoryList />,
				},
				{
					path: '/admin/notifications',
					element: <Notifications />,
				},
				{
					path: '/admin/account',
					element: <AdminAccount />,
				},
			],
		},
		{
			path: '/admin/login',
			element: (
				<Suspense fallback={<Preload/>}>
					<AdminLogin />
				</Suspense>
			),
		}
	]);

	return (
		<AdminSidebarContextProvider>
			<RouterProvider router={router} />
		</AdminSidebarContextProvider>

	)
}

export default App;
