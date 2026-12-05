// Inlines the server-rendered app into dist/index.html so crawlers and link
// previews get the full page without running JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const PLACEHOLDER = "<!--app-->";
const root = fileURLToPath(new URL("..", import.meta.url));
const htmlPath = `${root}dist/index.html`;
const serverDir = `${root}dist-server`;

const { render } = (await import(pathToFileURL(`${serverDir}/entry-server.js`).href)) as {
  render: () => string;
};

const template = await readFile(htmlPath, "utf8");
if (!template.includes(PLACEHOLDER)) {
  throw new Error(`${PLACEHOLDER} not found in ${htmlPath}`);
}

await writeFile(
  htmlPath,
  template.replace(PLACEHOLDER, () => render()),
);
await rm(serverDir, { recursive: true, force: true });
console.log("prerendered dist/index.html");
