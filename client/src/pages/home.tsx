import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setLocation("/landing");
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <img
                src="https://lbcexpress.vercel.app/lbc-logo.png"
                alt="LBC Express"
                className="h-24 w-auto"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Fast, Reliable Shipping
            </h1>
            <p className="text-xl md:text-2xl text-red-100 mb-8 max-w-3xl mx-auto">
              Your trusted partner for domestic and international shipping services across the Philippines and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold text-lg hover:bg-red-50 transition-colors">
                Track Package
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-colors">
                Send Package
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Services Preview */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive logistics solutions tailored to meet your shipping needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-red-50 hover:bg-red-100 transition-colors">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📦</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Express Delivery</h3>
              <p className="text-gray-600">Same-day and next-day delivery options for urgent shipments</p>
            </div>

            <div className="text-center p-6 rounded-lg bg-red-50 hover:bg-red-100 transition-colors">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">International Shipping</h3>
              <p className="text-gray-600">Worldwide delivery with customs clearance assistance</p>
            </div>

            <div className="text-center p-6 rounded-lg bg-red-50 hover:bg-red-100 transition-colors">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-time Tracking</h3>
              <p className="text-gray-600">Track your packages every step of the way</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <img
              src="/lbc-logo.png"
              alt="LBC Express"
              className="h-12 w-auto mb-6 opacity-90"
            />
            <div className="text-center">
              <p className="text-lg font-semibold mb-2">LBC Express</p>
              <p className="text-gray-400 mb-6">Shipping & Logistics Solutions</p>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <span>© 2024 LBC Express</span>
                <span>•</span>
                <span>Privacy Policy</span>
                <span>•</span>
                <span>Terms of Service</span>
                <span>•</span>
                <span>Contact Us</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}