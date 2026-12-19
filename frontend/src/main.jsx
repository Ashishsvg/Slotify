
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
// import Home from "./components/Home";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import BookAppointment from "./components/BookAppointment/BookAppointment";
import MyBookings from "./components/MyBookings/MyBookings";
import Dashboard from "./components/Dashboard/Dashboard";

import "./index.css";

ReactDOM.createRoot( document.getElementById( "root" ) ).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={ <Home /> } /> */ }
        <Route path={ "/" } element={ <App /> } />
        <Route path="/register" element={ <Register /> } />
        <Route path="/login" element={ <Login /> } />
        <Route path="/book" element={ <BookAppointment /> } />
        <Route path="/my-bookings" element={ <MyBookings /> } />
        <Route path="/dashboard" element={ <Dashboard /> } />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
