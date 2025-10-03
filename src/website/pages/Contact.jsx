import React from 'react'

export default function Contact() {
  return (
    <>
      <section className="bg-gray-50 py-16" id='contact'>
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          {/* Heading */}
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-10 text-gray-900">
            Book Your <span className="text-orange-600">Property</span>
          </h2>

          {/* Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left: Booking Form */}
            <form className="bg-white p-8 rounded-xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              {/* Property Type */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Property Type</label>
                <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none">
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Office Space</option>
                  <option>Plot</option>
                </select>
              </div>

              {/* Date */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                <input
                  type="date"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
                >
                  Book Now
                </button>
              </div>
            </form>

            {/* Right: Property Details */}
            <div className="bg-white p-8 rounded-xl shadow-md flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Property Details
              </h3>
              <p className="text-gray-600 mb-3">
                <span className="font-medium">📍 Location:</span> Sector 45, Gurgaon
              </p>
              <p className="text-gray-600 mb-3">
                <span className="font-medium">💰 Price:</span> ₹ 75 Lakhs Onwards
              </p>
              <p className="text-gray-600 mb-3">
                <span className="font-medium">📏 Area:</span> 1200 - 2500 sq.ft
              </p>
              <p className="text-gray-600 mb-3">
                <span className="font-medium">🛏 Rooms:</span> 2 / 3 / 4 BHK Options
              </p>
              <p className="text-gray-600">
                Experience modern living with world-class amenities including gym,
                swimming pool, and 24x7 security in a prime location.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
