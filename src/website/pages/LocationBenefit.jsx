import React from 'react'
import { FaSchool, FaHospital, FaBusAlt, FaShoppingBag, FaUtensils, FaTree} from "react-icons/fa";

export default function LocationBenefit() {

    const benefits = [
        {
            id: 1,
            icon: <FaSchool className="text-3xl text-orange-600" />,
            title: "Near Schools",
            desc: "Top-rated schools and educational institutions are just a few minutes away."
        },
        {
            id: 2,
            icon: <FaHospital className="text-3xl text-orange-600" />,
            title: "Close to Hospitals",
            desc: "World-class hospitals and medical facilities within quick reach."
        },
        {
            id: 3,
            icon: <FaBusAlt className="text-3xl text-orange-600" />,
            title: "Metro & Bus Access",
            desc: "Easily accessible public transport including metro and bus stations."
        },
        {
            id: 4,
            icon: <FaShoppingBag className="text-3xl text-orange-600" />,
            title: "Markets & Malls",
            desc: "Shopping centers, malls, and local markets nearby for all your needs."
        },
        {
            id: 5,
            icon: <FaUtensils className="text-3xl text-orange-600" />,
            title: "Restaurants Nearby",
            desc: "Fine dining and casual restaurants within walking distance."
        },
        {
            id: 6,
            icon: <FaTree className="text-3xl text-orange-600" />,
            title: "Green Spaces",
            desc: "Parks and recreational areas for a healthy and peaceful lifestyle."
        }
    ];

    return (
        <>
            <section className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-20">
                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                            Location <span className="text-orange-600">Benefits</span>
                        </h2>
                        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                            Enjoy the convenience of living in a prime area with easy access to
                            schools, hospitals, shopping, dining, and transportation.
                        </p>
                    </div>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((item) => (
                            <div
                                key={item.id}
                                className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
                            >
                                <div className="flex items-center justify-center w-14 h-14 bg-orange-100 rounded-full mb-4">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
