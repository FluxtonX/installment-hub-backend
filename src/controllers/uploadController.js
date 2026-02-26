const cloudinary = require("../config/cloudinary");

const uploadImage = async (req, res) => {
  try {
    const file = req.file;

    const result = await cloudinary.uploader.upload_stream(
      { folder: "emi-project" },
      (error, result) => {
        if (error) {
          return res.status(500).json({ error });
        }
        res.status(200).json({
          message: "Image uploaded successfully",
          url: result.secure_url,
        });
      }
    );

    result.end(file.buffer);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadImage };