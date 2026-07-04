import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditCrop() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    cropName: "",
    season: "",
    quantity: "",
    price: "",
  });

  useEffect(() => {
    fetchCrop();
  }, [id]);

  const fetchCrop = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/crops/${id}`);

      setFormData({
        cropName: res.data.crop.cropName,
        season: res.data.crop.season,
        quantity: res.data.crop.quantity,
        price: res.data.crop.price,
      });
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load crop");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.put(`/crops/${id}`, formData);

      alert("Crop Updated Successfully");

      navigate("/crops");
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-green-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-[450px]"
      >
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
          ✏️ Edit Crop
        </h1>

        <input
          type="text"
          name="cropName"
          placeholder="Crop Name"
          value={formData.cropName}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="text"
          name="season"
          placeholder="Season"
          value={formData.season}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-6"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-700 text-white p-3 rounded hover:bg-green-800 disabled:bg-gray-400"
        >
          {loading ? "Updating..." : "Update Crop"}
        </button>
      </form>
    </div>
  );
}

export default EditCrop;