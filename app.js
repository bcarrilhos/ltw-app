// Elementos do DOM
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Carrega tarefas do localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Renderiza a lista de tarefas
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="complete-btn" onclick="toggleTask(${index})">
          ${task.completed ? 'Desfazer' : 'Concluir'}
        </button>
        <button class="delete-btn" onclick="deleteTask(${index})">Excluir</button>
      </div>
    `;
    taskList.appendChild(li);
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Adiciona nova tarefa com validação de campo vazio
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  taskInput.value = '';
  renderTasks();
});

// Marca tarefa como concluída/não concluída
window.toggleTask = (index) => {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
};

// Exclui tarefa
window.deleteTask = (index) => {
  tasks.splice(index, 1);
  renderTasks();
};

// Renderiza ao carregar a página
renderTasks();