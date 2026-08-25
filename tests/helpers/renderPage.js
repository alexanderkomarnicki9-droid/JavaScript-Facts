const fs = require("fs");
const path = require("path");

const INDEX_PATH = path.join(__dirname, "..", "..", "Website", "index.html");

/** Renders the body of index.html (minus its script tags) into the jsdom document. */
function renderPage() {
  const html = fs.readFileSync(INDEX_PATH, "utf8");
  const body = html.split("<body>")[1].split("</body>")[0];
  document.body.innerHTML = body.replace(/<script[\s\S]*?<\/script>/g, "");

  return {
    popup: document.getElementById("popup"),
    factText: document.getElementById("factText"),
    card: document.getElementById("card")
  };
}

module.exports = { renderPage };
