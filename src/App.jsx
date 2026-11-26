import { useEffect } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'
// • প্রথম ./ মানে হলো: "আমি যে ফোল্ডারে আছি (src), সেই ফোল্ডারে থাকো।"
// • মাঝখানের / মানে হলো: "এবার components ফোল্ডারটির ভেতরে প্রবেশ করো এবং Navbar ফাইলটি নাও।"
function ScrollToHash() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) return

    const section = document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView({ behavior: 'smooth' })
  }, [hash, pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
        <Navbar />
        <div className="flex-1">
          <AppRoutes />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
