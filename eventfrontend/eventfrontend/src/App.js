import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HomePage from './pages/HomePage/HomePage';
import EventDetailsPage from './pages/EventDetailsPage/EventDetailsPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage/ResetPasswordPage';
import LoginPage from './pages/LoginPage/LoginPage';
import RegisterPage from './pages/RegisterPage/RegisterPage';
import Navbar from './components/Navbar/Navbar';
import ManageEvents from './components/AdminDashboard/ManageEvents'; 
import './App.css';
import { AuthProvider } from './utils/authcontext';
import MyAccountPage from './pages/MyAccountPage/MyAccountPage';
import AdminDashboardPage from './pages/AdminDashboardPage/AdminDashboardPage';
import ManageUsers from './components/AdminDashboard/ManageUsers';
import ManageReports from './components/AdminDashboard/ManageReports';
import MyTicketsPage from './pages/MyTicketsPage/MyTicketsPage';
import BookedEvent from './components/AdminDashboard/BookedEvent';  
import ContactUsPage from './pages/ContactUsPage/ContactUsPage';
import AboutUsPage from './pages/AboutUsPage/AboutUsPage';
import BookOrganisersPage from './pages/BookOrganisersPage/BookOrganisersPage';
import OrganiserDashboard from './pages/OrganiserDashboard/OrganiserDashboard';

function App() {
  const [isContactVisible, setIsContactVisible] = useState(false); // State for Contact Us card

  return (
    <AuthProvider>
      <Router>
        <Navbar setIsContactVisible={setIsContactVisible} /> {/* Pass state to Navbar */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/event/:id" element={<EventDetailsPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/me" element={<MyAccountPage />} />
          <Route path="/my-tickets" element={<MyTicketsPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/book-organisers" element={<BookOrganisersPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/analytics" element={<ManageReports />} /> 
          <Route path="/users" element={<ManageUsers />} />
          <Route path="/events" element={<ManageEvents />} /> 
          <Route path="/booked-events" element={<BookedEvent />} />
           {/* Organiser Dashboard Route */}
           <Route path="/organiser-dashboard" element={<OrganiserDashboard />} />
        </Routes>

        {/* Show Contact Us Card when needed */}
        {isContactVisible && <ContactUsPage setIsContactVisible={setIsContactVisible} />}

        <ToastContainer 
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </Router>
    </AuthProvider>
  );
}

export default App;
