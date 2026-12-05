import { Toggle } from "@/components/ui/toggle";
import { useTheme } from "@/hooks/useTheme";

const NAV = [
  { href: "#experience", label: "Experience" },
  { href: "#open-source", label: "Open source" },
  { href: "#writing", label: "Writing" },
  { href: "#support", label: "Support" },
] as const;

function themeLabel(theme: "light" | "dark" | null) {
  if (theme === null) return "theme";
  return theme === "dark" ? "☾ dark" : "☀ light";
}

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
        {/* The visible text follows the current theme, but the accessible name stays
            fixed so screen readers announce one "Dark mode" toggle with aria-pressed. */}
        <Toggle aria-label="Dark mode" pressed={theme === "dark"} onPressedChange={toggle}>
          {themeLabel(theme)}
        </Toggle>
      </nav>
    </header>
  );
}
