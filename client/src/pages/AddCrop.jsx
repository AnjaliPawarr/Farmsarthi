import { useState } from "react";
import API from "../services/api";

function AddCrop() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    cropName: "",
    season: "",
    quantity: "",
    price: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("cropName", formData.cropName);
    data.append("season", formData.season);
    data.append("quantity", formData.quantity);
    data.append("price", formData.price);

    // ✅ Farmer Id add karo
    data.append("farmerId", user._id);

    if (image) {
      data.append("image", image);
    }

    try {
      await API.post("/crops", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Crop Added Successfully");

      setFormData({
        cropName: "",
        season: "",
        quantity: "",
        price: "",
      });

      setImage(null);

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to add crop");
    }
  };

  return (
    <div className="min-h-screen bg-green-100 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-lg p-8 w-[500px]">

        <h1 className="text-3xl font-bold text-green-700 text-center mb-6">
          🌾 Add Crop
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="cropName"
            placeholder="Crop Name"
            value={formData.cropName}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            type="text"
            name="season"
            placeholder="Season"
            value={formData.season}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full border p-2 rounded"
          />

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-3 rounded hover:bg-green-800"
          >
            Add Crop
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddCrop;