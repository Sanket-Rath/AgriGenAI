import { ImageIcon } from "lucide-react";

interface OutputImageProps {
  outputUrl: string | null;
}

export default function OutputImage({ outputUrl }: OutputImageProps) {
  return (
    <div
      className="flex flex-col items-center p-6 flex-1 min-w-0"
      style={{ backgroundColor: "#EEEEEE" }}
    >
      <h3 className="text-lg font-bold mb-4 text-black">Output Image</h3>

      <div className="w-full max-w-[220px] aspect-square bg-white border border-black flex items-center justify-center overflow-hidden">
        {outputUrl ? (
          <img
            src={outputUrl}
            alt="Model output"
            className="w-full h-full object-cover"
          />
        ) : (
          <ImageIcon className="w-16 h-16 text-gray-400" strokeWidth={1.5} />
        )}
      </div>
    </div>
  );
}
