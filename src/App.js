import './App.css';
import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import AdminRoutesControl from './admin/components/Routes_control/AdminRoutesControl';
// frontend-
const Login = lazy(()=> import("./frontend/pages/login/Login"));
const Signup = lazy(()=> import("./frontend/pages/Signup/Signup"));
const OtpVerification = lazy(()=> import("./frontend/pages/Otp_verification/OtpVerification"));
const Home = lazy(()=> import("./frontend/pages/Home/Home"));
const MyOrders = lazy(()=> import("./frontend/pages/My_Orders/MyOrders"));
const Notification = lazy(()=> import("./frontend/pages/Notification/Notification"));
const Profile = lazy(()=> import("./frontend/pages/Profile/Profile"));
const CategoryWithImg = lazy(()=> import("./frontend/sub_pages/Category_with_cover_img/CategoryWithImg"));
const CategoryWithIcon = lazy(()=> import("./frontend/sub_pages/Category_with_icon/CategoryWithIcon"));
const StoreDetails = lazy(()=> import("./frontend/sub_pages/Store_Details/StoreDetails"));
const StoreViews = lazy(()=> import("./frontend/sub_pages/Store_views/StoreViews"));
const ProductServices = lazy(()=> import("./frontend/sub_pages/Product_Services/ProductServices"));
//       admin-
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminIndex = lazy(() => import("./admin/AdminIndex"));
const AdminComponents = lazy(() => import("./admin/AdminComponents"));
const AddProducts = lazy(() => import("./admin/AddProducts"));
const CategoryList = lazy(() => import("./admin/CategoryList"));
const NewCategory = lazy(() => import("./admin/NewCategory"));
const SubCategory = lazy(() => import("./admin/SubCategory"));
const SubCategoryList = lazy(() => import("./admin/SubCategoryList"));



function App() {
  return (
    <>
      <Suspense fallback="loading...">
        <Router>
          <Routes>
            {/* frontend */}
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/user/verification" element={<OtpVerification/>} />
            <Route path="/" element={<Home/>} />
            <Route path="/orders" element={<MyOrders/>} />
            <Route path="/notification" element={<Notification/>} />
            <Route path="/user/profile" element={<Profile/>} />
            <Route path="/category/cover" element={<CategoryWithImg/>} />
            <Route path="/category" element={<CategoryWithIcon/>} />
            <Route path="/store/details" element={<StoreDetails/>} />
            <Route path="/store" element={<StoreViews/>} />
            <Route path="/product/services" element={<ProductServices />} />
            
            {/* admin */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            {/* <Route element={<AdminRoutesControl/>}> */}
              <Route path="/admin/home" element={<AdminIndex/>} />
              <Route path="/admin/components" element={<AdminComponents/>} />
              <Route path="/admin/add/products" element={<AddProducts/>} />
              <Route path="/admin/category/list" element={<CategoryList/>} />
              <Route path="/admin/new/category" element={<NewCategory/>} />
              <Route path="/admin/sub/category" element={<SubCategory/>} />
              <Route path="/admin/sub/category/list" element={<SubCategoryList/>} />
            {/* </Route> */}

          </Routes>
        </Router>
      </Suspense>
    </>
  );
}

export default App;
