
export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Full Banner Hero Section */}
      <div 
        className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/lbc-logo.png')`,
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 to-red-600/80"></div>
        
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="flex justify-center mb-8">
            <img 
              src="/lbc-logo.png" 
              alt="LBC Express" 
              className="h-32 w-auto md:h-40 drop-shadow-2xl"
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            LBC Express
          </h1>
          
          <p className="text-xl md:text-3xl lg:text-4xl font-light mb-8 leading-relaxed">
            Your Trusted Partner in Shipping & Logistics
          </p>
          
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Fast, reliable, and secure delivery services across the Philippines and worldwide. 
            Experience excellence in every shipment.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="bg-white text-red-600 px-10 py-4 rounded-lg font-bold text-xl hover:bg-red-50 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Track Your Package
            </button>
            <button className="border-3 border-white text-white px-10 py-4 rounded-lg font-bold text-xl hover:bg-white hover:text-red-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Send a Package
            </button>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-lg">Years of Excellence</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold mb-2">1000+</div>
              <div className="text-lg">Branches Nationwide</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-lg">Customer Support</div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </div>
      
      {/* Additional content sections can be added here */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Why Choose LBC Express?
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-8">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">🚚</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Fast Delivery</h3>
              <p className="text-gray-600 text-lg">Quick and efficient delivery services to get your packages where they need to be.</p>
            </div>
            <div className="p-8">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">🔒</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Secure Handling</h3>
              <p className="text-gray-600 text-lg">Your packages are handled with the utmost care and security throughout the journey.</p>
            </div>
            <div className="p-8">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-3xl">📍</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Real-time Tracking</h3>
              <p className="text-gray-600 text-lg">Stay updated with real-time tracking information for complete peace of mind.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
