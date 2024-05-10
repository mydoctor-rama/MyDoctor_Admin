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
// admin-
const AdLogin = lazy(() => import("./admin/pages/login/Login"));
const AdHome = lazy(() => import("./admin/pages/Home/Home"));
const AdCategoryList = lazy(() => import("./admin/pages/Category_List/CategoryList"));
const AdAddCategory = lazy(() => import("./admin/pages/Add_Category/AddCategory"));
const AdSubCategoryList = lazy(() => import("./admin/pages/Sub_Category_List/SubCategoryList"));
const AdAddSubCategory = lazy(() => import("./admin/pages/Add_Sub_Category/AddSubCategory"));
const AdStoreList = lazy(() => import("./admin/pages/Store_List/StoreList"));
const AdAddStore = lazy(() => import("./admin/pages/Add_Store/AddStore"));
const AdPromotion = lazy(() => import("./admin/pages/Promotion/Promotion"));
const AdNotifications = lazy(() => import("./admin/pages/Notifications/Notifications"));
const AdHelpCenter = lazy(() => import("./admin/pages/Help_Center/HelpCenter"));
const AdFaqs = lazy(() => import("./admin/pages/FAQs/Faqs"));
const AdPolicy = lazy(() => import("./admin/pages/Policy/PrivacyPolicy"));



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
              <Route path="/admin/login" element={<AdLogin/>} />
            {/* <Route element={<AdminRoutesControl/>}> */}
              <Route path="/admin/home" element={<AdHome/>} />
              <Route path="/admin/category/list" element={<AdCategoryList/>} />
              <Route path="/admin/add/category" element={<AdAddCategory/>} />
              <Route path="/admin/sub/category/list" element={<AdSubCategoryList/>} />
              <Route path="/admin/add/sub/category" element={<AdAddSubCategory/>} />
              <Route path="/admin/store/list" element={<AdStoreList/>} />
              <Route path="/admin/add/store" element={<AdAddStore/>} />
              <Route path="/admin/promotion" element={<AdPromotion/>} />
              <Route path="/admin/notifications" element={<AdNotifications/>} />
              <Route path="/admin/help" element={<AdHelpCenter/>} />
              <Route path="/admin/faqs" element={<AdFaqs/>} /> 
              <Route path="/admin/privacy/policy" element={<AdPolicy />} /> 
            {/* </Route> */}
          </Routes>
        </Router>
      </Suspense>
    </>
  );
}

export default App;
