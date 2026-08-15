// INSIRA ESTE BLOCO NA LINHA 1 DO SEU SCRIPT.JS
const modo = document.querySelector('#modo');
const temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'light') {
    document.body.classList.add('light');
    modo.checked = true;
}

modo.addEventListener('click', () => {
    document.body.classList.toggle('light');

    if (document.body.classList.contains('light')) {
        localStorage.setItem('tema', 'light');
    } else {
        localStorage.setItem('tema', 'dark');
    }
});





// ==========================================================================
// 1. MAPEAMENTO DE ELEMENTOS DO HTML
// ==========================================================================
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const taskCounter = document.getElementById('task-counter');

// ==========================================================================
// 2. FUNÇÃO QUE ATUALIZA O BALÃO CONTADOR
// ==========================================================================
function updateCounter() {
    // Procura na tela as li (.todo-item) que NÃO têm a classe 'completed'
    const pendingTasks = document.querySelectorAll('.todo-item:not(.completed)').length;
    // Injeta o número no balão do HTML
    taskCounter.textContent = pendingTasks;
}

// ==========================================================================
// 3. FUNÇÃO PARA CRIAR E ADICIONAR TAREFAS
// ==========================================================================
function addTask(event) {
    // Evita que o formulário recarregue a página inteira ao enviar
    event.preventDefault();

    // Captura o texto e apaga espaços em branco sobrando nas pontas
    const taskText = todoInput.value.trim();
    if (taskText === "") return; // Se estiver vazio, cancela a operação

    // Cria a tag <li> na memória do computador
    const li = document.createElement('li');
    li.classList.add('todo-item'); // Vincula a classe do CSS nela

    // AJUSTADO: Injeta a estrutura exata usando o quadrado com check original do seu HTML
    li.innerHTML = `
        <div class="task-content">
            <span class="checkbox-icon">
            <i class="ph ph-check-square"></i>
            </span>
            <span class="task-text">${taskText}</span>
        </div>
        <button class="delete-btn">
            <i class="ph ph-trash"></i>
        </button>
    `;

    // ----------------======================================================
    // DETECTOR DE CLIQUE: ALTERNAR ENTRE CONCLUÍDO / ATIVO
    // ----------------======================================================
    const taskContent = li.querySelector('.task-content');
    taskContent.addEventListener('click', () => {
        // Coloca a classe '.completed' se não tem, tira se já tem
        li.classList.toggle('completed');

        // Recalcula o número de pendências lá em cima imediatamente
        updateCounter();
    });

    // ----------------======================================================
    // DETECTOR DE CLIQUE: EXCLUIR DA LISTA
    // ----------------======================================================
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        li.remove(); // Remove a tag <li> inteira da página
        updateCounter(); // Recalcula o contador
    });

    // Coloca a tarefa criada dentro do contêiner <ul> no seu HTML
    todoList.appendChild(li);

    // Limpa o campo de texto e joga o cursor piscante de volta nele
    todoInput.value = "";
    todoInput.focus();

    // Atualiza o contador informando a nova tarefa ativa
    updateCounter();
}

// ==========================================================================
// 4. INICIALIZADORES DO APLICATIVO
// ==========================================================================
// Escuta o formulário: se clicar no '+' ou bater Enter, chama a função addTask
todoForm.addEventListener('submit', addTask);

// Roda uma vez ao abrir o site para garantir que comece mostrando zerow
updateCounter();