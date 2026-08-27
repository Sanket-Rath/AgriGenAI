export interface ModelResult {
  prediction: string;
  confidence: number;
  outputImage: File;
}

export async function runModel(
  _modelName: string,
  image: File,
  mockPrediction: string,
  mockConfidence: number,
): Promise<ModelResult> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  return {
    prediction: mockPrediction,
    confidence: mockConfidence,
    outputImage: image,
  };
}
