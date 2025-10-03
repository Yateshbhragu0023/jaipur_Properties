import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaChevronUp, FaYoutube } from "react-icons/fa";
import logo from "../../assets/Img/logo.png"


export default function Footer() {
  return (
    <>

      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Logo & About */}
          <div>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">
              <img src={logo} alt="" />
            </h2>
            <p className="text-gray-600 text-sm">
              Helping you find the perfect property with trusted agents and modern solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-orange-600">Home</a></li>
              <li><a href="#" className="hover:text-orange-600">Properties</a></li>
              <li><a href="#" className="hover:text-orange-600">Agents</a></li>
              <li><a href="#" className="hover:text-orange-600">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-orange-600">Buy Property</a></li>
              <li><a href="#" className="hover:text-orange-600">Sell Property</a></li>
              <li><a href="#" className="hover:text-orange-600">Rent Property</a></li>
              <li><a href="#" className="hover:text-orange-600">Consultation</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Us</h3>
            <p className="text-sm text-gray-600 mb-2">📍 Sodala jaipur, Jaipur</p>
            <p className="text-sm text-gray-600 mb-2">📞 +91 78789 78525</p>
            <p className="text-sm text-gray-600 mb-4">📧 help@jaipurpropertys.com</p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61575689010022" target='_blank' className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition">
                <FaFacebookF />
              </a>
              <a href="https://youtube.com/@jaipurpropertys?si=rKMzzXx2yZJgxWnW" target='_blank' className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition">
                <FaYoutube />
              </a>
              <a href="https://www.instagram.com/jaipur.propertys?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D" target='_blank' className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition">
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/company/jaipur-propertys/?viewAsMember=true" target='_blank' className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 text-center py-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} RealEstatePro. All rights reserved.
          </p>
          <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className='z-[999] fixed md:bottom-5 sm:bottom-4 bottom-2 md:right-10 sm:right-4 right-2 bg-orange-500 md:p-4 sm:p-3 p-2 text-white text-xl rounded-full' >
            <FaChevronUp />
          </div>
        </div>
      </footer>
    </>
  )
}
