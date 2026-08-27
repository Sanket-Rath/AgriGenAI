interface PredictionPanelProps {
  prediction: string | null;
  confidence: number | null;
  isProcessing: boolean;
}

export default function PredictionPanel({
  prediction,
  confidence,
  isProcessing,
}: PredictionPanelProps) {
  return (
    <div
      className="flex flex-col items-center p-6 flex-1 min-w-0"
      style={{ backgroundColor: "#EEEEEE" }}
    >
      <h3 className="text-lg font-bold mb-4 text-black">Prediction</h3>

      <div className="flex flex-col items-center justify-center flex-1 w-full min-h-[220px] text-center px-4">
        {isProcessing ? (
          <p className="text-gray-600">Processing...</p>
        ) : prediction && confidence !== null ? (
          <div>
            <p className="text-2xl font-bold text-black mb-2">{prediction}</p>
            <p className="text-lg text-gray-700">
              Confidence: {confidence.toFixed(1)}%
            </p>
          </div>
        ) : (
          <p className="text-gray-600">
            Upload an image and click Start to get a prediction.
          </p>
        )}
      </div>
    </div>
  );
}
