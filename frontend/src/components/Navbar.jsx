import React, { useContext, useState } from "react";
import {assets} from '../assets/assets'
import {Link, Links} from 'react-router-dom'
import {AppContext} from '../context/AppContext'
import {toast} from 'react-hot-toast'





const Navbar = () => {
    const [showDropdown, setShowDropdown] = useState(false);
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Hotels', path: '/hotels' },
        { name: 'Rooms', path: '/rooms' },
        { name: 'About', path: '/about' },
    ];

    const { navigate, user, setUser, axios } = useContext(AppContext)

    const [isMenuOpen, setIsMenuOpen] = useState(false);

     const Logout = async(e) => {
         try {
          e.preventDefault()
          const { data } = await axios.get('/api/user/logout')
          if(data.success){
            toast.success(data.message)
            setUser(false)
            navigate('/')
          }
          
         } catch (error) {
          toast.error(error.message)
         }
        }

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#ff6347] px-4 py-3 md:px-8 lg:px-16 xl:px-24 flex items-center justify-between shadow-md transition-all duration-500">
            {/* Logo */}
            <Link to={'/'} className="flex items-center gap-2">
                <img src={assets.logo} alt="logo" className="h-9" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6 lg:gap-10">
                {navLinks.map((link, i) => (
                    <Link
                        key={i}
                        to={link.path}
                        className="relative group text-white text-sm font-medium"
                    >
                        {link.name}
                        <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-white group-hover:w-full transition-all duration-300" />
                    </Link>
                ))}
                <button onClick={()=>navigate('/owner')} className="border border-white text-white px-4 py-1 rounded-full text-sm hover:bg-white hover:text-indigo-500 transition-all">
                    Owner
                </button>
            </div>

            {/* Desktop Right */}
            <div className="hidden md:flex items-center gap-4">
               
                
                    {user ? (
                        <div className="relative group inline-block">
  <img
    src={assets.profile_icon}
    alt="Profile"
    className="w-12 h-12 rounded-full cursor-pointer"
  />

  <div className="absolute mt-2 right-0 w-44 bg-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition duration-300 z-50">
    <ul className="py-2">
      <li>
        <Link
          to="/my-bookings"
          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          My Bookings
        </Link>
      </li>
      <li>
        <button
          onClick={Logout} // Replace with your logout function
          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Logout
        </button>
      </li>
    </ul>
  </div>
</div>

                    ) : (
                        <button onClick={()=>navigate('/login')} className="ml-4 bg-white text-indigo-600 px-6 py-2 rounded-full text-sm font-semibold  transition-all duration-300 hover:bg-primary hover:text-white">
                    Login
                </button>
                    ) }
                
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
                <svg
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="h-6 w-6 text-white cursor-pointer"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
            </div>

            {/* Mobile Menu */}
            <div className={`fixed top-0 left-0 w-full h-screen bg-white flex flex-col md:hidden items-center justify-center gap-6 text-gray-800 text-lg font-medium transition-transform duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <button
                    className="absolute top-5 right-5 text-gray-800 hover:text-red-500 transition"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {navLinks.map((link, i) => (
                    <Link
                        key={i}
                        to={link.path}
                        className="hover:text-indigo-500 transition"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {link.name}
                    </Link>
                ))}

                <button className="border px-4 py-1 rounded-full text-sm text-gray-700 hover:bg-gray-100 transition">
                    Owner
                </button>

                

{user ? (
  <div className="relative inline-block">
    <img
      src={assets.profile_icon}
      alt="Profile"
      className="w-12 h-12 rounded-full cursor-pointer"
      onClick={() => setShowDropdown(prev => !prev)}
    />

    {showDropdown && (
      <div className="absolute mt-2 right-0 w-44 bg-white rounded-md shadow-lg z-50">
        <ul className="py-2">
          <li>
            <Link
              to="/my-bookings"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              onClick={() => setShowDropdown(false)}
            >
              My Bookings
            </Link>
          </li>
          <li>
            <button
              onClick={Logout}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    )}
  </div>
) : (
  <button
    onClick={() => navigate('/login')}
    className="ml-4 bg-white text-indigo-600 px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-primary hover:text-white"
  >
    Login
  </button>
)}

            </div>
        </nav>
    );
};

export default Navbar;
