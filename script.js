// Получить элементы DOM
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const clearAllBtn = document.getElementById('clear-all-btn');

// Функция для сохранения задач в localStorage
function saveTasks() {
    const tasks = [];
    const taskItems = taskList.querySelectorAll('.task-item');
    taskItems.forEach(item => {
        const text = item.querySelector('.task-text').textContent;
        const completed = item.classList.contains('completed');
        tasks.push({ text, completed });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Функция для загрузки задач из localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => {
        addTaskFromData(task.text, task.completed);
    });
}

// Функция для добавления задачи из данных
function addTaskFromData(text, completed = false) {
    // Создать элемент списка
    const li = document.createElement('li');
    li.className = 'task-item';
    if (completed) {
        li.classList.add('completed');
    }

    // Создать чекбокс
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = completed;
    checkbox.addEventListener('change', toggleTask);

    // Создать текст задачи
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;

    // Создать кнопку удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', deleteTask);

    // Добавить элементы в li
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Добавить li в список
    taskList.appendChild(li);
}

// Функция для добавления задачи
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Пожалуйста, введите задачу!');
        return;
    }

    addTaskFromData(taskText);

    // Сохранить задачи
    saveTasks();

    // Очистить поле ввода
    taskInput.value = '';
}

// Функция для переключения состояния задачи
function toggleTask(event) {
    const li = event.target.parentElement;
    li.classList.toggle('completed');
    // Сохранить задачи
    saveTasks();
}

// Функция для удаления задачи
function deleteTask(event) {
    const li = event.target.parentElement;
    taskList.removeChild(li);
    // Сохранить задачи
    saveTasks();
}

// Функция для удаления всех задач
function clearAllTasks() {
    taskList.innerHTML = '';
    localStorage.removeItem('tasks');
}

// Добавить обработчик события для кнопки добавления
addBtn.addEventListener('click', addTask);

// Добавить обработчик для Enter в поле ввода
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Добавить обработчик для кнопки удаления всех задач
clearAllBtn.addEventListener('click', clearAllTasks);

// Загрузить задачи при загрузке страницы
document.addEventListener('DOMContentLoaded', loadTasks);