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

  
}
