import './App.css';
import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
const Home = lazy(()=> import("./pages/Home/Home"));
const MyOrders = lazy(()=> import("./pages/My_Orders/MyOrders"));
const Notification = lazy(()=> import("./pages/Notification/Notification"));
const Profile = lazy(()=> import("./pages/Profile/Profile"));
const CategoryWithImg = lazy(()=> import("./sub_pages/Categories/Category_with_cover_img/CategoryWithImg"));
const CategoryWithIcon = lazy(()=> import("./sub_pages/Categories/Category_with_icon/CategoryWithIcon"));
const StoreDetails = lazy(()=> import("./sub_pages/Store_Details/StoreDetails"));
const StoreViews = lazy(()=> import("./sub_pages/Store_views/StoreViews"));
const ProductServices = lazy(()=> import("./sub_pages/Product_Services/ProductServices"));

function App() {
  return (
    <>
      <Suspense fallback="loading...">
        <Router>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/MyOrders" element={<MyOrders/>} />
            <Route path="/Notification" element={<Notification/>} />
            <Route path="/Profile" element={<Profile/>} />
            <Route path="/CategoryWithImg" element={<CategoryWithImg/>} />
            <Route path="/CategoryWithIcon" element={<CategoryWithIcon/>} />
            <Route path="/StoreDetails" element={<StoreDetails/>} />
            <Route path="/StoreViews" element={<StoreViews/>} />
            <Route path="/ProductServices" element={<ProductServices/>} />
          </Routes>
        </Router>
      </Suspense>
    </>
  );
}

export default App;
