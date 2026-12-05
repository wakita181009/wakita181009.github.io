import { useEffect, useState } from "react";

export function Footer() {
  // Starts from the build year so the prerendered HTML and the first client render match.
  const [year, setYear] = useState(__BUILD_YEAR__);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="label">
      <span>© {year} Tetsuya Wakita</span>
      <span>Bangkok, Thailand</span>
    </footer>
  );
}
