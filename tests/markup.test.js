const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(
  path.join(__dirname, "..", "Website", "index.html"),
  "utf8"
);

describe("index.html", () => {
  it("contains the elements script.js looks up", () => {
    document.body.innerHTML = html
      .split("<body>")[1]
      .split("</body>")[0]
      .replace(/<script[\s\S]*?<\/script>/g, "");

    expect(document.getElementById("popup")).not.toBeNull();
    expect(document.getElementById("factText")).not.toBeNull();
    expect(document.getElementById("card")).not.toBeNull();
  });

  it("wires the button to showFact and loads the script", () => {
    expect(html).toContain('onclick="showFact()"');
    expect(html).toContain('src="script.js"');
  });
});
