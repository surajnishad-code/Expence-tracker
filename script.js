let add = document.querySelector('.add');
let formsec = document.querySelector('.form-di')
let del = document.querySelector('.delete');
let form = document.querySelector('.form');
let maon = document.querySelector('.main');

add.addEventListener('click', () => {
  formsec.style.display = 'flex'
})

del.addEventListener('click', () => {
  formsec.style.display = 'none'
});

formsec.addEventListener('click', () => {
  formsec.style.display = 'none'
});

form.addEventListener('click', (e) => {
  e.stopPropagation()
});

// document.getElementById("transactions").addEventListener('submit', (e) =>{
//     e.preventDefault()
// })

let submit = document.querySelector('.sub');
let bal = document.querySelector('#bal')
let inc = document.querySelector('#inc')
let expence = document.querySelector('#exp')
let trannsac = document.querySelector('#transac');
let typ = document.querySelector('#type');
let amt = document.querySelector('#amt');
let descr = document.querySelector('#inpu');
let catego = document.querySelector("#catge");
let allTracs = document.querySelector('.all-trancs');
let date = document.querySelector('.datee')
let wrldCUrren = document.querySelector('#wrld-curren');


let tra = 0;
let balanceee = 0
let expen = 0;
let inco = 0;
let myChart;
let currency = "";

window.addEventListener("load", () => {
  // Restore totals
  balanceee = parseFloat(localStorage.getItem("balance")) || 0;
  inco = parseFloat(localStorage.getItem("income")) || 0;
  expen = parseFloat(localStorage.getItem("expense")) || 0;
  tra = parseInt(localStorage.getItem("transactionsCount")) || 0;

  // Update UI
  bal.textContent = `${currency} ${balanceee}`;
  inc.textContent = `${currency} ${inco}`;
  expence.textContent = `${currency} ${expen}`;
  trannsac.textContent = tra;

  // Restore transactions list
  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  transactions.forEach(tx => renderTransaction(tx));

  // Restore chart
  rebuildChart();
});



function renderTransaction(tx) {
  let divv = document.createElement("div");
  divv.classList.add("hed-vals");
  divv.innerHTML = `
    <div class="bixe"><h4>${tx.date}</h4></div>
    <div class="bixe"><h4>${tx.descr}</h4></div>
    <div class="bixe"><h4 class="bg-dark">${tx.catego}</h4></div>
    <div class="bixe"><h4>${currency} ${tx.amt}</h4></div>
  `;
  allTracs.appendChild(divv);
}

function rebuildChart() {
  const ctx = document.getElementById("myChart");
  if (myChart) myChart.destroy();
  myChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Income", "Expenses"],
      datasets: [{
        label: "Income VS Expenses",
        data: [inco, expen],
        borderWidth: 1
      }]
    },
    options: {
      scales: { y: { beginAtZero: true } }
    }
  });
}




submit.addEventListener('click', (e) => {
  e.preventDefault();
  let typval = typ.value;
  let amtVal = parseFloat(amt.value);
  console.log(amtVal);

  if (wrldCUrren.value == 'rupee') {
    currency = "₹";
  } else if (wrldCUrren.value == 'dollar') {
    currency = "$";
  } else if (wrldCUrren.value == 'euro') {
    currency = "€"
  }




  if (typval == 'in') {
    balanceee += amtVal
    inco += amtVal;
    bal.textContent = ` ${currency} ${balanceee}`;
    inc.textContent = ` ${currency} ${inco}`;
  } else if (typval == 'us') {
    balanceee -= amtVal
    bal.textContent = balanceee;
    expen += amtVal;
    expence.textContent = ` ${currency} ${expen}`
  }

  localStorage.setItem("balance", balanceee);
  localStorage.setItem("income", inco);
  localStorage.setItem("expense", expen);


  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  transactions.push({
    date: date.value,
    descr: descr.value,
    catego: catego.value,
    amt: amtVal,
    type: typval
  });
  localStorage.setItem("transactions", JSON.stringify(transactions));

  tra++;
  trannsac.textContent = tra;
  localStorage.setItem("transactionsCount", tra);

  let divv = document.createElement('div');
  divv.classList.add('hed-vals');

  divv.innerHTML += ` <div class="bixe"><h4> ${date.value} </h4></div>
                <div class="bixe">
                    <h4> ${descr.value} </h4>
                </div>
                <div class="bixe ">
                    <h4 class="bg-dark"> ${catego.value} </h4>
                </div>
                <div class="bixe">
                    <h4> ${currency} ${amtVal} </h4>
                </div>
                <div class="bixe boxImg">
                    <img src="assets/pencil.png" alt="">
                    <img src="assets/delete.png" alt="">
                </div>`


  allTracs.appendChild(divv);



  amt.value = "";
  descr.value = "";
  catego.value = "";
  typ.value = "";

  formsec.style.display = 'none';


  const ctx = document.getElementById('myChart');

  if (myChart) {
    myChart.destroy();
  }

  myChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Income', 'Expences'],
      datasets: [{
        label: 'Income VS Expences',
        data: [inco, expen],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });


})

function myFunction() {
  var element = document.querySelector('.main')
  var element2 = document.querySelector('.nav')
  var element3 = document.querySelector('.hed')
  var element4 = document.getElementsByTagName('body')

  element.classList.toggle("light");
  element2.classList.toggle("light");
  element3.classList.toggle("light");
  element4.classList.toggle("light");
}

let setBtn = document.querySelector('.sett')
let dashBtn = document.querySelector('.dash')
let setsec = document.querySelector('.settin')


setBtn.addEventListener('click', () => {
  maon.classList.remove("visible");
  maon.classList.add("hidden");

  setsec.classList.remove("hidden");
  setsec.classList.add("visible");
});

dashBtn.addEventListener('click', () => {
  setsec.classList.remove("visible");
  setsec.classList.add("hidden");

  maon.classList.remove("hidden");
  maon.classList.add("visible");
})

let reset = document.querySelector('.reset');

reset.addEventListener('click', () => {
  localStorage.clear();

  bal.textContent = "";
  inc.textContent = "";
  expence.textContent = "";
  trannsac.textContent = "0";
  allTracs.innerHTML = "";
  if (myChart) myChart.destroy();
})