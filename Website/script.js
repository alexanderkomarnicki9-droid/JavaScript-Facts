let typingInterval;

const FACTS = [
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

const TYPING_SPEED_MS = 25;

function stopTyping() {
  if (typingInterval !== undefined) {
    clearInterval(typingInterval);
    typingInterval = undefined;
  }
}

function showFact() {
  const popup = document.getElementById("popup");
  const factText = document.getElementById("factText");
  const card = document.getElementById("card");

  const missing = [
    popup ? null : "popup",
    factText ? null : "factText",
    card ? null : "card"
  ].filter((id) => id !== null);

  if (missing.length > 0) {
    throw new Error(`showFact: missing required element(s): ${missing.join(", ")}`);
  }

  if (FACTS.length === 0) {
    throw new Error("showFact: no facts are available to display");
  }

  const random = FACTS[Math.floor(Math.random() * FACTS.length)];
  // Split by code point so multi-byte emoji are not torn in half mid-character.
  const characters = Array.from(`${random.emoji} ${random.text}`);

  stopTyping();

  factText.textContent = "";

  popup.classList.add("show");
  card.classList.add("lift");

  // Smooth height reset
  popup.style.maxHeight = "0px";
  popup.offsetHeight;

  let index = 0;

  typingInterval = setInterval(() => {
    try {
      if (!factText.isConnected || !popup.isConnected) {
        stopTyping();
        return;
      }

      factText.textContent += characters[index];
      index++;

      // Update height as text grows
      popup.style.maxHeight = popup.scrollHeight + "px";

      if (index >= characters.length) {
        stopTyping();
      }
    } catch (error) {
      // Without this the same failure would repeat every tick, forever.
      stopTyping();
      throw error;
    }
  }, TYPING_SPEED_MS);
}

function handleFactClick() {
  try {
    showFact();
  } catch (error) {
    console.error("Could not show a fact:", error);

    const factText = document.getElementById("factText");
    const popup = document.getElementById("popup");

    if (factText && popup) {
      factText.textContent = "⚠️ Something went wrong loading a fact. Please try again.";
      popup.classList.add("show");
      popup.style.maxHeight = popup.scrollHeight + "px";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("factButton");

  if (!button) {
    console.error("Setup failed: #factButton was not found in the document.");
    return;
  }

  button.addEventListener("click", handleFactClick);
});
