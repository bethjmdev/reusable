import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import ProtectedRoute from './ProtectedRoute';

export default function RoutesList() {
  const isLoggedIn = false; // Replace with your auth logic

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/contact" element={<Contact />} />

      {/* Protected route */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute isAllowed={isLoggedIn} redirectTo="/login">
            <Admin />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
