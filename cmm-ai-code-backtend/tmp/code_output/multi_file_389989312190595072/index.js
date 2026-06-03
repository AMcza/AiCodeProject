// 初始化任务数组
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// 渲染任务列表
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = tasks.map((task, index) => `
        <li class="task-item">
            <span>${task}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">删除</button>
        </li>
    `).join('');
}

// 添加新任务
document.getElementById('addBtn').addEventListener('click', () => {
    const input = document.getElementById('taskInput');
    const task = input.value.trim();
    if (task) {
        tasks.push(task);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        input.value = '';
        renderTasks();
    }
});

// 删除任务
function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// 初始渲染
renderTasks();