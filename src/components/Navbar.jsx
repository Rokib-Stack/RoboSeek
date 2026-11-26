import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpeg';
import { Search, PackageSearch, ShoppingBag, ShoppingCart, Heart } from "lucide-react";

function Navbar() {
  return (
    <header className="bg-blue-400 text-white px-4 md:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">

      {/* ১. বাম পাশ: লোগো এবং ব্র্যান্ড নাম */}
      <Link to="/" className="flex items-center gap-2 group order-1">
        <img 
          src={logo} 
          alt="RoboSeek Logo" 
          className="h-8 w-8 md:h-9 md:w-9 object-contain rounded-lg bg-white p-0.5 group-hover:scale-105 transition" 
        />
        <span className="text-lg md:text-xl font-bold">RoboSeek</span>
      </Link>

      {/* ২. সার্চ বার: মোবাইলে নিচের লাইনে পুরো জায়গা নেবে, পিসিতে মাঝখানে বসবে */}
      <form 
        onSubmit={(e) => e.preventDefault()} 
        className="flex items-center w-full md:max-w-md mx-0 md:mx-6 bg-white rounded-lg overflow-hidden order-3 md:order-2"
      >
        <input
          type="text"
          placeholder="Search RoboSeek..."
          className="w-full px-3.5 py-2 text-sm text-slate-800 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-slate-100 text-slate-700 px-3.5 py-2.5 hover:bg-blue-500 hover:text-white transition duration-200 cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>
      </form>

      {/* ৩. ডান পাশের মেনু: মোবাইলে শুধু আইকন দেখাবে ('hidden sm:inline'), পিসিতে লেখাও দেখাবে */}
      <nav className="flex items-center gap-3.5 md:gap-6 text-sm order-2 md:order-3">
        
        <Link to="/track-order" title="Track Order" className="flex items-center gap-1.5 hover:text-yellow-300 transition">
          <PackageSearch className="w-5 h-5 md:w-4 md:h-4" />
          <span className="hidden sm:inline">Track Order</span>
        </Link>

        <Link to="/products" title="Products" className="flex items-center gap-1.5 hover:text-yellow-300 transition">
          <ShoppingBag className="w-5 h-5 md:w-4 md:h-4" />
          <span className="hidden sm:inline">Products</span>
        </Link>

        <Link to="/cart" title="Cart" className="flex items-center gap-1.5 hover:text-yellow-300 transition">
          <ShoppingCart className="w-5 h-5 md:w-4 md:h-4" />
          <span className="hidden sm:inline">Cart</span>
        </Link>

        <Link to="/wishlist" title="Wishlist" className="flex items-center gap-1.5 hover:text-yellow-300 transition">
          <Heart className="w-5 h-5 md:w-4 md:h-4" />
          <span className="hidden sm:inline">Wishlist</span>
        </Link>

        <Link 
          to="/login" 
          className="bg-white text-blue-600 rounded-lg px-3 py-1.5 text-xs md:text-sm font-semibold hover:bg-blue-50 transition whitespace-nowrap"
        >
          Sign in
        </Link>
      </nav>

    </header>
  )
}

export default Navbar
