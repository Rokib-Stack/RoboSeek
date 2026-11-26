import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Cart from '../pages/Cart';
// import Checkout from '../pages/checkout';
import TrackOrder from '../pages/Trackorder';
import Login from '../pages/Login';
import wishlist from '../pages/wishlist';
import Register from '../pages/Register';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<wishlist />} />
      <Route path="/Trackorder" element={<TrackOrder />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {/* ekhane Route ->link theke asha /something milay mille element ke dhore jeta import hoye upore asha ache */}
    </Routes>
  );
}

export default AppRoutes;
