import { business } from "@/data/site";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" }
];

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={`${business.name} home`}>
        <span className="brand-mark">AG</span>
        <span>
          <strong>{business.name}</strong>
          <small>Kennewick, WA</small>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="header-call" href={business.phoneHref}>
        Call {business.phone}
      </a>
    </header>
  );
}
