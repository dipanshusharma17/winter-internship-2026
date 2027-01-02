import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="mb-6 text-2xl font-bold text-stone-900">
          Today’s bakery favorites
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card
            title="Butter Croissant"
            description="Flaky, buttery layers, baked fresh this morning."
          />
          <Card
            title="Berry Cloud Cake"
            description="Soft vanilla sponge with berries and cream."
          />
          <Card
            title="Country Sourdough"
            description="A slow-fermented loaf with a crisp crust."
          />
        </div>
      </section>
    </>
  )
}

function PlaceholderPage({ title, description }) {
  return (
    <main className="mx-auto min-h-96 max-w-6xl px-5 py-16">
      <h1 className="text-3xl font-bold text-stone-900">{title}</h1>
      <p className="mt-4 max-w-2xl leading-7 text-stone-600">{description}</p>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/menu"
              element={
                <PlaceholderPage
                  title="Our Menu"
                  description="Browse fresh cakes, pastries, breads, and today’s bakery specials."
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <PlaceholderPage
                  title="Order Dashboard"
                  description="View recent bakery orders, pickup times, and order statuses."
                />
              }
            />
            <Route
              path="/assistant"
              element={
                <PlaceholderPage
                  title="BakeWise Assistant"
                  description="Tell our bakery assistant what you’re craving and get a product suggestion."
                />
              }
            />
            <Route
              path="/login"
              element={
                <PlaceholderPage
                  title="Sign in"
                  description="Sign in to keep track of your bakery orders and favorites."
                />
              }
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
