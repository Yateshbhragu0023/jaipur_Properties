import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function FeedbackSlider() {

    const feedbacks = [
        {
            id: 1,
            name: "Amit Sharma",
            role: "Home Buyer",
            feedback:
                "Buying my first home here was the best decision. The process was smooth and the location is just perfect.",
            img: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
            id: 2,
            name: "Priya Verma",
            role: "Investor",
            feedback:
                "The property options are excellent and the team guided me throughout. Highly professional service.",
            img: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
            id: 3,
            name: "Rohit Mehta",
            role: "Tenant",
            feedback:
                "Very reliable service. They helped me find a flat near metro at an affordable price. Totally satisfied!",
            img: "https://randomuser.me/api/portraits/men/50.jpg",
        },
         {
            id: 3,
            name: "Yatesh BHragu",
            role: "Businessman",
            feedback:
                "Very reliable service. They helped me find a flat near metro at an affordable price. Totally satisfied!",
            img: "https://randomuser.me/api/portraits/men/50.jpg",
        }
    ];

    return (
        <>
            <section className="bg-gray-50 py-16">
                <div className="max-w-6xl mx-auto px-6 lg:px-20 text-center">
                    {/* Heading */}
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-10">
                        What Our <span className="text-orange-600">Clients Say</span>
                    </h2>

                    {/* Slider */}
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={40}
                        slidesPerView={1}
                        loop={true}
                        autoplay={{ delay: 3500 }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="pb-12"
                    >
                        {feedbacks.map((review, index) => (
                            <SwiperSlide key={index}>
                                <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center h-full hover:shadow-lg transition">
                                    <img
                                        src={review.img}
                                        alt={review.name}
                                        className="w-20 h-20 rounded-full mb-4 border-4 border-orange-500 object-cover"
                                    />
                                    <p className="text-gray-600 text-sm italic mb-4">“{review.feedback}”</p>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-800">
                                            {review.name}
                                        </h3>
                                        <p className="text-sm text-orange-600">{review.role}</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </>
    )
}
