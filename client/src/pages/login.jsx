import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    login: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert(res.data.message);

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Login Failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 via-green-50 to-white flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full min-h-[650px] grid grid-cols-1 md:grid-cols-2">

        {/* Left Side */}

        <div className="hidden md:flex relative">

          <img
            src="https://wallpaperaccess.com/full/1164209.jpg"
            alt="Farm"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">

            <h1 className="text-6xl font-bold text-white mb-4">
              🌾 FarmSarthi
            </h1>

            <p className="text-2xl text-white text-center px-10">
              Smart Farming Management System
            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex items-center justify-center p-10">

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md"
          >

            <h2 className="text-4xl font-bold text-green-700 mb-2">
              Welcome Back 👋
            </h2>

            <p className="text-gray-500 mb-8">
              Login using Mobile Number or Email
            </p>

            <input
              type="text"
              name="login"
              placeholder="Enter Mobile Number or Email"
              value={formData.login}
              onChange={handleChange}
              className="w-full border-2 border-green-200 rounded-xl p-4 mb-5 focus:outline-none focus:border-green-700"
              required
            />

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border-2 border-green-200 rounded-xl p-4 pr-14 focus:outline-none focus:border-green-700"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-xl"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-8 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl py-4 text-lg font-semibold shadow-lg transition-all duration-300"
            >
              {loading ? "Logging In..." : "Login"}
            </button>

            <p className="text-center mt-8 text-gray-600">
              Don't have an account?

              <span
                onClick={() => navigate("/register")}
                className="text-green-700 font-bold cursor-pointer ml-2 hover:underline"
              >
                Register
              </span>

            </p>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;