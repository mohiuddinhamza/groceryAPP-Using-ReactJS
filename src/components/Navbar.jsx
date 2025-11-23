import React, { useState } from 'react';
import Logo from '../assets/Logo/mart_logo-removebg-preview.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { faMagnifyingGlass, faShoppingBag, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed top-0 right-0 left-0 z-50">
      <nav className="px-4 md:px-8 lg:px-16 py-3 flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Logo and Brand */}
        <div className="flex items-center space-x-2">
          <img src={Logo} alt="Shop Logo" className="h-8 w-8 object-contain" />
          <p className="text-xl font-bold">
            <span className="text-green-800">Fresh</span>
            <span className="text-orange-500"> Mart</span>
          </p>
        </div>

       

        {/* Navigation Links */}
        <ul
  className={`${menuOpen ? 'flex' : 'hidden'} flex-col md:flex-row flex space-y-4 md:space-y-0 md:space-x-6 absolute md:static top-16 left-0 w-full md:w-auto backdrop-blur-md md:backdrop-blur-none bg-gray-100/70 md:bg-white  px-4 py-6 md:py-0 transition-all duration-300 ease-in-out shadow-lg md:shadow-none z-40 `}
>
  {['Home', 'Products', 'About', 'Contact'].map((item) => (
    <li key={item}>
      <a
        href={`#${item.toLowerCase()}`}
        className="block text-green-900 font-semibold tracking-wide px-4 py-2 rounded-md hover:bg-gray-200 hover:text-orange-600 transition-all duration-300 ease-in-out"
      >
        {item}
      </a>
    </li>
  ))}
</ul>


        {/* Search Bar & Icons (hidden on small screens) */}
        <div className=" md:flex items-center space-x-4">
          <div className="hidden md:flex items-center p-2 border-2 border-orange-500 rounded-full">
            <input
              type="text"
              placeholder="Search..."
              autoComplete="off"
              className="focus:outline-none px-3 text-gray-500 w-32 lg:w-48"
            />
            <button className= {`bg-green-700 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center cursor-pointer`}>
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
          </div>
          <a href="#" className="text-orange-500 text-2xl">
            <FontAwesomeIcon icon={faHeart} />
          </a>
          <a href="#" className="text-orange-500 text-2xl">
            <FontAwesomeIcon icon={faShoppingBag} />
          </a>
        </div>

         {/* Hamburger Icon */}
        <button
          className="md:hidden text-green-800 text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>
      </nav>
    </header>
  );
}
