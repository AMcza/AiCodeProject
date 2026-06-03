// 任务记录管理器 - 主JavaScript文件

// 任务数据模型
class Task {
    constructor(id, title, description, priority, completed = false, createdAt = new Date()) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority; // 'low', 'medium', 'high'
        this.completed = completed;
        this.createdAt = createdAt;
    }
}

// 应用状态
const state = {
    tasks: [],
    currentFilter: 'all'
};

// DOM元素引用
const DOM = {
    taskForm: document.getElementById('taskForm'),
    taskTitle: document.getElementById('taskTitle'),
    taskDescription: document.getElementById('taskDescription'),
    taskPriority: document.getElementById('taskPriority'),
    taskList: document.getElementById('taskList'),
    totalTasks: document.getElementById('totalTasks'),
    completedTasks: document.getElementById('completedTasks'),
    pendingTasks: document.getElementById('pendingTasks'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    currentYear: document.getElementById('currentYear')
};

// 初始化应用
function initApp() {
    // 设置当前年份
    DOM.currentYear.textContent = new Date().getFullYear();
    
    // 从本地存储加载任务
    loadTasksFromStorage();
    
    // 渲染任务列表
    renderTasks();
    
    // 更新统计信息
    updateStats();
    
    // 设置事件监听器
    setupEventListeners();
}

// 从本地存储加载任务
function loadTasksFromStorage() {
    const savedTasks = localStorage.getItem('taskManagerTasks');
    if (savedTasks) {
        try {
            const parsedTasks = JSON.parse(savedTasks);
            // 将普通对象转换为Task实例
            state.tasks = parsedTasks.map(task => new Task(
                task.id,
                task.title,
                task.description,
                task.priority,
                task.completed,
                new Date(task.createdAt)
            ));
        } catch (error) {
            console.error('加载任务数据失败:', error);
            state.tasks = [];
        }
    }
}

// 保存任务到本地存储
function saveTasksToStorage() {
    localStorage.setItem('taskManagerTasks', JSON.stringify(state.tasks));
}

// 设置事件监听器
function setupEventListeners() {
    // 表单提交事件
    DOM.taskForm.addEventListener('submit', handleFormSubmit);
    
    // 筛选按钮点击事件
    DOM.filterButtons.forEach(button => {
        button.addEventListener('click', handleFilterClick);
    });
}

// 处理表单提交
function handleFormSubmit(event) {
    event.preventDefault();
    
    // 获取表单数据
    const title = DOM.taskTitle.value.trim();
    const description = DOM.taskDescription.value.trim();
    const priority = DOM.taskPriority.value;
    
    // 验证标题
    if (!title) {
        alert('请输入任务标题');
        DOM.taskTitle.focus();
        return;
    }
    
    // 创建新任务
    const newTask = new Task(
        Date.now(), // 使用时间戳作为ID
        title,
        description,
        priority
    );
    
    // 添加到任务列表
    state.tasks.unshift(newTask);
    
    // 保存到本地存储
    saveTasksToStorage();
    
    // 重新渲染任务列表
    renderTasks();
    
    // 更新统计信息
    updateStats();
    
    // 重置表单
    DOM.taskForm.reset();
    DOM.taskPriority.value = 'medium'; // 重置优先级选择
    
    // 显示成功消息
    showNotification('任务添加成功！');
}

// 处理筛选按钮点击
function handleFilterClick(event) {
    const filter = event.target.dataset.filter;
    
    // 更新当前筛选状态
    state.currentFilter = filter;
    
    // 更新按钮活动状态
    DOM.filterButtons.forEach(button => {
        if (button.dataset.filter === filter) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    
    // 重新渲染任务列表
    renderTasks();
}

// 切换任务完成状态
function toggleTaskCompletion(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        
        // 保存到本地存储
        saveTasksToStorage();
        
        // 重新渲染任务列表
        renderTasks();
        
        // 更新统计信息
        updateStats();
        
        // 显示通知
        const status = task.completed ? '已完成' : '标记为待完成';
        showNotification(`任务 "${task.title}" ${status}`);
    }
}

// 删除任务
function deleteTask(taskId) {
    // 确认删除
    if (!confirm('确定要删除这个任务吗？')) {
        return;
    }
    
    const taskIndex = state.tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
        const taskTitle = state.tasks[taskIndex].title;
        
        // 从数组中移除任务
        state.tasks.splice(taskIndex, 1);
        
        // 保存到本地存储
        saveTasksToStorage();
        
        // 重新渲染任务列表
        renderTasks();
        
        // 更新统计信息
        updateStats();
        
        // 显示通知
        showNotification(`任务 "${taskTitle}" 已删除`);
    }
}

// 渲染任务列表
function renderTasks() {
    // 清空当前任务列表
    DOM.taskList.innerHTML = '';
    
    // 根据当前筛选器过滤任务
    let filteredTasks = [];
    
    switch (state.currentFilter) {
        case 'completed':
            filteredTasks = state.tasks.filter(task => task.completed);
            break;
        case 'pending':
            filteredTasks = state.tasks.filter(task => !task.completed);
            break;
        default: // 'all'
            filteredTasks = [...state.tasks];
    }
    
    // 如果没有任务，显示空状态
    if (filteredTasks.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        
        let message = '';
        switch (state.currentFilter) {
            case 'completed':
                message = '暂无已完成的任务';
                break;
            case 'pending':
                message = '暂无待完成的任务';
                break;
            default:
                message = '暂无任务，请添加您的第一个任务！';
        }
        
        emptyState.innerHTML = `
            <p class="empty-icon">📝</p>
            <p>${message}</p>
        `;
        
        DOM.taskList.appendChild(emptyState);
        return;
    }
    
    // 渲染每个任务
    filteredTasks.forEach(task => {
        const taskElement = createTaskElement(task);
        DOM.taskList.appendChild(taskElement);
    });
}

// 创建任务元素
function createTaskElement(task) {
    const taskElement = document.createElement('div');
    taskElement.className = `task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`;
    taskElement.dataset.taskId = task.id;
    
    // 格式化日期
    const formattedDate = task.createdAt.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
    
    // 优先级显示文本
    const priorityText = {
        'high': '高优先级',
        'medium': '中优先级',
        'low': '低优先级'
    }[task.priority];
    
    taskElement.innerHTML = `
        <div class="task-checkbox">
            <input type="checkbox" ${task.completed ? 'checked' : ''}>
        </div>
        <div class="task-content">
            <h3 class="task-title">${escapeHtml(task.title)}</h3>
            ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
            <div class="task-meta">
                <span class="created-date">创建于: ${formattedDate}</span>
                <span class="priority-badge">${priorityText}</span>
            </div>
        </div>
        <div class="task-actions">
            <button class="delete-btn" title="删除任务">🗑️</button>
        </div>
    `;
    
    // 添加事件监听器
    const checkbox = taskElement.querySelector('.task-checkbox input');
    checkbox.addEventListener('change', () => toggleTaskCompletion(task.id));
    
    const deleteBtn = taskElement.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => deleteTask(task.id));
    
    return taskElement;
}

// 更新统计信息
function updateStats() {
    const total = state.tasks.length;
    const completed = state.tasks.filter(task => task.completed).length;
    const pending = total - completed;
    
    DOM.totalTasks.textContent = total;
    DOM.completedTasks.textContent = completed;
    DOM.pendingTasks.textContent = pending;
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-weight: 600;
        transform: translateX(150%);
        transition: transform 0.3s ease-out;
    `;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 显示通知
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // 3秒后移除通知
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 简单的HTML转义函数，防止XSS攻击
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', initApp);