import React from "react";
import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Layouts
import PublicLayout from "./components/layouts/PublicLayout";
import SidebarLayout from "./components/layouts/SidebarLayout";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import TouristDashboard from "./pages/Dashboard/TouristDashboard";
import Discover from "./pages/Discover";
import Emergency from "./pages/Emergency";
import Complaints from "./pages/Complaints";
import MyTrip from "./pages/MyTrip";
import VerifiedGuides from "./pages/VerifiedGuides";
import VerifiedPlaces from "./pages/VerifiedPlaces";
import TrustMap from "./pages/Dashboard/TrustMap";
import AdminComplaints from "./pages/Dashboard/AdminComplaints";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import PlaceDetails from "./pages/PlaceDetails";

const AppRoutes = () => {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={user ? <Navigate to={`/${user.role}-dashboard`} replace /> : <Login />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/search" element={<Search />} />
      </Route>
      
      <Route element={<SidebarLayout />}>
        {/* Dashboards */}
        <Route path="/admin-dashboard" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/tourist-dashboard" element={<ProtectedRoute allowedRoles={["tourist"]}><TouristDashboard /></ProtectedRoute>} />
        <Route path="/citizen-dashboard" element={<ProtectedRoute allowedRoles={["citizen"]}><TouristDashboard /></ProtectedRoute>} />
        <Route path="/tour_guide-dashboard" element={<ProtectedRoute allowedRoles={["tour_guide"]}><TouristDashboard /></ProtectedRoute>} />
        
        {/* Shared Authenticated Pages */}
        <Route path="/trust-map" element={<ProtectedRoute allowedRoles={["admin", "citizen", "tourist", "tour_guide"]}><TrustMap /></ProtectedRoute>} />
        <Route path="/verified-places" element={<ProtectedRoute allowedRoles={["admin", "citizen", "tourist", "tour_guide"]}><VerifiedPlaces /></ProtectedRoute>} />
        <Route path="/complaints" element={<ProtectedRoute allowedRoles={["citizen", "tourist", "tour_guide"]}><Complaints /></ProtectedRoute>} />
        <Route path="/emergency" element={<ProtectedRoute allowedRoles={["admin", "citizen", "tourist", "tour_guide"]}><Emergency /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedRoles={["admin", "citizen", "tourist", "tour_guide"]}><Profile /></ProtectedRoute>} />
        <Route path="/place/:id" element={<ProtectedRoute allowedRoles={["admin", "citizen", "tourist", "tour_guide"]}><PlaceDetails /></ProtectedRoute>} />

        {/* Tourist Specific */}
        <Route path="/my-trip" element={<ProtectedRoute allowedRoles={["tourist"]}><MyTrip /></ProtectedRoute>} />
        
        {/* Tourist & Admin Specific */}
        <Route path="/verified-guides" element={<ProtectedRoute allowedRoles={["admin", "tourist"]}><VerifiedGuides /></ProtectedRoute>} />
        
        {/* Admin Specific */}
        <Route path="/admin-complaints" element={<ProtectedRoute allowedRoles={["admin"]}><AdminComplaints /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
