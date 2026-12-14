// App de Lista de Tarefas Web
(function() {
    'use strict';

    let tasks = [];
    let currentFilter = 'all';

    const taskInput = document.getElementById('taskInput');
    const taskDate = document.getElementById('taskDate');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function init() {
        loadTasks();
        renderTasks();
        setupEventListeners();
    }

    function setupEventListeners() {
        addTaskBtn.addEventListener('click', addTask);
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addTask();
        });

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                renderTasks();
            });
        });
    }

    function loadTasks() {
        try {
            const stored = localStorage.getItem('tasks');
            if (stored) {
                tasks = JSON.parse(stored);
            }
        } catch (e) {
            console.error('Erro ao carregar tarefas:', e);
            tasks = [];
        }
    }

    function saveTasks() {
        try {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } catch (e) {
            console.error('Erro ao salvar tarefas:', e);
        }
    }

    function addTask() {
        const title = taskInput.value.trim();
        const date = taskDate.value;

        if (!title) {
            alert('Digite um título para a tarefa');
            return;
        }

        const task = {
            id: Date.now(),
            title,
            date,
            completed: false,
            createdAt: new Date().toISOString()
        };

        tasks.push(task);
        saveTasks();
        renderTasks();

        taskInput.value = '';
        taskDate.value = '';
    }

    function toggleTask(id) {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        }
    }

    function deleteTask(id) {
        if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
        }
    }

    function editTask(id) {
        const task = tasks.find(t => t.id === id);
        if (!task) return;

        const newTitle = prompt('Editar tarefa:', task.title);
        if (newTitle === null) return;

        const newTitleTrimmed = newTitle.trim();
        if (!newTitleTrimmed) {
            alert('Título não pode ser vazio');
            return;
        }

        task.title = newTitleTrimmed;
        saveTasks();
        renderTasks();
    }

    function getFilteredTasks() {
        switch (currentFilter) {
            case 'pending':
                return tasks.filter(t => !t.completed);
            case 'completed':
                return tasks.filter(t => t.completed);
            default:
                return tasks;
        }
    }

    function renderTasks() {
        const filtered = getFilteredTasks();
        taskList.innerHTML = '';

        if (filtered.length === 0) {
            taskList.innerHTML = '<li class="task-item empty">Nenhuma tarefa encontrada</li>';
            return;
        }

        filtered.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item' + (task.completed ? ' completed' : '');
            li.innerHTML = '<div class="task-content">' +
                '<input type="checkbox" class="task-checkbox" ' + (task.completed ? 'checked' : '') + '>' +
                '<span class="task-title">' + escapeHtml(task.title) + '</span>' +
                (task.date ? '<span class="task-date">' + formatDate(task.date) + '</span>' : '') +
                '</div>' +
                '<div class="task-actions">' +
                '<button class="edit-btn">Editar</button>' +
                '<button class="delete-btn">Excluir</button>' +
                '</div>';

            li.querySelector('.task-checkbox').addEventListener('change', () => toggleTask(task.id));
            li.querySelector('.edit-btn').addEventListener('click', () => editTask(task.id));
            li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));

            taskList.appendChild(li);
        });
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function formatDate(dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        return date.toLocaleDateString('pt-BR');
    }

    init();
})();
