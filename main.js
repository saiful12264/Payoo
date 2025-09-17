document
  .getElementById("add-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const availableBalance = parseInt(
      document.getElementById("available-balance").innerText
    );

    const addMoney = parseInt(document.getElementById("add-money").value);

    const availableBalanceValue = availableBalance + addMoney;

    document.getElementById("available-balance").innerText =
      availableBalanceValue;
  });

// toggle section start here

const addMoneyCard = document.getElementById("add-money-card");

const cashOutCard = document.getElementById("cash-out-card");

addMoneyCard.addEventListener("click", function () {
  const cashOutForm = document.getElementById("Cash-out-form");

  const addMoneyForm = document.getElementById("add-money-form");

  cashOutForm.style.display = "none";
  addMoneyForm.style.display = "block";
});

cashOutCard.addEventListener("click", function () {
  const cashOutForm = document.getElementById("Cash-out-form");

  const addMoneyForm = document.getElementById("add-money-form");

  cashOutForm.style.display = "block";
  addMoneyForm.style.display = "none";
});

//   toggle section is End

// Cash out Section start here



document.getElementById('cash-out-btn').addEventListener('click',function(e){
    e.preventDefault();
    const cashOutMoney = parseInt(document.getElementById("cash-out-money").value);

const availableBalanceCashout = parseInt(
  document.getElementById("available-balance").innerText
);

const total = availableBalanceCashout - cashOutMoney;

document.getElementById("available-balance").innerText = total;


})