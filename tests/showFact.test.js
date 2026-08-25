const { renderPage } = require("./helpers/renderPage");

const FIRST_FACT = "⚡ JavaScript was created in just 10 days!";
const LAST_FACT = "⏳ Async/await makes code easier to read.";
const TYPING_SPEED_MS = 25;

let showFact;
let popup;
let factText;
let card;

function setup(randomValue = 0) {
  jest.resetModules();
  jest.spyOn(Math, "random").mockReturnValue(randomValue);
  ({ popup, factText, card } = renderPage());
  ({ showFact } = require("../Website/script"));
}

function typeOut(text) {
  jest.advanceTimersByTime(text.length * TYPING_SPEED_MS);
}

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe("showFact", () => {
  it("reveals the popup and lifts the card", () => {
    setup();

    showFact();

    expect(popup.classList.contains("show")).toBe(true);
    expect(card.classList.contains("lift")).toBe(true);
  });

  it("starts with empty text and a collapsed popup", () => {
    setup();

    showFact();

    expect(factText.textContent).toBe("");
    expect(popup.style.maxHeight).toBe("0px");
  });

  it("types the fact one character per tick", () => {
    setup();

    showFact();
    jest.advanceTimersByTime(TYPING_SPEED_MS);
    expect(factText.textContent).toBe(FIRST_FACT[0]);

    jest.advanceTimersByTime(TYPING_SPEED_MS * 3);
    expect(factText.textContent).toBe(FIRST_FACT.slice(0, 4));
  });

  it("types the whole fact and then stops the interval", () => {
    setup();

    showFact();
    typeOut(FIRST_FACT);
    expect(factText.textContent).toBe(FIRST_FACT);

    // No further characters are appended once typing finished.
    jest.advanceTimersByTime(TYPING_SPEED_MS * 10);
    expect(factText.textContent).toBe(FIRST_FACT);
    expect(jest.getTimerCount()).toBe(0);
  });

  it("prefixes the fact with its emoji", () => {
    setup();

    showFact();
    typeOut(FIRST_FACT);

    expect(factText.textContent.startsWith("⚡ ")).toBe(true);
  });

  it("selects the last fact when Math.random is near 1", () => {
    setup(0.999);

    showFact();
    typeOut(LAST_FACT);

    expect(factText.textContent).toBe(LAST_FACT);
  });

  it("grows the popup height while typing", () => {
    setup();
    jest.spyOn(popup, "scrollHeight", "get").mockReturnValue(42);

    showFact();
    jest.advanceTimersByTime(TYPING_SPEED_MS);

    expect(popup.style.maxHeight).toBe("42px");
  });

  it("restarts cleanly when called again mid-typing", () => {
    setup();

    showFact();
    jest.advanceTimersByTime(TYPING_SPEED_MS * 5);
    expect(factText.textContent).toBe(FIRST_FACT.slice(0, 5));

    showFact();
    expect(factText.textContent).toBe("");
    expect(jest.getTimerCount()).toBe(1);

    typeOut(FIRST_FACT);
    expect(factText.textContent).toBe(FIRST_FACT);
  });

  it("keeps the popup visible across repeated clicks", () => {
    setup();

    showFact();
    typeOut(FIRST_FACT);
    showFact();
    typeOut(FIRST_FACT);

    expect(popup.classList.contains("show")).toBe(true);
    expect(card.classList.contains("lift")).toBe(true);
    expect(factText.textContent).toBe(FIRST_FACT);
  });
});
