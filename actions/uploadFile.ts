"use server";

import ImageKit from "imagekit";
import { revalidatePath } from "next/cache";

const env = {
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
};

const { publicKey, privateKey, urlEndpoint } = env;

const imagekit = new ImageKit({ publicKey, privateKey, urlEndpoint });
// file < => size 1mb
export async function uploadFile(file: File, folder: string) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const fileName = file.name;

    const { url } = await imagekit.upload({
      file: buffer,
      fileName,
      folder,
    });
    revalidatePath("/", "page");
    return { url: url, success: true };
  } catch (error) {
    console.log(error);
    return { success: false, error: "Failed to upload images" };
  }
}
