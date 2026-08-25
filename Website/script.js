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

const popup = getElement("popup");
const factText = getElement("factText");
const card = getElement("card");

let typingInterval;

function stopTyping() {
  clearInterval(typingInterval);
}

function showFact() {
  const random = getRandomItem(facts);
  const fullText = random.emoji + " " + random.text;

  stopTyping();

  factText.textContent = "";

  popup.classList.add("show");
  card.classList.add("lift");

  setMaxHeight(popup, 0);
  popup.offsetHeight;

  let index = 0;

  typingInterval = setInterval(() => {
    factText.textContent += fullText[index];
    index++;

    setMaxHeight(popup, popup.scrollHeight);

    if (index >= fullText.length) {
      stopTyping();
    }
  }, 25);
}
