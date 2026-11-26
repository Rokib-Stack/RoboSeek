import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpeg';
import { Search, PackageSearch, ShoppingBag, ShoppingCart, Heart } from "lucide-react";



function Navbar() {
  return (
    <header className="bg-blue-400 text-white px-8 py-5 flex items-center justify-between">

<Link to="/" className="flex items-center gap-2.5 group">
  <img 
    src={logo} 
    alt="RoboSeek Logo" 
    className="h-9 w-9 object-contain rounded-lg bg-white p-0.5 group-hover:scale-105 transition" 
  />
  <span className="text-xl font-bold">RoboSeek</span>
</Link>

{/* Amazon স্টাইলের সার্চ বার */}
<form 
  onSubmit={(e) => e.preventDefault()} 
  className="flex items-center w-full max-w-md mx-6 bg-white rounded-lg overflow-hidden"
>
  {/* বাম পাশ: লেখার জায়গা */}
  <input
    type="text"
    placeholder="Search RoboSeek..."
    className="w-full px-4 py-2 text-sm text-slate-800 focus:outline-none"
  />

  {/* ডান পাশ: সার্চ আইকন বাটন */}
  <button
    type="submit"
    className="bg-slate-100 text-slate-700 px-3.5 py-2.5 hover:bg-blue-500 hover:text-white transition duration-200 cursor-pointer"
  >
    <Search className="w-4 h-4" />
  </button>
</form>



      <nav className="flex gap-6">
<div className="flex items-center gap-6">
  {/* ১. Track Order */}
  <Link 
    to="/track-order" 
    className="flex items-center gap-1.5 hover:text-yellow-300 transition duration-200"
  >
    <PackageSearch className="w-4 h-4" />
    <span>Track Order</span>
  </Link>

  {/* ২. Products */}
  <Link 
    to="/products" 
    className="flex items-center gap-1.5 hover:text-yellow-300 transition duration-200"
  >
    <ShoppingBag className="w-4 h-4" />
    <span>Products</span>
  </Link>

  {/* ৩. Cart */}
  <Link 
    to="/cart" 
    className="flex items-center gap-1.5 hover:text-yellow-300 transition duration-200"
  >
    <ShoppingCart className="w-4 h-4" />
    <span>Cart</span>
  </Link>

  {/* ৪. Wishlist */}
  <Link 
    to="/wishlist" 
    className="flex items-center gap-1.5 hover:text-yellow-300 transition duration-200"
  >
    <Heart className="w-4 h-4" />
    <span>Wishlist</span>
  </Link>

  {/* Sign in বাটনটি যেমন ছিল তেমনই থাকবে */}
</div>

        <Link to="/Login" className="bg-white text-blue-600 rounded-lg px-3 font-semibold hover:bg-blue-80 transition">Sign in</Link>
      </nav>
{/* এখানে / (স্ল্যাশ) দিয়ে কোনো কম্পিউটারের ফোল্ডার বা ফাইল খোঁজা হচ্ছে না,
 বরং ওয়েবসাইটের URL বা ওয়েব ঠিকানা (Route) তৈরি করা হচ্ছে। */}
    </header>
  )
}

export default Navbar
