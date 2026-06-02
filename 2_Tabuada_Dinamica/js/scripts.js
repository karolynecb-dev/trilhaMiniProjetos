// Variáveis

let numberBtn = document.querySelector("#number-btn");
let clearBtn = document.querySelector("#clear-btn");

let numberInput = document.querySelector("#number-input");

let tableContainer = document.querySelector("#table-container");

// Funções

function clearInputs () {
    numberInput.value = "";
    tableContainer.innerHTML = '<i class="ph ph-hourglass"></i>';
} 

function showResults (num) {

    tableContainer.innerHTML = "";

    let column1 = `<div class="table-column">`
    for(let i = 1; i <= 5; i++) {
        let result = num * i;
        column1 += `<p>${num} x ${i} = ${result}</p>`

        }
    column1 += `</div>`;

    let column2 = `<div class="table-column">`;
    for(let i = 6; i <= 10; i++) {
        let result = num * i;
        column2 += `<p>${num} x ${i} = ${result}</p>`;
    }
    column2 += `</div>`;

    tableContainer.innerHTML = `
        <div class="table-storage">
            ${column1}
            ${column2}
        </div>
    `;
}

// Eventos

clearBtn.addEventListener("click", (e) => {
    e.preventDefault();

    clearInputs();
})

numberBtn.addEventListener("click", (e) => {
    e.preventDefault();

    let numValue = parseInt(numberInput.value);

    if(!numValue || numValue <= 0){
        alert("Por favor, digite um número acima de 0!");
        return;
    }

    showResults(numValue);
})