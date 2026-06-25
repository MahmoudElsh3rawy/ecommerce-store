import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "../Pages/Home/Home";
import NotFoundPage from "../Pages/NotFoundPage/NotFoundPage";
import Login from "../Pages/Login/login";
import Signup from "../Pages/Signup/signup";
import Faq from "../Pages/FAQ/FAQ";
import ContactUs from "../Pages/ContactUs/ContactUs"
import { useSelector } from "react-redux";
import ProtectedRoutes from "./ProctectedRoutes";
import Header from "../components/Header/Header"
import Footer from "../components/Footer/Footer";
import BackToTopButton from "../components/BackToTopButton/BackToTopButton";
import Products from "../Pages/Product/Products";
import ShoppingCart from "../Pages/ShoppingCart/ShoppingCart";
import Wishlist from "../Pages/WishList/WishList";
// import Compare from "../Pages/Compare/Compare";


const Router = () => {
  const isAuth = useSelector((state) => state.auth.isAuthenticated);

  return (
    <BrowserRouter>
    <Header />
    <BackToTopButton />
      <Routes>
      <Route exact path="/" element={<Home />} />
        <Route exact element={<Home />} />
        <Route exact path="login" element={<Login />} />
        <Route exact path="signup" element={<Signup />} />
        {/* <Route exact path="/password-reset/" element={<ResetPassword />} />
        <Route exact path="/password-reset?:id/:token" element={<ResetPassword />} /> */}
        <Route exact path="/faq" element={<Faq />} />
        <Route exact path="/contact" element={<ContactUs />} />
        <Route exact path="/shopping-cart" element={<ShoppingCart /> }/>
        <Route exact path="/wishlist" element={<Wishlist />} />
        {/* <Route exact path="/compare" element={<Compare />} /> */}
        <Route exact path="/products" element={<Products />} />
        <Route element={<ProtectedRoutes isAuth={isAuth} />}>
        
          
        </Route>
        <Route exact path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default Router;
