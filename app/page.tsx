import { fetchAll } from "@/actions/fetchAll";
import Files from "@/components/Files";
import Upload from "@/components/Upload";

export default async function Home() {
  const allFiles = await fetchAll();
  // console.log(allFiles);
  return (
    <div className="flex flex-col justify-center items-center min-h-screen p-4 space-y-4">
      <Upload />
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {allFiles?.map((file) => (
          // @ts-ignore
          <Files key={file.url} url={file.url} />
        ))}
      </div>
    </div>
  );
}
