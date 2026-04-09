import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadToCloudinary = async (LocalFilePath) => {
  if (!LocalFilePath) return null;
  try {
    const result = await cloudinary.uploader.upload(LocalFilePath, {
      resource_type: "auto",
    });
    fs.unlinkSync(LocalFilePath);
    return result;
  } catch (error) {
    if (LocalFilePath) fs.unlinkSync(LocalFilePath);
    return null;
  }
};

export { uploadToCloudinary };
