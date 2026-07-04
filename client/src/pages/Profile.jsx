import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    name: "",
    mobile: "",
    village: "",
    landSize: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get(`/farmers/profile/${user._id}`);

      setProfile({
        name: res.data.farmer.name,
        mobile: res.data.farmer.mobile,
        village: res.data.farmer.village,
        landSize: res.data.farmer.landSize,
      });
    }  catch (error) {
        console.log(error.response);

        alert(error.response?.data?.message || error.message);
      }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/farmers/profile/${user._id}`, profile);

      alert("✅ Profile Updated Successfully");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  return (
    <div className="min-h-screen bg-green-100 flex justify-center items-center">

      <div className="bg-white shadow-xl rounded-xl p-8 w-[500px]">

        <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
          👤 My Profile
        </h1>

        <form onSubmit={updateProfile} className="space-y-5">

          <div>
            <label className="font-semibold">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-2"
            />
          </div>

          <div>
            <label className="font-semibold">
              Mobile
            </label>

            <input
              type="text"
              name="mobile"
              value={profile.mobile}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-2"
            />
          </div>

          <div>
            <label className="font-semibold">
              Village
            </label>

            <input
              type="text"
              name="village"
              value={profile.village}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-2"
            />
          </div>

          <div>
            <label className="font-semibold">
              Land Size (Acres)
            </label>

            <input
              type="number"
              name="landSize"
              value={profile.landSize}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-2"
            />
          </div>

          <div className="flex justify-between mt-8">

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded"
            >
              Back
            </button>

            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded"
            >
              Update Profile
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Profile;