function getElement(id) {
  return document.getElementById(id);
}

function getRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function setMaxHeight(element, height) {
  element.style.maxHeight = `${height}px`;
}
