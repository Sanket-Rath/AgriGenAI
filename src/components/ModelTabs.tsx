import type { Model } from "../data/models";

interface ModelTabsProps {
  models: Model[];
  activeModelId: string;
  onModelChange: (modelId: string) => void;
}

export default function ModelTabs({
  models,
  activeModelId,
  onModelChange,
}: ModelTabsProps) {
  return (
    <div className="flex flex-nowrap overflow-x-auto gap-2 sm:gap-4 justify-center pb-2 max-w-full">
      {models.map((model) => {
        const isActive = model.id === activeModelId;
        return (
          <button
            key={model.id}
            type="button"
            onClick={() => onModelChange(model.id)}
            className={`shrink-0 px-4 sm:px-6 py-2 border border-black font-medium transition-colors whitespace-nowrap ${
              isActive
                ? "text-white"
                : "bg-white text-black hover:bg-gray-100"
            }`}
            style={isActive ? { backgroundColor: "#087FF5" } : undefined}
          >
            {model.name}
          </button>
        );
      })}
    </div>
  );
}
