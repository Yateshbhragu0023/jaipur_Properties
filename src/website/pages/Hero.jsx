import React from 'react'
import { FaMapMarkerAlt, FaCalendarAlt, FaPlay } from "react-icons/fa";
import { FaHome, FaSmile, FaBuilding, FaHouseUser } from "react-icons/fa";
import { FaSwimmer, FaDumbbell, FaParking, FaShieldAlt, FaWifi, FaLeaf } from "react-icons/fa";
import cityIMG from "../../assets/Img/city-sunset.jpg"
import InfiniteSlider from './InfiniteSlider';
import { motion } from "motion/react"

export default function Hero() {

    const stats = [
        { id: 1, icon: <FaHome className="text-orange-500 text-4xl" />, number: "5.6K+", label: "Premium Properties" },
        { id: 2, icon: <FaSmile className="text-orange-500 text-4xl" />, number: "2.3K+", label: "Happy Customers" },
        { id: 3, icon: <FaBuilding className="text-orange-500 text-4xl" />, number: "268+", label: "Total Constructions" },
        { id: 4, icon: <FaHouseUser className="text-orange-500 text-4xl" />, number: "197K+", label: "Apartments Sold" },
    ];

    const facilities = [
        {
            id: 1,
            icon: <FaSwimmer className="text-white text-2xl" />,
            title: "Swimming Pool",
            desc: "Refresh yourself with a luxury pool experience designed for relaxation."
        },
        {
            id: 2,
            icon: <FaDumbbell className="text-white text-2xl" />,
            title: "Modern Gym",
            desc: "Stay healthy with high-end gym equipment and fitness spaces."
        },
        {
            id: 3,
            icon: <FaParking className="text-white text-2xl" />,
            title: "Ample Parking",
            desc: "Spacious and secure parking for residents and guests."
        },
        {
            id: 4,
            icon: <FaShieldAlt className="text-white text-2xl" />,
            title: "24/7 Security",
            desc: "Ensuring safety with surveillance cameras & professional guards."
        },
        {
            id: 5,
            icon: <FaWifi className="text-white text-2xl" />,
            title: "High-Speed Internet",
            desc: "Enjoy uninterrupted connectivity with fast WiFi."
        },
        {
            id: 6,
            icon: <FaLeaf className="text-white text-2xl" />,
            title: "Green Parks",
            desc: "Eco-friendly landscapes and peaceful greenery all around."
        }
    ];


    return (
        <>
            {/* hero section start */}
            <section className="bg-white py-16 px-6 pt-24 mt-16 lg:px-20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                    {/* LEFT SIDE - Text + Form */}
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: false, amount: 0.3 }}
                            className="text-3xl md:text-5xl font-bold text-gray-900 leading-snug mb-6">
                            Discover your <br />
                            Perfect Property <span className="text-orange-600">for your Future</span>
                        </motion.h1>
                        <p className="text-gray-600 text-sm md:text-base mb-8">
                            Finding a place to live can be a difficult task, therefore we have done our
                            best to simplify it. Our properties are at best location and masterpiece
                            for every client with lasting value.
                        </p>

                        {/* Search Form */}
                        <div className="bg-white shadow-md rounded-lg p-4 flex flex-col md:flex-row md:items-center gap-4 border">

                            {/* Location */}
                            <div className="flex items-center border border-gray-200 rounded-md px-3 py-2 flex-1">

                                <input type="text" placeholder='jaipur Rajasthan' className='text-orange-600 text-sm px-1 focus:outline-none' />

                            </div>

                            {/* Date */}
                            <div className="flex items-center border border-gray-200 rounded-md px-3 py-2 flex-1">
                                <FaCalendarAlt className="text-orange-600 mr-2" />
                                <span className="text-gray-700 text-sm">12-02-2023</span>
                            </div>

                            {/* Button */}
                            <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-2 rounded-md transition">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* RIGHT SIDE - Image + Play Button */}
                    <div className="relative flex justify-center lg:justify-end">
                        {/* Main Image */}
                        <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-gray-200">
                            <img
                                src={cityIMG}
                                alt="Property"
                                className="w-full h-80 object-cover lg:w-[400px] lg:h-[320px]"
                            />
                        </div>

                        {/* Play Button Overlay */}
                        <div className="absolute -top-6 animate animate-bounce -left-6 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2 cursor-pointer hover:scale-105 transition">
                            <FaPlay className="text-orange-600" />
                            <span className="text-sm font-semibold text-gray-700">Watch Video</span>
                        </div>
                    </div>
                </div>
            </section>
            {/* hero section end */}
            {/* why choose strart */}
            <section className="bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto  lg:px-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat) => (
                        <div key={stat.id} className="flex flex-col items-center">
                            {stat.icon}
                            <h3 className="text-2xl font-bold text-gray-900 mt-3">{stat.number}</h3>
                            <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>
            {/* why choose end */}
            {/* facility section start  */}
            <section className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left content */}
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Premium <span className="text-orange-600">Facilities</span> For You
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Discover world-class amenities that redefine comfortable living. Our facilities are designed to meet your lifestyle needs and provide ultimate convenience.
                        </p>
                        <button className="px-6 py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition">
                            Explore More
                        </button>
                    </div>

                    {/* Right side facilities */}
                    <div className="relative">
                        <div className="space-y-6">
                            {facilities.map((facility) => (
                                <div
                                    key={facility.id}
                                    className="flex items-start gap-4 bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition"
                                >
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-600 flex-shrink-0">
                                        {facility.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">{facility.title}</h3>
                                        <p className="text-sm text-gray-600">{facility.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
            {/* facility section ens */}
            {/* infinite slider  */}
            <InfiniteSlider />
        </>
    )
}
