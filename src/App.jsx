// ===============================
// React Router Imports
// ===============================
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// ===============================
// User Authentication Pages
// ===============================
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

// ===============================
// User Website Pages
// ===============================
import Home from "./pages/Home/Home";
import UserRooms from "./pages/Rooms/Rooms"; // Renamed to avoid conflict
import Facilities from "./pages/Facilities/Facilities";
import Gallery from "./pages/Gallery/Gallery";
import Offers from "./pages/Offers/Offers";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Booking from "./pages/Booking/Booking";

// ===============================
// User Account Pages
// ===============================
import MyBookings from "./pages/MyBookings/MyBookings";
import MyAccount from "./pages/MyAccount/MyAccount";
import UserSettings from "./pages/Settings/Settings";
// ===============================
// User Protected Route
// ===============================
import ProtectedRoute from "./components/ProtectedRoute";

// ===============================
// Admin Pages
// ===============================
import AdminLogin from "./pages/admin/AdminLogin/AdminLogin";
import AdminDashboard from "./pages/admin/Dashboard/Dashboard";
import AdminRooms from "./pages/admin/Rooms/Rooms"; // Renamed to avoid conflict
import AdminBookings from "./pages/admin/Bookings/Bookings";
import Payments from "./pages/admin/Payments/Payments";
import Customers from "./pages/admin/Customers/Customers";
import AdminSettings from "./pages/admin/Settings/Settings";

// ===============================
// Admin Protected Route
// ===============================
import AdminProtectedRoute from "./admin-components/ProtectedRoute/AdminProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ===============================
            PUBLIC ROUTES
        =============================== */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* ===============================
            USER ROUTES
        =============================== */}

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/rooms"
          element={
            <ProtectedRoute>
              <UserRooms />
            </ProtectedRoute>
          }
        />

        <Route
          path="/facilities"
          element={
            <ProtectedRoute>
              <Facilities />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gallery"
          element={
            <ProtectedRoute>
              <Gallery />
            </ProtectedRoute>
          }
        />

        <Route
          path="/offers"
          element={
            <ProtectedRoute>
              <Offers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <MyAccount />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <UserSettings />
            </ProtectedRoute>
          }
        />

        {/* ===============================
            ADMIN ROUTES
        =============================== */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/rooms"
          element={
            <AdminProtectedRoute>
              <AdminRooms />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <AdminProtectedRoute>
              <AdminBookings />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/payments"
          element={
            <AdminProtectedRoute>
              <Payments />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/customers"
          element={
            <AdminProtectedRoute>
              <Customers />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <AdminProtectedRoute>
              <AdminSettings />
            </AdminProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;