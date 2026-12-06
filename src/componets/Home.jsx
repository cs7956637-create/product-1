
import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to Our Store
          </h1>

          <p className="text-lg md:text-xl text-indigo-100 mb-8">
            Discover amazing products with the best quality and affordable prices.
          </p>

          <Link
            to="/product"
            className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Explore Products
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold mb-3">Quality Products</h3>
            <p className="text-gray-600">
              We provide high-quality products for your everyday needs.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold mb-3">Affordable Prices</h3>
            <p className="text-gray-600">
              Enjoy amazing products at reasonable prices.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow text-center">
            <h3 className="text-xl font-bold mb-3">Best Support</h3>
            <p className="text-gray-600">
              Our team is always ready to help you.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Home
