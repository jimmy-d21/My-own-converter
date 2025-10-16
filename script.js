import exchangeRates from "./exchangeRate.js";

// DOM elements
const amountInputEl = document.querySelector("#amount");
const currencyFromEl = document.querySelector(".select-from");
const currencyToEl = document.querySelector(".select-to");
const formEl = document.querySelector(".form");
const convertResultEl = document.querySelector(".convert-result");

// Render <option> elements
function renderSelectOptions() {
  let html = "";
  exchangeRates.forEach((rate) => {
    html += `<option value="${rate.code}">${rate.code}</option>`;
  });
  currencyFromEl.innerHTML = html;
  currencyToEl.innerHTML = html;
}
renderSelectOptions();

// Handle form submit
formEl.addEventListener("submit", (e) => handleSubmit(e));

async function handleSubmit(e) {
  e.preventDefault();

  const amount = Number(amountInputEl.value);
  if (!amount) {
    alert("Please input any amount");
    return;
  }

  const from = currencyFromEl.value;
  const to = currencyToEl.value;

  // Get the rate between currencies
  const convertedAmount = await convertCurrency(amount, from, to);

  if (convertedAmount === null) {
    convertResultEl.textContent = "Conversion failed 😢";
  } else {
    convertResultEl.textContent = `${amount.toLocaleString()} ${from} = ${convertedAmount.toLocaleString()} ${to}`;
  }
}

// Convert currency
async function convertCurrency(amount, from, to) {
  try {
    // Fetch rates from base currency
    const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const data = await response.json();

    // Access rate directly from response
    const rateTo = data.rates[to];

    if (!rateTo) {
      console.error("Currency not found:", to);
      return null;
    }

    return amount * rateTo; // Conversion result
  } catch (err) {
    console.error("Error fetching rate:", err);
    return null;
  }
}
