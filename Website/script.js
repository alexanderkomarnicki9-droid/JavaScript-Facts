let typingInterval;

function showFact() {
  const facts = [
    { text: "JavaScript was created in just 10 days!", emoji: "⚡" },
    { text: "JavaScript and Java are completely different languages.", emoji: "🤯" },
    { text: "JavaScript was originally called Mocha.", emoji: "☕" },
    { text: "You can build mobile apps with JavaScript.", emoji: "📱" },
    { text: "JavaScript runs in your browser instantly.", emoji: "🌐" },
    { text: "Node.js lets JavaScript run on servers.", emoji: "🖥️" },
    { text: "JavaScript powers most modern websites.", emoji: "🚀" },
    { text: "You can make games using JavaScript.", emoji: "🎮" },
    { text: "=== checks value AND type.", emoji: "🔍" },
    { text: "NaN means Not a Number… but is a number!", emoji: "😵" },
    { text: "JavaScript updates pages without reloads.", emoji: "♻️" },
    { text: "Functions can be stored like variables.", emoji: "📦" },
    { text: "Async/await makes code easier to read.", emoji: "⏳" }
  ];

  const popup = document.getElementById("popup");
  const factText = document.getElementById("factText");
  const card = document.getElementById("card");

  const random = facts[Math.floor(Math.random() * facts.length)];
  const fullText = random.emoji + " " + random.text;

  // Stop previous typing if still running
  clearInterval(typingInterval);

  factText.textContent = "";

  popup.classList.add("show");
  card.classList.add("lift");

  // Smooth height reset
  popup.style.maxHeight = "0px";
  popup.offsetHeight;

  let index = 0;

  typingInterval = setInterval(() => {
    factText.textContent += fullText[index];
    index++;

    // Update height as text grows
    popup.style.maxHeight = popup.scrollHeight + "px";

    if (index >= fullText.length) {
      clearInterval(typingInterval);
    }
  }, 25); // speed (lower = faster)
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { showFact };
}