import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard" },
    { path: "/orders", label: "Orders" },
    { path: "/tracking", label: "Track Package" },
    { path: "/services", label: "Services" },
    { path: "/reports", label: "Reports" },
  ];

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg" data-testid="main-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-white rounded-lg p-2">
              <span className="text-primary font-bold text-xl" data-testid="logo-text">LBC</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-semibold" data-testid="app-title">Express Management</h1>
              <p className="text-xs opacity-90" data-testid="app-subtitle">Shipping & Logistics System</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <button
                  className={`hover:bg-red-700 px-3 py-2 rounded-md transition-colors duration-200 font-medium ${
                    location === item.path ? 'bg-red-700' : ''
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
                >
                  {item.label}
                </button>
              </Link>
            ))}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button 
                className="flex items-center space-x-2 hover:bg-red-700 px-3 py-2 rounded-md transition-colors duration-200"
                data-testid="user-menu-button"
              >
                <div className="w-8 h-8 bg-red-700 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium">AD</span>
                </div>
                <span className="hidden sm:block text-sm font-medium">Admin User</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
