// 获取DOM元素
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 添加任务函数
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;
    
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">删除</button>
    `;
    
    taskList.appendChild(li);
    taskInput.value = '';
    
    // 添加删除功能
    li.querySelector('.delete-btn').addEventListener('click', () => li.remove());
}

// 事件监听
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => e.key === 'Enter' && addTask());