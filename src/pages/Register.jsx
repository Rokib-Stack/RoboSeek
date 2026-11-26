import { useState } from "react";
import { Link } from "react-router-dom";
import { Bot, User, Mail, Smartphone, Lock, Eye, EyeOff } from "lucide-react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-slate-50 px-4 py-10">
      {/* মূল সাদা কার্ড */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg border border-slate-100 p-8">
        
        {/* ১. উপরের হেডার অংশ (RoboSeek Vibe) */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md mb-3">
            <Bot className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Create RoboSeek Account</h1>
          <p className="text-sm text-slate-500 mt-1">
            Join the future of tech & robotics shopping
          </p>
        </div>

        {/* ২. রেজিস্ট্রেশন ফর্ম */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full bg-slate-50 pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-600 transition"
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-slate-50 pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-600 transition"
              />
            </div>
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Mobile Number
            </label>
            <div className="relative">
              <Smartphone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="tel"
                placeholder="01XXXXXXXXX"
                className="w-full bg-slate-50 pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-600 transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                className="w-full bg-slate-50 pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-600 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Terms & Conditions Checkbox */}
          <label className="flex items-center gap-2 text-xs text-slate-600 pt-1 cursor-pointer">
            <input type="checkbox" className="rounded accent-blue-600" />
            <span>
              I agree to RoboSeek's{" "}
              <a href="#" className="text-blue-600 hover:underline font-medium">
                Terms & Privacy Policy
              </a>
            </span>
          </label>

          {/* Create Account বাটন */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 active:scale-95 transition shadow-sm cursor-pointer mt-2"
          >
            Create Account
          </button>
        </form>

        {/* ৩. নিচের Google Sign up এবং Login লিংক */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-20 bg-slate-200"></div>
            <span className="text-xs text-slate-400 font-medium">or sign up with</span>
            <div className="h-px w-20 bg-slate-200"></div>
          </div>

          {/* Google বাটন */}
          <button
            type="button"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 hover:shadow-md transition cursor-pointer"
            title="Sign up with Google"
          >
<span className="font-extrabold text-base bg-linear-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
  G
</span>

          </button>

          <p className="mt-5 text-xs text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Sign in here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Register;
