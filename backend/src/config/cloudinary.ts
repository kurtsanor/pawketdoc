import { v2 as cloudinary } from "cloudinary";

console.log(
  "Initializing Cloudinary..." +
    (process.env.CLOUDINARY_CLOUD_NAME
      ? "Using environment variables."
      : "Using default values."),
);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "dxxjv7x0g",
  api_key: process.env.CLOUDINARY_API_KEY || "123456",
  api_secret: process.env.CLOUDINARY_API_SECRET || "abcdefg",
});

export default cloudinary;
