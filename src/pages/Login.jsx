import { useState } from "react";
import { Link } from "react-router-dom";
import { Bot, Smartphone, User, Lock, Eye, EyeOff } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-slate-50 px-4 py-10">
      {/* মূল সাদা কার্ড */}
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-lg border border-slate-100 p-8 md:p-10">
        
        {/* ১. উপরের হেডার অংশ (RoboSeek Vibe) */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md">
            <Bot className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Sign in to RoboSeek</h1>
            <p className="text-sm text-slate-500">Access your tech & robotics account securely</p>
          </div>
        </div>

        {/* ২. মাঝখানের দুই কলামের লগইন বক্স */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-6 items-center">
          
          {/* বাম পাশের বক্স: Login With Mobile Number (৫ কলাম) */}
          <div className="md:col-span-5 bg-slate-50 p-6 rounded-xl border border-slate-200/70">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">
              Login With Mobile Number
            </h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="relative">
                <Smartphone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  className="w-full bg-white pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 transition"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 active:scale-95 transition shadow-sm cursor-pointer"
              >
                Send OTP
              </button>
            </form>
          </div>

          {/* মাঝখানের OR ডিভাইডার (১ কলাম) */}
          <div className="md:col-span-1 flex md:flex-col items-center justify-center gap-2">
            <div className="h-px w-full md:w-px md:h-16 bg-slate-200"></div>
            <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
              OR
            </span>
            <div className="h-px w-full md:w-px md:h-16 bg-slate-200"></div>
          </div>

          {/* ডান পাশের বক্স: Login With Credentials (৫ কলাম) */}
          <div className="md:col-span-5 bg-slate-50 p-6 rounded-xl border border-slate-200/70">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">
              Login With Credentials
            </h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
              {/* Email/Phone ইনপুট */}
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Email or phone number"
                  className="w-full bg-white pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 transition"
                />
              </div>

              {/* Password ইনপুট (Show/Hide আইকনসহ) */}
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full bg-white pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Remember me & Forgotten password */}
              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" className="rounded accent-blue-600" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="text-blue-600 hover:underline font-medium">
                  Forgotten password?
                </a>
              </div>

              {/* Login বাটন */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 active:scale-95 transition shadow-sm cursor-pointer"
              >
                Login
              </button>
            </form>
          </div>
        </div>

        {/* ৩. নিচের Google Signin এবং Register লিংক */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-24 bg-slate-200"></div>
            <span className="text-xs text-slate-400 font-medium">or sign in with</span>
            <div className="h-px w-24 bg-slate-200"></div>
          </div>

          {/* Google বাটন */}
          <button
            type="button"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:shadow-md transition cursor-pointer"
            title="Sign in with Google"
          >
<span className="font-extrabold text-base bg-linear-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
  G
</span>

          </button>

          <p className="mt-5 text-xs text-slate-500">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Register account
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
