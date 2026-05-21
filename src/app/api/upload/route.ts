import { uploadImage } from "@/lib/cloudinary";
import { NextResponse } from "next/server";

export const maxDuration = 60; // Increase max duration for Vercel/Next.js
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { image } = await req.json();
    if (!image) {
      return NextResponse.json({ error: "No image data provided" }, { status: 400 });
    }
    
    // Check image size (approximate from base64)
    const sizeInBytes = (image.length * 3) / 4;
    if (sizeInBytes > 10 * 1024 * 1024) { // 10MB limit
      return NextResponse.json({ error: "Image is too large. Maximum size is 10MB." }, { status: 413 });
    }

    const imageUrl = await uploadImage(image);
    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error("API Upload Error:", error);
    const errorMessage = error instanceof Error 
      ? error.message 
      : (typeof error === 'object' && error !== null && 'error' in error)
        ? (error as any).error.message
        : "Unknown upload error";

    return NextResponse.json({ 
      error: "Failed to upload image",
      details: errorMessage
    }, { status: 500 });
  }
}
