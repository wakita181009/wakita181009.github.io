import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

const NAV = [
  { href: "#experience", label: "Experience" },
  { href: "#open-source", label: "Open source" },
  { href: "#writing", label: "Writing" },
  { href: "#support", label: "Support" },
] as const;

function themeLabel(theme: "light" | "dark" | null) {
  if (theme === null) return "theme";
  return theme === "dark" ? "☀ light" : "☾ dark";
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
        <Button variant="pill" size="pill" aria-label="Toggle color theme" onClick={toggle}>
          {themeLabel(theme)}
        </Button>
      </nav>
    </header>
  );
}
