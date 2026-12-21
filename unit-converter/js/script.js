// Each unit: its name and its size compared to the base unit (meter or gram)
const units = {
  length: { km: ["Kilometers (km)", 1000], m: ["Meters (m)", 1], cm: ["Centimeters (cm)", 0.01], mm: ["Millimeters (mm)", 0.001] },
  mass: { kg: ["Kilograms (kg)", 1000], g: ["Grams (g)", 1], mg: ["Milligrams (mg)", 0.001] },
  temperature: { C: ["Celsius (°C)"], F: ["Fahrenheit (°F)"], K: ["Kelvin (K)"] }
};

let category = "length";

// Temperature uses formulas: first go to Celsius, then to the target unit
function convertTemperature(value, from, to) {
  let celsius = value;
  if (from === "F") celsius = (value - 32) * 5 / 9;
  if (from === "K") celsius = value - 273.15;

  if (to === "F") return celsius * 9 / 5 + 32;
  if (to === "K") return celsius + 273.15;
  return celsius;
}

function convert(value, type, from, to) {
  if (type === "temperature") return convertTemperature(value, from, to);
  // Length and mass: go to the base unit, then divide
  return value * units[type][from][1] / units[type][to][1];
}

// Everything below works with the page
if (typeof document !== "undefined") {
  const input = document.getElementById("value");
  const fromSelect = document.getElementById("from");
  const toSelect = document.getElementById("to");
  const result = document.getElementById("result");
  const tabs = document.querySelectorAll(".tab");

  // Put the units of the chosen category in both dropdowns
  function fillUnits() {
    fromSelect.innerHTML = "";
    toSelect.innerHTML = "";
    for (const key in units[category]) {
      fromSelect.add(new Option(units[category][key][0], key));
      toSelect.add(new Option(units[category][key][0], key));
    }
    toSelect.selectedIndex = 1;
  }

  function show(text, style) {
    result.textContent = text;
    result.className = style;
  }

  function update() {
    const text = input.value.trim().replace(",", "."); // accept 2,5 and 2.5

    if (text === "") return show("Enter a number to convert.", "message");

    const value = Number(text);
    if (!Number.isFinite(value)) return show("Invalid input. Please type a number.", "message error");

    const from = fromSelect.value;
    const to = toSelect.value;

    if (category === "temperature") {
      if (convertTemperature(value, from, "K") < -0.000001) {
        return show("This is below absolute zero.", "message error");
      }
    } else if (value < 0) {
      return show("Length and mass cannot be negative.", "message error");
    }

    const answer = convert(value, category, from, to);
    if (!Number.isFinite(answer)) return show("This number is too large.", "message error");

    // Round to 2 decimal places
    show(Math.round(answer * 100) / 100 + " " + (category === "temperature" && to !== "K" ? "°" : "") + to, "");
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      category = tab.dataset.category;
      fillUnits();
      update();
    });
  });

  document.getElementById("swap").addEventListener("click", function () {
    const oldFrom = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = oldFrom;
    update();
  });

  input.addEventListener("input", update);
  fromSelect.addEventListener("change", update);
  toSelect.addEventListener("change", update);

  fillUnits();
  update();
}

// Lets us test the conversions with Node.js (ignored by the browser)
if (typeof module !== "undefined") module.exports = { convert };
