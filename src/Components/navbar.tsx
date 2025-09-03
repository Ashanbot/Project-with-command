import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Navigation items data - easily customizable
  const navItems = [
    { id: 1, label: "Home", href: "#", className: "text-gray-900 hover:text-blue-600" },
    { id: 2, label: "About us", href: "#", className: "text-gray-900 hover:text-blue-600" },
    { id: 3, label: "Services", href: "#", className: "text-gray-900 hover:text-blue-600" },
    { 
      id: 4, 
      label: "Contact us", 
      href: "#", 
      className: "text-white bg-blue-400 hover:bg-blue-600 px-3 py-1 rounded-md text-sm" 
    },
  ];

  return (
    <nav className="bg-white shadow-2xl w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left: Logo */}
          <div className="absolute left-5 top-4">
            <a href="/" className="text-xl font-bold text-blue-600">
              LOGO
            </a>
          </div>

          {/* Desktop Menu - Using loop for menu items */}
          <div className="md:flex items-center space-x-14 absolute right-5 top-4 text-sm">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={item.className}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;