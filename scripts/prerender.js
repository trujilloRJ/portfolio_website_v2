// Renders <App /> to HTML and writes it into build/index.html, so the page text is
// there for crawlers and link previews that do not run JavaScript.
// src/index.js hydrates this HTML in the browser.
const fs = require("fs");
const path = require("path");
const Module = require("module");
const babel = require("@babel/core");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src") + path.sep;
const HTML = path.join(ROOT, "build", "index.html");
const MARKER = '<div id="root"></div>';

// In the "test" environment babel-preset-react-app compiles to CommonJS for Node,
// and React loads the matching JSX runtime.
process.env.NODE_ENV = "test";
process.env.PUBLIC_URL = "";

const loadJs = Module._extensions[".js"];
Module._extensions[".js"] = (module, filename) => {
  if (!filename.startsWith(SRC)) return loadJs(module, filename);
  const { code } = babel.transformFileSync(filename, {
    babelrc: false,
    configFile: false,
    presets: [[require.resolve("babel-preset-react-app"), { runtime: "automatic" }]],
  });
  module._compile(code, filename);
};

const React = require("react");
const { renderToString } = require("react-dom/server");
const App = require(path.join(SRC, "App")).default;

const html = fs.readFileSync(HTML, "utf8");
if (!html.includes(MARKER)) {
  throw new Error(`${HTML} has no empty ${MARKER}; was it prerendered already?`);
}
const app = renderToString(React.createElement(App));
fs.writeFileSync(HTML, html.replace(MARKER, `<div id="root">${app}</div>`));
console.log(`Prerendered ${app.length} characters into ${path.relative(ROOT, HTML)}`);
