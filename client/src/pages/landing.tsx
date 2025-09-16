import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, MapPin, Package, Clock, Shield, Users, Star, CheckCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroBackground from "@assets/lbcboss-spot-d_1757991848854.jpg";

export default function Landing() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [, setLocation] = useLocation();

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      setLocation(`/tracking?number=${trackingNumber.trim()}`);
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
      <div 
        className="relative min-h-[600px] bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[600px] flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <div className="space-y-8 text-white">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Magpadala like a <span className="text-yellow-400">BOSS</span>
              </h1>
              <p className="text-xl leading-relaxed text-gray-100">
                Bulk Order Sulit Sending - Ang padalang pang-maramihan, para sa karamihan.
              </p>
              <div className="bg-white bg-opacity-90 p-6 rounded-lg text-gray-800">
                <h3 className="font-bold text-lg mb-3">Benefits:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-600 mr-2" />Up to 60% discount</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-600 mr-2" />Dedicated customer support</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-600 mr-2" />Nationwide coverage</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-600 mr-2" />Cash on delivery & pick-up</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-600 mr-2" />Access to LBC app and digital tools</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-600 mr-2" />Same-day pick-up</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-600 mr-2" />And many more!</li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/tracking">
                  <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg w-full sm:w-auto">
                    Get Started Today
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg w-full sm:w-auto">
                    Learn More
                  </Button>
                </Link>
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

      {/* Testimonials Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from satisfied customers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "LBC has been our go-to shipping partner for our online business. Their reliable service and affordable rates have helped us grow our customer base nationwide."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">M</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Maria Santos</p>
                  <p className="text-gray-600 text-sm">Online Store Owner</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Fast and secure international shipping. I regularly send packages to my family abroad and LBC never disappoints. Excellent tracking system too!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">J</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Juan dela Cruz</p>
                  <p className="text-gray-600 text-sm">OFW</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "The LBC Boss bulk shipping service has transformed our logistics operations. Significant cost savings and excellent customer support!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">A</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Ana Rodriguez</p>
                  <p className="text-gray-600 text-sm">Business Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-red-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Ship Like a Boss?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-3xl mx-auto">
            Join thousands of businesses and individuals who trust LBC for their shipping needs. 
            Get started today and experience the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tracking">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold w-full sm:w-auto">
                Start Shipping Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg font-semibold w-full sm:w-auto">
                Contact Sales
              </Button>
            </Link>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Truck className="w-12 h-12 text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Free Pickup</h3>
              <p className="text-red-100">Same-day pickup available in Metro Manila</p>
            </div>
            <div>
              <Shield className="w-12 h-12 text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Insured Packages</h3>
              <p className="text-red-100">Full insurance coverage for your peace of mind</p>
            </div>
            <div>
              <Clock className="w-12 h-12 text-white mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Real-time Tracking</h3>
              <p className="text-red-100">Track your packages 24/7 with our app</p>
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