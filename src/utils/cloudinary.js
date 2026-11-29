import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadToCloudinary = async (LocalFilePath) => {
  if (!LocalFilePath) {
    console.error("Cloudinary upload: No file path provided");
    return null;
  }
  try {
    const result = await cloudinary.uploader.upload(LocalFilePath, {
      resource_type: "auto",
    });
    fs.unlinkSync(LocalFilePath);
    return result;
  } catch (error) {
    console.error("Cloudinary upload failed:", error.message);
    if (LocalFilePath && fs.existsSync(LocalFilePath)) {
      fs.unlinkSync(LocalFilePath);
    }
    return null;
  }
};

const DeleteFromCloudinary = async (fileUrl) => {
  if (!fileUrl) return null;
  try {
    // Cloudinary URL format: https://res.cloudinary.com/cloud_name/image/upload/v1234567890/folder/public_id.ext
    // Extract public_id from URL
    const uploadIndex = fileUrl.indexOf("/upload/");
    if (uploadIndex === -1) {
      console.error("Invalid Cloudinary URL format:", fileUrl);
      return null;
    }
    // Get everything after /upload/ (including optional version like v1234567890/)
    let publicIdWithVersion = fileUrl.substring(uploadIndex + 8);
    // Remove version prefix if present (v followed by numbers and /)
    publicIdWithVersion = publicIdWithVersion.replace(/^v\d+\//, "");
    // Remove file extension
    const publicId = publicIdWithVersion.replace(/\.[^.]+$/, "");

    if (!publicId) {
      console.error("Could not extract public_id from URL:", fileUrl);
      return null;
    }
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error("Cloudinary delete failed:", error.message);
    return null;
  }
};

export { uploadToCloudinary, DeleteFromCloudinary };
