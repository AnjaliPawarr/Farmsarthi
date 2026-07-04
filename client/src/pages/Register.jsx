import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Farmer",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await API.post("/auth/register", {
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      alert(res.data.message);

      setFormData({
        name: "",
        mobile: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "Farmer",
      });

      navigate("/login");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        error.message ||
        "Registration Failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 to-green-200 flex justify-center items-center p-6">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md"
      >

        <h1 className="text-4xl font-bold text-center text-green-700 mb-2">
          🌾 Create Account
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Join FarmSarthi Today
        </p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border-2 border-green-200 rounded-xl p-4 mb-4 focus:outline-none focus:border-green-700"
          required
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          className="w-full border-2 border-green-200 rounded-xl p-4 mb-4 focus:outline-none focus:border-green-700"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email (Optional)"
          value={formData.email}
          onChange={handleChange}
          className="w-full border-2 border-green-200 rounded-xl p-4 mb-4 focus:outline-none focus:border-green-700"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border-2 border-green-200 rounded-xl p-4 mb-4 focus:outline-none focus:border-green-700"
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="w-full border-2 border-green-200 rounded-xl p-4 mb-4 focus:outline-none focus:border-green-700"
          required
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border-2 border-green-200 rounded-xl p-4 mb-6 focus:outline-none focus:border-green-700"
        >
          <option value="Farmer">Farmer</option>
          <option value="Buyer">Buyer</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl text-lg font-semibold transition"
        >
          {loading ? "Registering..." : "Create Account"}
        </button>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-green-700 font-bold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </form>
    </div>
  );
}

export default Register;