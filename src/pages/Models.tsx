import { useCallback, useEffect, useState } from "react";
import ModelTabs from "../components/ModelTabs";
import ImageUploader from "../components/ImageUploader";
import PredictionPanel from "../components/PredictionPanel";
import OutputImage from "../components/OutputImage";
import { models } from "../data/models";
import { runModel } from "../services/modelService";

export default function Models() {
  const [activeModelId, setActiveModelId] = useState(models[0].id);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const activeModel = models.find((m) => m.id === activeModelId) ?? models[0];

  const resetResults = useCallback(() => {
    setPrediction(null);
    setConfidence(null);
    setOutputUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  const handleModelChange = (modelId: string) => {
    setActiveModelId(modelId);
    resetResults();
  };

  const handleImageSelect = (file: File, url: string) => {
    setSelectedImage(file);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    resetResults();
  };

  const handleStart = async () => {
    if (!selectedImage || isProcessing) return;

    setIsProcessing(true);
    resetResults();

    try {
      const result = await runModel(
        activeModel.name,
        selectedImage,
        activeModel.prediction,
        activeModel.confidence,
      );

      setPrediction(result.prediction);
      setConfidence(result.confidence);
      setOutputUrl(URL.createObjectURL(result.outputImage));
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [previewUrl, outputUrl]);

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-10 sm:py-12">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black text-center mb-8">
        See our Models in Action
      </h1>

      <div className="w-full max-w-6xl mb-8">
        <ModelTabs
          models={models}
          activeModelId={activeModelId}
          onModelChange={handleModelChange}
        />
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-black mb-8 text-center">
        {activeModel.name}
      </h2>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ImageUploader
          previewUrl={previewUrl}
          onImageSelect={handleImageSelect}
          onStart={handleStart}
          isProcessing={isProcessing}
          hasImage={selectedImage !== null}
        />
        <PredictionPanel
          prediction={prediction}
          confidence={confidence}
          isProcessing={isProcessing}
        />
        <OutputImage outputUrl={outputUrl} />
      </div>
    </main>
  );
}
