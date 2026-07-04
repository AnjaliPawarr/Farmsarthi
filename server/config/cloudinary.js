const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: "smdvcu1f",
  api_key: "338131163845151",
  api_secret: "3kTRrKfZT_BrJCs8iAYpGTKpPJc",
});

module.exports = cloudinary;