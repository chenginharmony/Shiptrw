import { useState } from "react";
import { Link } from "wouter";
import { Search, MapPin, Package, Clock, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Landing() {
  const [trackingNumber, setTrackingNumber] = useState("");

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      window.location.href = `/tracking?number=${trackingNumber.trim()}`;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Top Navigation Bar */}
      <div className="bg-red-600 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>Choose another country to see updates and services specific to your location.</span>
            <select className="bg-yellow-400 text-black px-2 py-1 rounded text-xs">
              <option>United States</option>
              <option>Philippines</option>
            </select>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <a href="#" className="hover:underline">Send Money</a>
            <a href="#" className="hover:underline">Branches</a>
            <a href="#" className="hover:underline">Book a Pick Up</a>
            <a href="#" className="hover:underline">Rates</a>
            <a href="#" className="hover:underline">Contact Us</a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/landing">
              <div className="flex items-center space-x-3 cursor-pointer">
                <img 
                  src="https://lbcexpress.vercel.app/lbc-logo.png" 
                  alt="LBC Express" 
                  className="h-12 w-auto"
                />
              </div>
            </Link>

            {/* Navigation Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium">
                  <span>SoShop</span>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium">
                  <span>Remittances</span>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium">
                  <span>Shipping Services</span>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium">
                  <span>Business Solutions</span>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium">
                  <span>Promos</span>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium">
                  <span>Be a partner</span>
                </button>
              </div>
              <div className="relative group">
                <Link href="/tracking" className="flex items-center space-x-1 text-gray-700 hover:text-red-600 font-medium">
                  <span>Tracking</span>
                </Link>
              </div>
            </div>

            {/* Admin Login */}
            <Link href="/admin/login">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Admin Login
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Tracking Search Bar */}
      <div className="bg-yellow-400 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleTrackSubmit} className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
              <Input
                type="text"
                placeholder="Track Your Parcel or Search lbcexpress.com"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="pl-10 py-2 border-0 focus:ring-2 focus:ring-red-500"
              />
            </div>
            <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-6">
              Track
            </Button>
          </form>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-50 to-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-red-600 leading-tight">
                Elevate your business with LBC SoShop!
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Grow your online business with our comprehensive e-commerce solutions. 
                From logistics to payment processing, we've got you covered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg">
                  Get Started Today
                </Button>
                <Button size="lg" variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 px-8 py-4 text-lg">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <img 
                  src="https://lbcexpress.vercel.app/lbc-logo.png" 
                  alt="LBC Express Business Solutions" 
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive logistics and shipping solutions for individuals and businesses
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:bg-red-50 rounded-xl p-6 transition-colors">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Express Delivery</h3>
              <p className="text-gray-600">Fast and reliable door-to-door delivery services nationwide</p>
            </div>

            <div className="text-center group hover:bg-red-50 rounded-xl p-6 transition-colors">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">International Shipping</h3>
              <p className="text-gray-600">Worldwide delivery with customs clearance assistance</p>
            </div>

            <div className="text-center group hover:bg-red-50 rounded-xl p-6 transition-colors">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Same Day Delivery</h3>
              <p className="text-gray-600">Ultra-fast delivery for urgent shipments within Metro Manila</p>
            </div>

            <div className="text-center group hover:bg-red-50 rounded-xl p-6 transition-colors">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Cargo & Freight</h3>
              <p className="text-gray-600">Heavy cargo and freight solutions for businesses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold">60+</div>
              <div className="text-red-100">Years of Excellence</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">7,000+</div>
              <div className="text-red-100">Service Points</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">30+</div>
              <div className="text-red-100">Countries Served</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">24/7</div>
              <div className="text-red-100">Customer Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose LBC Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose LBC Express?
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by millions of Filipinos worldwide
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-12 h-12 text-gray-900" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Trusted Experience</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Over 60 years of experience in logistics and shipping, trusted by millions of customers worldwide.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-12 h-12 text-gray-900" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Extensive Network</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Comprehensive network of branches and service points across the Philippines and internationally.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-12 h-12 text-gray-900" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Secure & Reliable</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Advanced tracking technology and secure handling ensure your packages arrive safely and on time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="space-y-6">
              <img 
                src="https://lbcexpress.vercel.app/lbc-logo.png" 
                alt="LBC Express" 
                className="h-16 w-auto opacity-90"
              />
              <p className="text-gray-400 leading-relaxed">
                The Philippines' most trusted logistics and shipping company, connecting Filipinos worldwide.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">f</span>
                </div>
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">t</span>
                </div>
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">i</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Express Delivery</a></li>
                <li><a href="#" className="hover:text-white transition-colors">International Shipping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cargo & Freight</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Money Remittance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">E-commerce Solutions</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Support</h4>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="/tracking" className="hover:text-white transition-colors">Track Package</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Branch Locator</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Customer Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Rates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About LBC</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News & Updates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Corporate Social Responsibility</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                © 2024 LBC Express, Inc. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}