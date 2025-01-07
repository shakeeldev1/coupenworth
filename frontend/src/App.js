import React, { useState, useEffect, useMemo } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Routes,
  Route,
  useLocation,
  useNavigate,
} from 'react-router-dom';

// Importing Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './components/common/Home';
import ContactUs from './components/common/ContactUs';
import About from './components/common/About';
import Login from './components/auth/Login';
import ForgotPassword from './components/auth/ForgotPassword';
import ResetPassword from './components/auth/ResetPassword';
import UserProfile from './components/user/UserProfile';
import ShopPage from './components/common/ShopPage';
import HeaderCoupens from "./components/common/headerCoupens";
import StoreDetailPage from './components/common/StoreDetailPage';
import Preloader from './components/common/Preloader';
import AdminDashboard from './components/admin/AdminDashboard';
import './index.css';
import 'react-toastify/dist/ReactToastify.css';
import CategoriesPage from './components/common/CategoriesPage';
import CouponId from './components/common/CouponId';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const host = window.location.host; 
    const subdomain = host.includes("localhost")
      ? null 
      : host.split(".")[0];
  
    console.log("Host:", host);
    console.log("Subdomain:", subdomain); 
  
    if (subdomain && subdomain !== "www") {
      navigate(`/${subdomain}`, { replace: true });
    }
  }, [navigate]);
  
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  if (isLoading) {
    return <Preloader />;
  }

  return <Content />;
};

const Content = () => {
  const location = useLocation();
  const isAdminRoute = useMemo(() => location.pathname.startsWith('/admin'), [location.pathname]);

  return (
    <>
      {!isAdminRoute && <Header />}
      <main>
        <Routes>
          {/* Non-Admin Routes */}
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<ContactUs />} />
          <Route path='/about' element={<About />} />
          <Route path='/login' element={<Login />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/reset-password/:token' element={<ResetPassword />} />
          <Route path='/user/profile' element={<UserProfile />} />
          <Route path='/shop' element={<ShopPage />} />
          <Route path='/coupon' element={<HeaderCoupens />} />
          <Route path='/coupon/:id' element={<CouponId />} />
          <Route path='/categories' element={<CategoriesPage />} />

          {/* Wildcard Path */}
          <Route path='/:name' element={<StoreDetailPage />} />

          {/* Admin Routes */}
          <Route path='/admin/*' element={<AdminDashboard />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
      <ToastContainer theme='dark' />
    </>
  );
};

export default App;
