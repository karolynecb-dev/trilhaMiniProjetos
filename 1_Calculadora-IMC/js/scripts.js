// passos
// 1. Capturar os valores
// 2. Calcular o IMC com a fórmula: peso / (altura * altura)
// 3. Encontrar o objeto correspondente no array dadosImc
// 4. Exibir o resultado no #result-container

// API esporádica

const IMCdata = [
  {
    min: 0,
    max: 18.4,
    classificacao: "Magreza",
    info: "Seu peso está abaixo do normal.",
    grauObesidade: "0",
    corDestaque: "#64B5F6"
  },
  {
    min: 18.5,
    max: 24.9,
    classificacao: "Normal",
    info: "Parabéns, você está no seu peso ideal!",
    grauObesidade: "0",
    corDestaque: "#81C784"
  },
  {
    min: 25.0,
    max: 29.9,
    classificacao: "Sobrepeso",
    info: "Você está um pouco acima do peso ideal.",
    grauObesidade: "I",
    corDestaque: "#FFD54F"
  },
  {
    min: 30.0,
    max: 39.9,
    classificacao: "Obesidade",
    info: "Atenção! Cuidado com a sua saúde.",
    grauObesidade: "II",
    corDestaque: "#E57373"
  },
  {
    min: 40.0,
    max: 999.0,
    classificacao: "Obesidade Grave",
    info: "Alerta vermelho! Procure um médico.",
    grauObesidade: "III",
    corDestaque: "#D32F2F"
  }
];

// elements
const calcBtn = document.querySelector("#execute");
const cleanBtn = document.querySelector("#clean");

const weightInput = document.querySelector("#weight-input");
const heightInput = document.querySelector("#height-input");

// functions
function cleanInputs () {
    weightInput.value = "";
    heightInput.value = "";

    document.querySelector("#result-container").innerHTML = "";
}

function calcIMC (weight, height) {
  return weight / (height * height);
}
// vai receber peso e altura e retornar o valor do imc

function findData (imc) {
  return IMCdata.find(item => imc >= item.min && imc <= item.max);
}
// o find() vai percorrer cada objeto e retornar o primeiro que satisfazer a condição

function showResult (imc, data) {
  const resultContainer = document.querySelector("#result-container");

  resultContainer.innerHTML = `
    <div id="result-box" style="border-left: 4px solid ${data.corDestaque};">
            <p id="result-imc">
                IMC: <strong>${imc}</strong>
            </p>
            <p id="result-class" style="color: ${data.corDestaque};">
                ${data.classificacao}
            </p>
            <p id="result-info">
                ${data.info}
            </p>
        </div>
  `;
}


// events

cleanBtn.addEventListener("click", (e) => {
    e.preventDefault();
    cleanInputs();
})

calcBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const weight = parseFloat(weightInput.value);
  const height = parseFloat(heightInput.value);

  // validação
  if (!weight || !height || weight <= 0 || height <= 0){
    alert("Por favor, insira valores válidos para peso e altura.")
    return;
    // função é interrompida se os dados forem inválidos
  }

  const imc = calcIMC(weight, height).toFixed(2);
  const data = findData(parseFloat(imc));

  showResult(imc, data);

  // .toFixed(2) formata o resultado com 2 casa decimais
  // parseFloat converte a string em número decimal
})