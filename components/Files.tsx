"use client";

import { deleteFile } from "@/actions/deleteFile";
import { Button } from "./ui/button";

const Files = ({ url }: { url: string }) => {
  const deleteFtn = async () => {
    await deleteFile(url);
  };
  return (
    <div className="bg-green-400 rounded-lg h-fit relative">
      <Button
        className="absolute right-2 top-2 cursor-pointer"
        variant={"destructive"}
        onClick={deleteFtn}
      >
        Delete
      </Button>
      <img
        //  @ts-ignore
        src={url}
        alt=""
        className="p-1 rounded-lg object-contain"
      />
    </div>
  );
};

export default Files;
