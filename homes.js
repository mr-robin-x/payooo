// togoling function.............................................................

function Toggle(id) {
  const togclass = document.getElementsByClassName("toging");
  for (const tog of togclass) {
    tog.style.display = "none";
  }
  const dis = document.getElementById(id);
  dis.style.display = "block";
}
// parseint function. value...................
function integerss(id) {
  const ids = document.getElementById(id);
  const idr = ids.value;
  const fin = parseInt(idr);
  return fin;
}
// just function. value...................
function value(id) {
  const ids = document.getElementById(id);
  const idr = ids.value;

  return idr;
}

// function for innertext
function inners(id) {
  const ids = document.getElementById(id);
  const idr = ids.innerText;

  return idr;
}
// blank function
function empty(id) {
  document.getElementById(id).value = "";
  return;
}
// send---money----section......................................................................................................
document.getElementById("add_money").addEventListener("click", function () {
  Toggle("add-money");
});
document.getElementById("cash_out").addEventListener("click", function () {
  Toggle("cash-out");
});
document
  .getElementById("Transfer_money")
  .addEventListener("click", function () {
    Toggle("transfer-money");
  });
document.getElementById("bonus").addEventListener("click", function () {
  Toggle("get-bonus");
});
document.getElementById("pay_bill").addEventListener("click", function () {
  Toggle("pay-bill");
});
document
  .getElementById("transaction-id")
  .addEventListener("click", function () {
    Toggle("trans");
  });
document.getElementById("bt-add-money").addEventListener("click", function (e) {
  e.preventDefault();

  const ins = integerss("amountadd");
  const tk = inners("balance");

  if (value("pick") === "pick a bank") {
    alert("please select a bank ");
    return;
  }
  if (value("add-money-input").length !== 11) {
    alert("Please enter 11 digit bank account number");
    return;
  }
  if (value("add-pin").length !== 4) {
    alert("Enter valid 4 digit pin");
    return;
  }

  if (ins > 0) {
    const new_bal = ins + parseInt(tk);
    document.getElementById("balance").innerText = new_bal;

    alert(`${ins} Money Added Successful ✅✅`);
  } else {
    alert("please insert valid amount");
    return;
  }
  const data = {
    Name: "Add Money",
    date: new Date().toLocaleTimeString(),
  };
  transaction.push(data);
  empty("pick");
  empty("add-money-input");
  empty("amountadd");
  empty("add-pin");
});
//cash out section .................................................................................................
document.getElementById("bt-cash--out").addEventListener("click", function (e) {
  e.preventDefault();

  if (value("cash-out-id").length !== 11) {
    alert("Please enter 11 digit agent number");
    return;
  }
  if (value("wid-pin").length !== 4) {
    alert("Enter valid 4 digit pin");
    return;
  }
  const ins = integerss("wid-amount");
  const tk = inners("balance");
  if (ins > 0) {
    const new_bal = parseInt(tk) - ins;
    document.getElementById("balance").innerText = new_bal;
  } else {
    alert("please insert valid amount");
    return;
  }
  alert(`${ins} Amount Withdraw Successful ✅✅`);
  const data = {
    Name: "Cash Out",
    date: new Date().toLocaleTimeString(),
  };
  transaction.push(data);
  empty("cash-out-id");
  empty("wid-amount");
  empty("wid-pin");
});
// Transfer Money ................................................................................................................
document
  .getElementById("bt-transfer-money")
  .addEventListener("click", function (e) {
    e.preventDefault();
    if (value("ac").length !== 11) {
      alert("Please enter 11 digit agent number");
      return;
    }
    if (value("t-pass").length !== 4) {
      alert("Enter valid 4 digit pin");
      return;
    }
    const ins = integerss("t-amount");
    const tk = inners("balance");
    if (ins > 0) {
      const new_bal = parseInt(tk) - ins;
      document.getElementById("balance").innerText = new_bal;
    } else {
      alert("please insert valid amount");
      return;
    }
    alert(`Transfer Money ${ins}  Successful ✅✅`);
    const data = {
      Name: "Transfer Money",
      date: new Date().toLocaleTimeString(),
    };
    transaction.push(data);
    empty("ac");
    empty("t-amount");
    empty("t-pass");
  });

// get bonus.............................................................................
document.getElementById("bt-get-bonus").addEventListener("click", function (e) {
  e.preventDefault();
  const ins = parseInt("500");
  console.log(ins);
  const tk = inners("balance");
  if (value("code") === "robin") {
    const new_bal = parseInt(tk) + ins;
    document.getElementById("balance").innerText = new_bal;

    alert(`Payment ${ins} Successful ✅✅`);
  } else {
    alert("please insert valid amount");
    return;
  }
  const data = {
    Name: "Get Bonus",
    date: new Date().toLocaleTimeString(),
  };
  transaction.push(data);
  empty("code");
});
//pay bill...............................................................................
document.getElementById("bt-pay-bill").addEventListener("click", function (e) {
  e.preventDefault();

  const ins = integerss("a-pay");
  const tk = inners("balance");

  if (value("pay") === "select one") {
    alert("please select one");
    return;
  }
  if (value("ac-p").length !== 11) {
    alert("Please enter 11 digit biller account number");
    return;
  }
  if (value("p-p").length !== 4) {
    alert("Enter valid 4 digit pin");
    return;
  }

  if (ins > 0) {
    const new_bal = parseInt(tk) - ins;
    document.getElementById("balance").innerText = new_bal;

    alert(`Payment ${ins} Successful ✅✅`);
  } else {
    alert("please insert valid amount");
    return;
  }
  const data = {
    Name: "Pay Bill",
    date: new Date().toLocaleTimeString(),
  };
  transaction.push(data);
  empty("pay");
  empty("ac-p");
  empty("a-pay");
  empty("p-p");
});
// Transaction...Toggle...Toggle.apply.
const transaction = [];
document
  .getElementById("transaction-id")
  .addEventListener("click", function () {
    const transactionContainer = document.getElementById(
      "transaction-container"
    );
    for (const dayta of transaction) {
      const div = document.createElement("div");
      div.innerHTML = `<div
      class="flex justify-between items-center bg-white rounded-2xl p-4 w-[402px] mx-auto mb-3"
    >
      <div class="flex gap-4">
        <div
          class="bg-slate-200 rounded-full h-12 w-12 flex justify-center items-center"
        >
          <img src="./asset/wallet1.png" alt="" />
        </div>
        <div>
          <h2 class="font-semibold text-base text-[#080808] opacity-70">
            ${dayta.Name}
          </h2>
          <p class="font-[400] text-[12px] text-[#080808] opacity-70">${dayta.date}</p>
        </div>
      </div>
      <div>
        <i class="fa-solid fa-ellipsis-vertical"></i>
      </div>
    </div>`;
      transactionContainer.appendChild(div);
    }
  });
