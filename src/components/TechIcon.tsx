const TECH_COLOR: Record<string, { color: string; code: string }> = {
  C: { color: "#555555", code: "C" },
  "C++": { color: "#00599c", code: "C+" },
  DSA: { color: "#a053fd", code: "DS" },
  EJS: { color: "#b4ca65", code: "EJ" },
  "REST API": { color: "#1dcd83", code: "AP" },
  "MySQL (DBMS)": { color: "#4479a1", code: "SQ" },
  LeetCode: { color: "#ffa116", code: "LC" },
  "VS Code": { color: "#007acc", code: "VS" },
  "React.js": { color: "#61dafb", code: "Re" },
  "Next.js": { color: "#888888", code: "N" },
  TypeScript: { color: "#3178c6", code: "TS" },
  JavaScript: { color: "#f7df1e", code: "JS" },
  HTML5: { color: "#e34f26", code: "H5" },
  CSS3: { color: "#1572b6", code: "C3" },
  "Tailwind CSS": { color: "#06b6d4", code: "TW" },
  Bootstrap: { color: "#7952b3", code: "B" },
  "Node.js": { color: "#339933", code: "No" },
  "Express.js": { color: "#71717a", code: "Ex" },
  Laravel: { color: "#ff2d20", code: "La" },
  PHP: { color: "#777bb4", code: "P" },
  MongoDB: { color: "#47a248", code: "Mo" },
  MySQL: { color: "#4479a1", code: "SQ" },
  Redux: { color: "#764abc", code: "Rx" },
  JWT: { color: "#d63aff", code: "JW" },
  Flutter: { color: "#02569b", code: "Fl" },
  Dart: { color: "#0175c2", code: "Da" },
  WordPress: { color: "#21759b", code: "W" },
  Elementor: { color: "#92003b", code: "El" },
  WooCommerce: { color: "#96588a", code: "Wo" },
  SEO: { color: "#1dcd83", code: "SE" },
  "Technical SEO": { color: "#0099a6", code: "TS" },
  "Local SEO": { color: "#eab532", code: "LS" },
  "Lead Generation": { color: "#ff2fb4", code: "LG" },
  "Google Search Console": { color: "#4285f4", code: "GS" },
  "Google Analytics 4": { color: "#f9ab00", code: "GA" },
  "Google Tag Manager": { color: "#246fdb", code: "GT" },
  "Google Business Profile": { color: "#34a853", code: "GB" },
  Ahrefs: { color: "#ff8800", code: "Ah" },
  SEMrush: { color: "#ff642d", code: "SR" },
  "Screaming Frog": { color: "#70c040", code: "SF" },
  OpenAI: { color: "#10a37f", code: "AI" },
  "Anthropic Claude": { color: "#d97757", code: "Cl" },
  "Google Gemini": { color: "#4285f4", code: "Ge" },
  "AI Agents": { color: "#a053fd", code: "Ag" },
  RAG: { color: "#1acfdf", code: "RG" },
  "Vector Embeddings": { color: "#8a3ee0", code: "VE" },
  DigitalOcean: { color: "#0080ff", code: "DO" },
  Nginx: { color: "#009639", code: "Nx" },
  Linux: { color: "#fcc624", code: "Lx" },
  PM2: { color: "#2b037a", code: "PM" },
  "GitHub Actions": { color: "#2088ff", code: "CI" },
  Git: { color: "#f05032", code: "Gt" },
  GitHub: { color: "#6e7681", code: "GH" },
  Postman: { color: "#ff6c37", code: "Pm" },
  Vercel: { color: "#888888", code: "▲" },
};

export function TechBadgeIcon({ name }: { name: string }) {
  const entry = TECH_COLOR[name] || { color: "#1dcd83", code: name.slice(0, 2).toUpperCase() };
  return (
    <span
      className="grid size-5 shrink-0 place-items-center rounded-full text-[9px] font-extrabold text-white shadow-xs"
      style={{ backgroundColor: entry.color }}
      aria-hidden="true"
    >
      {entry.code}
    </span>
  );
}
