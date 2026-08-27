import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header
      className="w-full flex items-center shrink-0 h-[70px] md:h-[115px] pl-6 md:pl-[50px]"
      style={{ backgroundColor: "#4B7F1A" }}
    >
      <Link
        to="/"
        className="text-white font-bold text-[28px] sm:text-[36px] md:text-[48px] hover:opacity-90 transition-opacity"
      >
        AgriGenAI
      </Link>
    </header>
  );
}
