import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Vehicles from './pages/Vehicles';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Booking from './pages/Booking';
import UserAccount from './pages/UserAccount';
import VehicleDetails from './pages/VehicleDetails';
import SignUp from './pages/SignUp';
import Contact from './pages/Contact';
import HelpCenter from './pages/HelpCenter';
import Terms from './pages/Terms';
import SignIn from './pages/SignIn';
import Privacy from './pages/Privacy';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/account" element={<UserAccount />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<SignIn />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
