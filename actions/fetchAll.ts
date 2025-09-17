"use server";

import ImageKit from "imagekit";

const env = {
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
};

const { publicKey, privateKey, urlEndpoint } = env;

const imagekit = new ImageKit({ publicKey, privateKey, urlEndpoint });

export async function fetchAll() {
  try {
    const files = await imagekit.listFiles({ skip: 0 });
    // console.log(files);
    return files;
  } catch (error) {
    console.log(error);
  }
}
