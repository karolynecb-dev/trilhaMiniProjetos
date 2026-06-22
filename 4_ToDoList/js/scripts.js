// Elementos do DOM

const taskInput = document.querySelector("#add-border input"); // onde digitamos
const addTaskBtn = document.getElementById("add-btn"); // botão de adicionar tarefa
const tasksBoard = document.getElementById("tasks-board"); // quadro de tarefas
const noTasksMessage = document.getElementById("no-tasks"); // ícone "+" padrão

// Contadores

const totalTasksSpan = document.querySelector("#total-tasks span"); // número total de tarefas
const tasksDoneSpan = document.querySelector("#tasks-done span"); // número total de tarefas concluídas

// Variáveis de Armazenamento de números atuais

let totalTasksCount = 0;
let tasksDoneCount = 0;

////////////////////////////

// Função para atualizar os números na tela

function updateCounters() {

    // associando as variáveis de armazenamento ao html
    totalTasksSpan.innerText = totalTasksCount;
    tasksDoneSpan.innerText = tasksDoneCount;
    
    // se não houver nenhuma tarefa, aparece o ícone "+" padrão, evidenciando que não há tarefas adicionadas
    // fazemos isso com a classe "hidden"
    if (totalTasksCount === 0){
        noTasksMessage.classList.remove("hidden");
    } else {
        noTasksMessage.classList.add("hidden");
    }    
}

// Função para criar a tarefa

function createTask(taskText) {

    // 1 - criando o retângulo principal que armazena a tarefa
    const taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

    // 2 - criando a div que armazena o botão de check e o nome da tarefa
    const startTask = document.createElement("div");
    startTask.classList.add("start-task");

    // 3 - criando o botão de check vazio
    const checkTaskBtn = document.createElement("div");
    checkTaskBtn.classList.add("check-task");

    // 4 - criando o texto da tarefa
    const taskSpan = document.createElement("span");
    taskSpan.innerText = taskText; // do input diretamente para cá

    // 5 - criando a div com o botão da lixeira
    const eraseTaskBtn = document.createElement("div");
    eraseTaskBtn.classList.add("erase-task");
    
    // 6 - criando o ícone da lixeira e colocando dentro do botão da lixeira
    const trashIcon = document.createElement("i");
    trashIcon.classList.add("ph", "ph-trash");
    eraseTaskBtn.appendChild(trashIcon);

    // juntando tudo nas divs
    startTask.appendChild(checkTaskBtn);
    startTask.appendChild(taskSpan);

    taskItem.appendChild(startTask);
    taskItem.appendChild(eraseTaskBtn);

    //////////////////

    // eventos dos botões

    // variável do check da tarefa
    let isCompleted = false;

    // evento de marcar como feita
    checkTaskBtn.addEventListener("click", () => {
        isCompleted = !isCompleted; // invertendo o estado, falso para verdadeiro

        if(isCompleted) {
            // pinta o fundo de verde
            checkTaskBtn.style.backgroundColor = "#6ecb8a";
            checkTaskBtn.style.borderColor = "#6ecb8a";

            // colocando o ícone do check
            checkTaskBtn.innerHTML = '<i class="ph ph-check" style="color: white; font-size: 12px; font-weight: bold;"></i>';

            // aplicando o risco no texto da tarefa
            taskSpan.style.textDecoration = "line-through";
            taskSpan.style.color = "#838383";
            tasksDoneCount++;
        } else {
            // removendo a cor de fundo e voltando a borda original 
            checkTaskBtn.style.backgroundColor = "transparent";
            checkTaskBtn.style.borderColor = "#a058a7";

            // esvaziando o interior do quadradinho
            checkTaskBtn.innerHTML = "";

            // removendo o risco do texto
            taskSpan.style.textDecoration = "none";
            taskSpan.style.color = "#a058a7";
            tasksDoneCount--;
        }

        // atualizando os números na tela
        updateCounters();
    });

    // excluindo tarefa
    eraseTaskBtn.addEventListener("click", () => {

        // se a tarefa estava marcada como concluída antes de ser apagada,
        // precisamos deminuir o contador de concluídas
        if(isCompleted) {
            tasksDoneCount--;
        }

        totalTasksCount--; // diminui o total de tarefas
        updateCounters(); // atualiza os números na tela
        taskItem.remove(); // deleta a tarefa do html
    });

    // colocando a tarefa dentro do quadro
    tasksBoard.appendChild(taskItem);
}

// evento de adicionar

addTaskBtn.addEventListener("click", (e) => {
    e.preventDefault(); // impede recarregar a página

    const text = taskInput.value.trim(); // pega o texto do usuário e corta espaços em branco sobrando

    if (text !== "") {
        createTask(text); // chama a função de criar a tarefa
        totalTasksCount++; // aumenta o contador de tarefas
        updateCounters(); // atualiza os contadores

        taskInput.value = ""; // limpa o input
        taskInput.focus(); // foco no input novamente
    }
});

updateCounters();