import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiSearch,
  FiHeart,
  FiUser,
  FiLogOut,
  FiSettings,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import logo from '../assets/images/logo.png';

const Navbar = ({ isAdmin, setIsAdmin }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const baseButton =
    'flex items-center gap-2 px-4 py-2 border-2 border-white rounded-full text-blue-900 hover:bg-white/30 transition-all font-semibold';

  const handleLogout = () => {
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <nav className="shadow-md">
      <div className="bg-blue-200 mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo & Title */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img
            src={logo}
            alt="PetRescue Logo"
            className="h-10 w-10 object-contain"
          />
          <h1 className="text-2xl font-bold text-blue-900">PetGuard</h1>
        </div>

        {/* Hamburger Button for Mobile */}
        <button
          className="md:hidden text-blue-900 text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-4 text-black items-center">
          <button
            onClick={() => navigate('/')}
            className={baseButton}
          >
            <FiHome />
            Home
          </button>

          <button
            onClick={() => navigate('/browse')}
            className={baseButton}
          >
            <FiSearch />
            Browse Pets
          </button>

          <button
            onClick={() => navigate('/rescue')}
            className={baseButton}
          >
            <FiHeart />
            Rescue Pets
          </button>

          {isAdmin ? (
            <>
              <button
                onClick={() => navigate('/admin')}
                className={baseButton}
              >
                <FiSettings />
                Admin Panel
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition font-semibold"
              >
                <FiLogOut />
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className={baseButton}
            >
              <FiUser />
              Login
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-blue-100 px-4 pb-4 space-y-3">
          <button onClick={() => navigate('/')} className={baseButton}>
            <FiHome />
            Home
          </button>

          <button onClick={() => navigate('/browse')} className={baseButton}>
            <FiSearch />
            Browse Pets
          </button>

          <button onClick={() => navigate('/rescue')} className={baseButton}>
            <FiHeart />
            Rescue Pets
          </button>

          {isAdmin ? (
            <>
              <button onClick={() => navigate('/admin')} className={baseButton}>
                <FiSettings />
                Admin Panel
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition font-semibold"
              >
                <FiLogOut />
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => navigate('/login')} className={baseButton}>
              <FiUser />
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
