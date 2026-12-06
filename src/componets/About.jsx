
import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      <section className="bg-indigo-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-indigo-100 text-lg">
          Learn more about our journey and our mission.
        </p>
      </section>

      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-8 mb-4">
            We are passionate about providing high-quality products
            and creating a simple shopping experience for everyone.
          </p>

          <p className="text-gray-600 leading-8">
            Our goal is to make online shopping easy, convenient
            and enjoyable for our customers.
          </p>
        </div>

        <div className="bg-indigo-100 rounded-2xl p-12 text-center">
          <h2 className="text-5xl font-bold text-indigo-600 mb-4">
            100%
          </h2>
          <p className="text-gray-700 text-xl font-semibold">
            Customer Satisfaction
          </p>
        </div>

      </section>

      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="p-8 bg-gray-50 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-7">
              To provide quality products, affordable prices
              and excellent customer service.
            </p>
          </div>

          <div className="p-8 bg-gray-50 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-7">
              To become a trusted platform where customers
              can find everything they need.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default About
