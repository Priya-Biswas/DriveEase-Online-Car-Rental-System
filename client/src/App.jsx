import Help from "./pages/Help";
import Resources from "./pages/Resources";
import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import CarDetails from "./pages/CarDetails";
import Cars from "./pages/Cars";
import MyBookings from "./pages/MyBookings";
import Footer from "./components/Footer";
import Layout from "./pages/owner/Layout";
import Dashboard from "./pages/owner/Dashboard";
import AddCar from "./pages/owner/AddCar";
import ManageCars from "./pages/owner/ManageCars";
import ManageBookings from "./pages/owner/ManageBookings";
import Login from "./components/owner/Login";
import { Toaster } from "react-hot-toast";
import { useAppContext } from "./context/AppContext";

const App = () => {
  const { showLogin } = useAppContext();
  const isOwnerPath = useLocation().pathname.startsWith("/owner");

  return (
    <MotionConfig reducedMotion="user">
      <Toaster toastOptions={{ style: { background: "var(--panel)", color: "var(--ink)" } }} />
      {showLogin && <Login />}

      <div className="flex min-h-dvh flex-col">
        {!isOwnerPath && <Navbar />}

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/car-details/:id" element={<CarDetails />} />
            <Route path="/help" element={<Help />} />
            <Route path="/resources/:topic" element={<Resources />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/owner" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="add-car" element={<AddCar />} />
              <Route path="manage-cars" element={<ManageCars />} />
              <Route path="manage-bookings" element={<ManageBookings />} />
            </Route>
          </Routes>
        </div>

        {!isOwnerPath && <Footer />}
      </div>
    </MotionConfig>
  );
};

export default App;
