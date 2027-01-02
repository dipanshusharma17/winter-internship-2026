import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-stone-900">BakeWise</p>
          <p>Fresh &amp; Smart</p>
        </div>

        <nav aria-label="Footer navigation" className="flex gap-5">
          <Link to="/menu" className="hover:text-rose-800">Menu</Link>
          <Link to="/dashboard" className="hover:text-rose-800">Orders</Link>
          <Link to="/assistant" className="hover:text-rose-800">BakeWise AI</Link>
        </nav>

        <p>© 2027 Daisy Bakehouse</p>
      </div>
    </footer>
  )
}

export default Footer
