import { Link } from "react-router-dom";

interface FeatureCardProps {
  title: string;
  description: string;
  buttonText: string;
  to: string;
}

export default function FeatureCard({
  title,
  description,
  buttonText,
  to,
}: FeatureCardProps) {
  return (
    <div
      className="flex flex-col items-center text-center border border-black p-8 flex-1 min-w-[250px] max-w-[400px] transition-shadow hover:shadow-md"
      style={{ backgroundColor: "#BCE895" }}
    >
      <h2 className="text-xl font-bold mb-4 text-black">{title}</h2>
      <p className="text-black mb-6 flex-1 leading-relaxed">{description}</p>
      <Link
        to={to}
        className="text-white font-medium px-8 py-2 hover:opacity-90 transition-opacity"
        style={{ backgroundColor: "#087FF5" }}
      >
        {buttonText}
      </Link>
    </div>
  );
}
