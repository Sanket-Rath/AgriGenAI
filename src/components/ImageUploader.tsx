import { useRef, type ChangeEvent } from "react";
import { ImageIcon } from "lucide-react";

interface ImageUploaderProps {
  previewUrl: string | null;
  onImageSelect: (file: File, previewUrl: string) => void;
  onStart: () => void;
  isProcessing: boolean;
  hasImage: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export default function ImageUploader({
  previewUrl,
  onImageSelect,
  onStart,
  isProcessing,
  hasImage,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && ACCEPTED_TYPES.includes(file.type)) {
      const url = URL.createObjectURL(file);
      onImageSelect(file, url);
    }
    e.target.value = "";
  };

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  return (
    <div
      className="flex flex-col items-center p-6 flex-1 min-w-0"
      style={{ backgroundColor: "#EEEEEE" }}
    >
      <h3 className="text-lg font-bold mb-4 text-black">Input Image</h3>

      <button
        type="button"
        onClick={openFilePicker}
        className="w-full max-w-[220px] aspect-square bg-white border border-black flex items-center justify-center overflow-hidden cursor-pointer hover:bg-gray-50 transition-colors"
        aria-label="Select image"
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Uploaded input"
            className="w-full h-full object-cover"
          />
        ) : (
          <ImageIcon className="w-16 h-16 text-gray-400" strokeWidth={1.5} />
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={onStart}
        disabled={!hasImage || isProcessing}
        className="mt-6 text-white font-medium px-8 py-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        style={{ backgroundColor: "#087FF5" }}
      >
        {isProcessing ? "Processing..." : "Start"}
      </button>
    </div>
  );
}
