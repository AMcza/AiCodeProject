// 任务记录工具 - 总行数: 19行
document.addEventListener('DOMContentLoaded', function() {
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
            <button class="delete-btn">×</button>
        `;
        
        taskList.appendChild(li);
        taskInput.value = '';
        
        // 删除任务事件
        li.querySelector('.delete-btn').addEventListener('click', function() {
            li.remove();
        });
    }
    
    // 事件监听
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addTask();
    });
});