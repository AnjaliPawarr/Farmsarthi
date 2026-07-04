import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function CropList() {
  const [crops, setCrops] = useState([]);

  const [search, setSearch] = useState("");
  const [season, setSeason] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      const res = await API.get("/crops");
      setCrops(res.data.crops);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch crops");
    }
  };

  const deleteCrop = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this crop?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/crops/${id}`);
      alert("Crop Deleted Successfully");
      fetchCrops();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  // Search + Filter
  const filteredCrops = crops.filter((crop) => {
    const matchSearch = crop.cropName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchSeason =
      season === "All" || crop.season === season;

    return matchSearch && matchSeason;
  });

  // Sort
  const sortedCrops = [...filteredCrops];

  if (sort === "low") {
    sortedCrops.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    sortedCrops.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="min-h-screen bg-green-100 p-10">
      <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-lg p-6">

        <h1 className="text-4xl font-bold text-green-700 mb-6 text-center">
          🌾 Crop List
        </h1>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">

          <input
            type="text"
            placeholder="🔍 Search Crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded w-full"
          />

          <select
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            className="border p-3 rounded"
          >
            <option value="All">All Seasons</option>
            <option value="Kharif">Kharif</option>
            <option value="Rabi">Rabi</option>
            <option value="Zaid">Zaid</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border p-3 rounded"
          >
            <option value="">Sort Price</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>

        </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">

            <thead className="bg-green-700 text-white">
              <tr>
                <th className="p-3">Image</th>
                <th className="p-3">Crop</th>
                <th className="p-3">Season</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Price</th>
                <th className="p-3">Farmer</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
                {sortedCrops.length > 0 ? (
                  sortedCrops.map((crop) => (
                    <tr
                      key={crop._id}
                      className="text-center border-b hover:bg-green-50"
                    >
                      {/* Image */}
                      <td className="p-3">
                        {crop.image ? (
                          <img
                            src={crop.image}
                            alt={crop.cropName}
                            className="w-16 h-16 object-cover rounded mx-auto"
                          />
                        ) : (
                          "No Image"
                        )}
                      </td>

                      {/* Crop Name */}
                      <td className="p-3">{crop.cropName}</td>

                      {/* Season */}
                      <td>{crop.season}</td>

                      {/* Quantity */}
                      <td>{crop.quantity}</td>

                      {/* Price */}
                      <td>₹ {crop.price}</td>

                      {/* Farmer */}
                      <td>{crop.farmerId?.name || "N/A"}</td>

                      {/* Actions */}
                      <td>
                        <div className="flex justify-center gap-2">

                          <Link to={`/edit-crop/${crop._id}`}>
                            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
                              Edit
                            </button>
                          </Link>

                          <button
                            onClick={() => deleteCrop(crop._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-8 text-gray-500"
                    >
                      No Crops Found
                    </td>
                  </tr>
                )}
                        </tbody>

                      </table>
                    </div>

                  </div>
                </div>
              );
            }

            export default CropList;