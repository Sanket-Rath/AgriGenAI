export interface Model {
  id: string;
  name: string;
  prediction: string;
  confidence: number;
}

export const models: Model[] = [
  {
    id: "auto-encoder",
    name: "Auto Encoder",
    prediction: "Healthy Crop",
    confidence: 94.2,
  },
  {
    id: "variational-ae",
    name: "Variational AE",
    prediction: "Mild Crop Stress",
    confidence: 87.6,
  },
  {
    id: "model-3",
    name: "Model #3",
    prediction: "Leaf Disease Detected",
    confidence: 91.3,
  },
  {
    id: "model-4",
    name: "Model #4",
    prediction: "Healthy Crop",
    confidence: 89.8,
  },
  {
    id: "model-5",
    name: "Model #5",
    prediction: "Nutrient Deficiency",
    confidence: 84.7,
  },
];
