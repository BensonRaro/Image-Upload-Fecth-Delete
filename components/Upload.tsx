"use client";

import { uploadFile } from "@/actions/uploadFile";

const Upload = () => {
  const upload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;
    await uploadFile(selectedFile, "tutorial2");
  };
  return <input type="file" onChange={upload} />;
};

export default Upload;
