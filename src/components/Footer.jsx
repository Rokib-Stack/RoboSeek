import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-stone-900">RoboSeek Store</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-600">
            A small shop for desk gear, audio, and charging. We stock items we would use ourselves.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-stone-900">Shop</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            <li>
              <Link to="/" className="hover:text-stone-900">
                Home
              </Link>
            </li>
            <li>
              <Link to="/#featured" className="hover:text-stone-900">
                Products
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-stone-900">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="hover:text-stone-900">
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-stone-900">Hours</p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            Esar,Shihab,Emon,Kothon
            <br />
            Time: 10 P.m to 5:00 P.m
          </p>
        </div>
      </div>

      <div className="border-t border-stone-200">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-stone-500">
          © {new Date().getFullYear()} RoboSeek Store
        </p>
      </div>
    </footer>
  )
}

export default Footer
