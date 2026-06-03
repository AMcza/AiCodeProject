// 任务管理 - 6行
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = tasks.map((task, i) => `
        <li class="${task.completed ? 'completed' : ''}">
            <span onclick="toggleTask(${i})">${task.text}</span>
            <span class="delete-btn" onclick="deleteTask(${i})">×</span>
        </li>
    `).join('');
}

function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim()) {
        tasks.push({text: input.value.trim(), completed: false});
        input.value = '';
        saveAndRender();
    }
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

renderTasks();