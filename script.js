// Select DOM elements
const amountInput = document.getElementById("amount");
const termInput = document.getElementById("term");
const rateInput = document.getElementById("rate");
const calcBtn = document.querySelector(".calc-repayments");
const clearBtn = document.getElementById("clearBtn");

// Result sections
const emptyResults = document.querySelector(".empty-results");
const resultsBox = document.querySelector(".results");
const monthlyResult = document.getElementById("monthly");
const totalResult = document.getElementById("total");

// RADIO BUTTONS
const mortgageTypes = document.getElementsByName("mortgage-type");

function getSelectedType() {
  for (let i = 0; i < mortgageTypes.length; i++) {
    if (mortgageTypes[i].checked) {
      return mortgageTypes[i].value;
    }
  }
  return null;
}

// CALCULATE REPAYMENT
calcBtn.addEventListener("click", () => {
  const amount = parseFloat(amountInput.value);
  const term = parseFloat(termInput.value);
  const rate = parseFloat(rateInput.value) / 100;
  const type = getSelectedType();

  if (!amount || !term || !rate || !type) {
    alert("Please fill in all fields and select a mortgage type.");
    return;
  }

  const monthlyRate = rate / 12;
  const months = term * 12;

  let monthlyPayment, totalPaid;

  if (type === "Repayment") {
    // Full repayment mortgage formula
    monthlyPayment =
      (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    totalPaid = monthlyPayment * months;
  } else {
    // Interest-only mortgage
    monthlyPayment = amount * monthlyRate;
    totalPaid = monthlyPayment * months;
  }

  // Display results
  monthlyResult.textContent = `€${monthlyPayment.toFixed(2)}`;
  totalResult.nextElementSibling.textContent = `€${totalPaid.toFixed(2)}`;

  emptyResults.classList.add("hidden");
  resultsBox.classList.remove("hidden");
});

// CLEAR ALL
clearBtn.addEventListener("click", () => {
  amountInput.value = "";
  termInput.value = "";
  rateInput.value = "";

  mortgageTypes.forEach((radio) => (radio.checked = false));

  resultsBox.classList.add("hidden");
  emptyResults.classList.remove("hidden");
});
