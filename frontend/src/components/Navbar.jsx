import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiTool, FiLogOut, FiUser, FiPackage } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = user
    ? [
        { to: '/book-service', label: 'Book Service', icon: <FiTool /> },
        { to: '/my-services', label: 'My Requests', icon: <FiPackage /> },
      ]
    : [
        { to: '/login', label: 'Login' },
        { to: '/register', label: 'Register' },
      ];

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <FiTool className="text-white text-sm" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-200 bg-clip-text text-transparent">
              ByteFix
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-4">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="flex items-center gap-1.5 text-gray-300 hover:text-primary-400 transition-colors text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-white/5">
                {l.icon} {l.label}
              </Link>
            ))}
            {user && (
              <div className="flex items-center gap-3 ml-2 pl-4 border-l border-white/10">
                <span className="text-sm text-gray-400 flex items-center gap-1.5">
                  <FiUser className="text-primary-400" /> {user.name}
                </span>
                <button onClick={handleLogout} className="flex items-center gap-1.5 text-gray-400 hover:text-red-400 transition-colors text-sm">
                  <FiLogOut /> Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-gray-300 hover:text-white" onClick={() => setOpen(!open)}>
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 px-4 py-3 space-y-2"
          >
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-gray-300 hover:text-primary-400 py-2 px-3 rounded-lg hover:bg-white/5 transition-colors text-sm">
                {l.icon} {l.label}
              </Link>
            ))}
            {user && (
              <button onClick={() => { handleLogout(); setOpen(false); }}
                className="flex items-center gap-2 text-red-400 py-2 px-3 rounded-lg hover:bg-white/5 transition-colors text-sm w-full">
                <FiLogOut /> Logout
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
