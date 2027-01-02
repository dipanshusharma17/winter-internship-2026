import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center md:py-20">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rose-700">
          Fresh &amp; Smart
        </p>
        <h1 className="text-4xl font-bold leading-tight text-stone-900 md:text-6xl">
          Good mornings start here.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-stone-600">
          Find fresh cakes, pastries, and breads from Daisy Bakehouse. Browse
          today’s menu and place an order for pickup.
        </p>
        <Link
          to="/menu"
          className="mt-7 inline-block rounded-full bg-rose-800 px-6 py-3 font-semibold text-white hover:bg-rose-900"
        >
          Browse the menu
        </Link>
      </div>

      <div
        className="grid min-h-64 place-items-center rounded-3xl bg-amber-100 text-8xl"
        aria-label="Bakery product placeholder"
      >
        🥐
      </div>
    </section>
  )
}

export default Hero

