import React from 'react';
import Logo from '../assets/Logo/mart_logo-removebg-preview.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200 py-16">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Logo + Description */}
        <div>
          <div className="flex items-center space-x-2">
            <img src={Logo} alt="Shop Logo" className="h-10 w-10 object-contain" />
            <p className="text-2xl font-extrabold">
              <span className="text-green-700">Fresh</span>
              <span className="text-orange-500"> Mart</span>
            </p>
          </div>
          <p className="text-gray-500 mt-4 leading-relaxed max-w-[350px]">
            Your trusted source for quality groceries, fresh produce, and everyday essentials.
          </p>
          <p className="text-gray-400 mt-6 text-sm">
            2025 &copy; All Rights Reserved
          </p>
        </div>

        {/* Company Links */}
        <ul className="[&>*]:mt-3">
          <li className="font-semibold text-lg text-gray-800">Company</li>
          <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">About</a></li>
          <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">FAQ's</a></li>
        </ul>

        {/* Support Links */}
        <ul className="[&>*]:mt-3">
          <li className="font-semibold text-lg text-gray-800">Support</li>
          <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">Support Center</a></li>
          <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">Feedback</a></li>
          <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">Contact</a></li>
        </ul>

        {/* Stay Connected */}
        <div>
          <h5 className="font-semibold text-lg text-gray-800">Stay Connected</h5>
          <p className="mt-4 text-gray-500 leading-relaxed">
            Questions or feedback? <br /> We’d love to hear from you.
          </p>

          <div className="flex mt-5 bg-white rounded-lg shadow-lg overflow-hidden ">
            <input
              type="email"
              name="email"
              placeholder="email123@mail.com"
              autoComplete="off"
              className="flex-1 px-4 py-3 outline-none text-green-600 font-medium"
            />
            <button className="bg-orange-500 hover:bg-orange-600 transition-colors p-2 lg:flex-1 ">
              <FontAwesomeIcon icon={faArrowUpFromBracket} className="text-white text-lg" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
