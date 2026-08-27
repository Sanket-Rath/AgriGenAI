# AgriGenAI

A responsive frontend prototype for an agriculture AI advisory platform. Users can browse project information, select an AI model, upload an agricultural image, and view a mock prediction with confidence score and output image.

This is an MVP with no backend — all predictions use mock data stored in frontend state. The architecture is designed so a real ML API can be connected later.

## Tech Stack

- **React** + **TypeScript**
- **Vite** — build tool and dev server
- **Tailwind CSS** — styling
- **React Router** — client-side routing
- **Lucide React** — icons

## Features

- Landing page with three feature cards (Project Details, Our Models, Analysis)
- Models demo page with five selectable model tabs
- Image upload (`.jpg`, `.jpeg`, `.png`, `.webp`)
- Mock prediction flow with loading state (~1.2s delay)
- Model-specific mock predictions and confidence scores
- Responsive layout for desktop, tablet, and mobile
- Placeholder pages for project details and model analysis

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Routes

| Route              | Page            | Description                          |
| ------------------ | --------------- | ------------------------------------ |
| `/`                | Home            | Landing page with feature cards      |
| `/models`          | Models          | AI model demo and image prediction   |
| `/project-details` | Project Details | Placeholder for project information  |
| `/analysis`        | Analysis        | Placeholder for model metrics        |

## Project Structure

```text
src/
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── FeatureCard.tsx
│   ├── ModelTabs.tsx
│   ├── ImageUploader.tsx
│   ├── PredictionPanel.tsx
│   └── OutputImage.tsx
├── pages/
│   ├── Home.tsx
│   ├── Models.tsx
│   ├── ProjectDetails.tsx
│   └── Analysis.tsx
├── services/
│   └── modelService.ts    # Mock prediction logic (replace with API)
├── data/
│   └── models.ts          # Model names and mock prediction data
├── App.tsx
├── main.tsx
└── index.css
```

## Mock Models

| Model           | Mock Prediction         | Confidence |
| --------------- | ----------------------- | ---------- |
| Auto Encoder    | Healthy Crop            | 94.2%      |
| Variational AE  | Mild Crop Stress        | 87.6%      |
| Model #3        | Leaf Disease Detected   | 91.3%      |
| Model #4        | Healthy Crop            | 89.8%      |
| Model #5        | Nutrient Deficiency     | 84.7%      |

## Connecting a Real API

The mock prediction logic lives in `src/services/modelService.ts`. To connect a backend, replace the `runModel()` function with an API call:

```ts
// Current (mock)
export async function runModel(_modelName, image, mockPrediction, mockConfidence) {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return { prediction: mockPrediction, confidence: mockConfidence, outputImage: image };
}

// Future (example)
export async function runModel(modelName: string, image: File) {
  const formData = new FormData();
  formData.append("image", image);
  formData.append("model", modelName);

  const response = await fetch("/api/predict", { method: "POST", body: formData });
  return response.json();
}
```

Model metadata (names, IDs) is defined in `src/data/models.ts`.

## User Flow

```text
Home → Our Models → Select Model → Upload Image → Start → Prediction + Output
```

## License

This project is for educational/demo purposes.
