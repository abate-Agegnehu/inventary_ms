import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;

export const uploadImage = async (fileStr: string) => {
  try {
    console.log("Attempting Cloudinary upload via SDK (Base64 length:", fileStr.length, ")");
    const uploadResponse = await cloudinary.uploader.upload(fileStr, {
      folder: "inventory",
      resource_type: "auto",
      timeout: 120000, // Increase to 120 seconds
    });
    
    console.log("Cloudinary upload successful:", uploadResponse.secure_url);
    return uploadResponse.secure_url;
  } catch (error) {
    console.error("Cloudinary SDK Upload Error:", error);
    throw error;
  }
};

export const deleteImage = async (imageUrl: string) => {
  try {
    // Extract public_id from URL: http://res.cloudinary.com/cloud_name/image/upload/v1234567/inventory/abc.jpg -> inventory/abc
    const parts = imageUrl.split("/");
    const filename = parts[parts.length - 1]; // abc.jpg
    const folder = parts[parts.length - 2]; // inventory
    const publicId = `${folder}/${filename.split(".")[0]}`;

    console.log("Attempting to delete Cloudinary image with publicId:", publicId);
    const result = await cloudinary.uploader.destroy(publicId);
    console.log("Cloudinary delete result:", result);
    return result;
  } catch (error) {
    console.error("Cloudinary SDK Delete Error:", error);
    // Don't throw error here to allow DB deletion to proceed even if image deletion fails
  }
};
