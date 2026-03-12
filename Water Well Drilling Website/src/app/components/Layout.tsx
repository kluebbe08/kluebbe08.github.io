import { Outlet, Link } from "react-router";
import logo from 'figma:asset/ee9d90395c86ffcd6aab27ad61d64630a26ed724.png';

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#0f0f0f]/95 backdrop-blur-sm z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="DMC WELL LLC" className="h-28 -mt-2 -mb-3" />
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-[#1e40af] transition-colors">Home</Link>
            <Link to="/about" className="hover:text-[#1e40af] transition-colors">About</Link>
            <Link to="/services" className="hover:text-[#1e40af] transition-colors">Services</Link>
            <Link to="/projects" className="hover:text-[#1e40af] transition-colors">Projects</Link>
            <Link to="/contact" className="hover:text-[#1e40af] transition-colors">Contact</Link>
          </nav>
          <button className="bg-[#1e40af] hover:bg-[#1d4ed8] px-6 py-2 rounded-md transition-colors">
            Get Quote
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-black/50 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-white">DMC WELL LLC</span>
              </div>
              <p className="text-gray-400 text-sm">
                Professional water well drilling services since 1996
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Well Drilling</li>
                <li>Pump Installation</li>
                <li>Well Maintenance</li>
                <li>Water Testing</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>About Us</li>
                <li>Our Team</li>
                <li>Certifications</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Phone: (555) 123-4567</li>
                <li>Email: info@dmcwellllc.com</li>
                <li>Available 24/7</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 DMC WELL LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}