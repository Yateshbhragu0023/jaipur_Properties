import React from 'react'
import { FaMapMarkerAlt } from "react-icons/fa";
import p1 from "../../assets/Img/project1.webp"
import p2 from "../../assets/Img/project2.webp"
import p3 from "../../assets/Img/project3.webp"
import p4 from "../../assets/Img/project4.webp"

export default function Project() {

    const projects = [
        {
            id: 1,
            title: "Luxury Villa",
            location: "Ahmedabad, India",
            image: p1,
            tag: "Premium"
        },
        {
            id: 2,
            title: "Skyline Apartments",
            location: "Mumbai, India",
            image: p2,
            tag: "Modern"
        },
        {
            id: 3,
            title: "Eco-Friendly Homes",
            location: "Pune, India",
            image: p3,
            tag: "Green Living"
        },
        {
            id: 4,
            title: "Beachside Resort",
            location: "Goa, India",
            image: p4,
            tag: "Luxury"
        }
    ];

    return (
        <> 
            <section className="bg-gray-50 py-16" id='project'>
                <div className="max-w-7xl mx-auto px-6 lg:px-20">
                    {/* Section Title */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                            Our <span className="text-orange-600">Projects</span>
                        </h2>
                        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                            Explore our latest real estate projects built with excellence,
                            innovation and customer satisfaction in mind.
                        </p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
                            >
                                {/* Project Image */}
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition"></div>

                                {/* Tag */}
                                <span className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                                    {project.tag}
                                </span>

                                {/* Project Details */}
                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                    <h3 className="text-lg font-semibold">{project.title}</h3>
                                    <p className="flex items-center text-sm mt-1">
                                        <FaMapMarkerAlt className="mr-2 text-orange-400" />
                                        {project.location}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Explore More Button */}
                    <div className="text-center mt-12">
                        <button className="px-6 py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition">
                            View All Projects
                        </button>
                    </div>
                </div>
            </section>
        </>
    )
}
