import React from "react";
import { Routes, Route } from "react-router-dom";
import Profile from "../pages/Profile";
import Dashboard from "../pages/admin/Dashboard";
import Home from "../pages/Home";
import PropertyDetail from "../pages/PropertyDetail";
import AdminLayout from "../components/Layout/AdminLayout";
import Layout from "../components/Layout/Layout";
import NotFound from "../pages/NotFound";
import Users from "../pages/admin/Users";
import Properties from "../pages/admin/Properties";
import Offers from "../pages/admin/Offers";
import ClientOffers from "../pages/Offers";
import AddProperty from "../pages/AddProperty";
import ForgotPassword from "../pages/ForgotPassword";
import ChangePassword from "../pages/ChangePassword";
import Favorite from "../pages/Favorite";
import MyProperty from "../pages/MyProperty";
import MyOffer from "../pages/MyOffer";
import Contact from "../pages/Contact";
import About from "../pages/About";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import UpdateProperty from "../pages/UpdateProperty";
import RegisterCustomer from "../pages/RegisterCustomer";
import RegisterOwner from "../pages/RegisterOwner";
import PaymentSuccess from "../pages/PaymentSuccess";
import OwnerPaymentSuccess from "../pages/OwnerPaymentSuccess";
const Router = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="" element={<Home />} />
        <Route path="property/:id" element={<PropertyDetail />} />
        <Route path="property/:id/offers" element={<ClientOffers />} />
        <Route path="my-offer" element={<MyOffer />} />
        <Route path="add-property" element={<AddProperty />} />
        <Route path="update-property/:id" element={<UpdateProperty />} />
        <Route path="profile" element={<Profile />} />
        <Route path="favorite" element={<Favorite />} />
        <Route path="my-properties" element={<MyProperty />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="change-password" element={<ChangePassword />} />
        <Route path="contact" element={< Contact />} />
        <Route path="about" element={< About />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="register/customer" element={<RegisterCustomer />} />
        <Route path="register/owner" element={<RegisterOwner />} />
        <Route path="payment/success" element={<PaymentSuccess />} />
        <Route path="owner/payment/success" element={<OwnerPaymentSuccess />} />
      </Route>
      <Route path="admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="properties" element={<Properties />} />
        <Route path="offers" element={<Offers />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export { Router };
