import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="leading-tight">
          <span className="block text-xl font-bold text-rose-800">BakeWise</span>
          <span className="block text-xs text-stone-600">Fresh &amp; Smart</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm md:flex">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/dashboard">Orders</NavLink>
          <NavLink to="/assistant">BakeWise AI</NavLink>
        </div>

        <Link
          to="/login"
          className="rounded-full border border-stone-300 px-4 py-2 text-sm"
        >
          Sign in
        </Link>
      </nav>
    </header>
  )
}

export default Navbar

