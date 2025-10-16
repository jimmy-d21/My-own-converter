// Dom
const amountInputEl = document.querySelector("#amount");
const currencyFromEl = document.querySelector(".select-from");
const currencyToEl = document.querySelector(".select-to");
const formEl = document.querySelector(".form")
const convertResultEl = document.querySelector(".convert-result");

formEl.addEventListener("submit", handleSubmit);

function handleSubmit(e) {
    e.preventDefault();
    console.log(1+1);
}