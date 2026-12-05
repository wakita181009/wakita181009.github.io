import { Toggle } from "@/components/ui/toggle";
import { useTheme } from "@/hooks/useTheme";

const NAV = [
  { href: "#experience", label: "Experience" },
  { href: "#open-source", label: "Open source" },
  { href: "#writing", label: "Writing" },
  { href: "#support", label: "Support" },
] as const;

export function TopBar() {
  const { theme, toggle } = useTheme();

  return (
    <header className="topbar">
      <a href="/" className="label" style={{ textDecoration: "none", color: "var(--ink)" }}>
        wakita.me
      </a>
      <nav aria-label="Main navigation">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        {/* The label stays fixed and aria-pressed carries the state: a toggle whose
            name flips with its state is announced inconsistently by screen readers. */}
        <Toggle pressed={theme === "dark"} onPressedChange={toggle}>
          <span aria-hidden="true">☾</span> dark mode
        </Toggle>
      </nav>
    </header>
  );
}
