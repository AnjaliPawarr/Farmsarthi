import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-green-50">

      {/* Hero Section */}
      <div
        className="relative h-[90vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://wallpaperaccess.com/full/1164209.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative flex flex-col justify-center items-center h-full text-center text-white px-6">

          <h1 className="text-6xl font-bold mb-6">
            🌾 Welcome to FarmSarthi
          </h1>

          <p className="text-2xl max-w-3xl mb-8">
            Smart Farming Management System that helps farmers manage
            crops, monitor weather, and track market prices.
          </p>

          <Link to="/register">
            <button className="bg-green-600 hover:bg-green-700 px-10 py-4 rounded-xl text-xl font-semibold shadow-lg transition duration-300">
              Get Started
            </button>
          </Link>

        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto py-20 px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          Why Choose FarmSarthi?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <div className="text-6xl mb-5">👨‍🌾</div>

            <h3 className="text-2xl font-bold text-green-700">
              Farmer Management
            </h3>

            <p className="mt-4 text-gray-600">
              Register and manage farmers efficiently with an easy-to-use dashboard.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <div className="text-6xl mb-5">🌱</div>

            <h3 className="text-2xl font-bold text-green-700">
              Crop Management
            </h3>

            <p className="mt-4 text-gray-600">
              Add, update, and monitor crop details along with images and harvest information.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <div className="text-6xl mb-5">🌦</div>

            <h3 className="text-2xl font-bold text-green-700">
              Weather & Market
            </h3>

            <p className="mt-4 text-gray-600">
              Get live weather forecasts and market prices to make informed farming decisions.
            </p>

          </div>

        </div>

      </div>

      {/* About Section */}
      <div className="bg-green-700 text-white py-20">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-6">
            Empowering Farmers with Technology
          </h2>

          <p className="text-xl leading-8 max-w-4xl mx-auto">
            FarmSarthi is a smart agriculture platform designed to help farmers
            manage crops, monitor weather conditions, and stay updated with
            market prices. Our goal is to simplify farming through technology.
          </p>

        </div>

      </div>

      {/* Statistics */}
      <div className="max-w-7xl mx-auto py-20 px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-5xl font-bold text-green-700">500+</h3>
            <p className="mt-3 text-gray-600">Farmers</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-5xl font-bold text-green-700">1000+</h3>
            <p className="mt-3 text-gray-600">Crops</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-5xl font-bold text-green-700">24×7</h3>
            <p className="mt-3 text-gray-600">Weather Updates</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-5xl font-bold text-green-700">100%</h3>
            <p className="mt-3 text-gray-600">Secure Platform</p>
          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-8">

        <div className="text-center">

          <h2 className="text-3xl font-bold">
            🌾 FarmSarthi
          </h2>

          <p className="mt-3">
            Smart Farming Management System
          </p>

          <p className="mt-4 text-green-200">
            © 2026 FarmSarthi | Made with ❤️ by Anjali Pawar
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;