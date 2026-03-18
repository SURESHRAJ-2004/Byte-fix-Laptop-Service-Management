import { FiTool, FiMail, FiPhone, FiMapPin, FiGithub } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <FiTool className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-200 bg-clip-text text-transparent">
                ByteFix
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional laptop repair and maintenance services. Trusted by thousands of customers.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/book-service', label: 'Book Service' },
                { to: '/my-services', label: 'My Requests' },
                { to: '/login', label: 'Login' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <FiMail className="text-primary-400 flex-shrink-0" /> support@bytefix.com
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <FiPhone className="text-primary-400 flex-shrink-0" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <FiMapPin className="text-primary-400 flex-shrink-0" /> 123 Tech Street, Bengaluru
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} ByteFix. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
