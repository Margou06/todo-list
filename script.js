// Массив для хранения задач
let tasks = [];

// Получаем элементы DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCountSpan = document.getElementById('taskCount');

// Функция для отображения задач
function renderTasks() {
    taskList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        
        // Чекбокс для отметки выполнения
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(index));
        
        // Текст задачи
        const taskText = document.createElement('span');
        taskText.className = `task-text ${task.completed ? 'completed' : ''}`;
        taskText.textContent = task.text;
        
        // Добавляем двойной клик для редактирования
        taskText.addEventListener('dblclick', () => editTask(index));
        
        // Кнопка удаления
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '✖';
        deleteBtn.addEventListener('click', () => deleteTask(index));
        
        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
    
    // Обновляем счетчик задач
    taskCountSpan.textContent = tasks.length;
}

// Функция добавления задачи
function addTask() {
    const text = taskInput.value.trim();
    
    if (text === '') {
        alert('Пожалуйста, введите текст задачи!');
        return;
    }
    
    tasks.push({
        text: text,
        completed: false
    });
    
    taskInput.value = '';
    renderTasks();
    saveToLocalStorage();
}

// Функция переключения статуса задачи
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
    saveToLocalStorage();
}

// Функция удаления задачи
function deleteTask(index) {
    if (confirm('Вы уверены, что хотите удалить эту задачу?')) {
        tasks.splice(index, 1);
        renderTasks();
        saveToLocalStorage();
    }
}

// Функция редактирования задачи
function editTask(index) {
    const newText = prompt('Редактировать задачу:', tasks[index].text);
    if (newText !== null && newText.trim() !== '') {
        tasks[index].text = newText.trim();
        renderTasks();
        saveToLocalStorage();
    }
}

// Функция очистки всех задач
function clearAllTasks() {
    if (confirm('Удалить все задачи? Это действие нельзя отменить!')) {
        tasks = [];
        renderTasks();
        saveToLocalStorage();
    }
}

// Функция для фильтрации задач
function filterTasks(filter) {
    const allTasks = document.querySelectorAll('.task-item');
    allTasks.forEach((task, index) => {
        // Находим соответствующий индекс задачи в массиве
        const taskIndex = Array.from(task.parentNode.children).indexOf(task);
        if (taskIndex < tasks.length) {
            const isCompleted = tasks[taskIndex].completed;
            
            switch(filter) {
                case 'active':
                    task.style.display = isCompleted ? 'none' : 'flex';
                    break;
                case 'completed':
                    task.style.display = isCompleted ? 'flex' : 'none';
                    break;
                default:
                    task.style.display = 'flex';
            }
        }
    });
}

// Сохранение задач в localStorage
function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Загрузка задач из localStorage
function loadFromLocalStorage() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved);
        renderTasks();
    }
}

// Обработчики событий
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Обработчики для фильтров
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterTasks(filter);
    });
});

// Кнопка очистки всех задач
const clearBtn = document.getElementById('clearBtn');
if (clearBtn) {
    clearBtn.addEventListener('click', clearAllTasks);
}

// Загружаем сохраненные задачи при запуске
loadFromLocalStorage();