const footerLinks = [
  { label: "GitHub", href: "#" },
  { label: "Dataset Link", href: "#" },
  { label: "THIRD LINK", href: "#" },
  { label: "FOURTH LINK", href: "#" },
];

export default function Footer() {
  return (
    <footer
      className="w-full mt-auto py-8 px-4 text-center"
      style={{ backgroundColor: "#BCE895" }}
    >
      <nav className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-4">
        {footerLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-black font-medium hover:underline"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <p className="text-black text-sm">© Copyright - Company</p>
    </footer>
  );
}
