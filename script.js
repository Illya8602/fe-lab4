const fifthElement = document.getElementById("fifth-element");
const sixthElement = document.querySelector(".sixth-element");

const colorSchemes = [
  { backgroundColor: "#1e3a8a", color: "#ffffff" },
  { backgroundColor: "#fef08a", color: "#111827" },
];

let fifthClickCount = 0;
let sixthClickCount = 0;

fifthElement.addEventListener("click", () => {
  const scheme = colorSchemes[fifthClickCount % colorSchemes.length];
  fifthElement.style.backgroundColor = scheme.backgroundColor;
  fifthElement.style.color = scheme.color;
  fifthClickCount += 1;
});

sixthElement.addEventListener("click", () => {
  const scheme = colorSchemes[sixthClickCount % colorSchemes.length];
  sixthElement.style.backgroundColor = scheme.backgroundColor;
  sixthElement.style.color = scheme.color;
  sixthClickCount += 1;
});

const cityLink = document.getElementById("city-link");
const btnAdd = document.getElementById("btn-add");
const btnZoomIn = document.getElementById("btn-zoom-in");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnRemove = document.getElementById("btn-remove");

const STEP = 50;
const MIN_WIDTH = 150;
const MAX_WIDTH = 1000;
const DEFAULT_WIDTH = 600;

btnAdd.addEventListener("click", () => {
  if (!document.getElementById("city-image")) {
    const img = document.createElement("img");
    img.id = "city-image";
    img.src = "images/city.jpg";
    img.alt = "Місто Біла Церква";
    img.width = DEFAULT_WIDTH;
    cityLink.appendChild(img);
  }
});

btnZoomIn.addEventListener("click", () => {
  const img = document.getElementById("city-image");
  if (img && img.width + STEP <= MAX_WIDTH) {
    img.width += STEP;
  }
});

btnZoomOut.addEventListener("click", () => {
  const img = document.getElementById("city-image");
  if (img && img.width - STEP >= MIN_WIDTH) {
    img.width -= STEP;
  }
});

btnRemove.addEventListener("click", () => {
  const img = document.getElementById("city-image");
  if (img) {
    img.remove();
  }
});
