"use server";

import ImageKit from "imagekit";
import { fetchAll } from "./fetchAll";
import { revalidatePath } from "next/cache";

const env = {
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
};

const { publicKey, privateKey, urlEndpoint } = env;

const imagekit = new ImageKit({ publicKey, privateKey, urlEndpoint });

export async function deleteFile(url: string) {
  try {
    // const urls = Array.isArray(url) ? url : [url];

    const files = await fetchAll();
    // @ts-ignore
    const allFiles = files?.filter((item) => url.includes(item.filePath));
    // @ts-ignore
    const fileIds = allFiles?.map((item) => item.fileId);
    if (!fileIds) return;
    if (fileIds.length > 0) {
      const deletedFiles = await imagekit.bulkDeleteFiles(fileIds);
      console.log(deletedFiles);
    }
    revalidatePath("/", "page");
    return { success: true };
  } catch (error) {
    console.log(error);
    return { success: false, error: "Failed to upload images" };
  }
}
