// DOM elements
const taskForm = document.getElementById('task-form');
const taskTitleInput = document.getElementById('task-title');
const taskDescriptionInput = document.getElementById('task-description');
const taskDueInput = document.getElementById('task-due');
const tasksContainer = document.getElementById('tasks-container');

// Array to store tasks
let tasks = [];

// Function to add a new task
function addTask(event) {
    event.preventDefault(); // Prevent form submission
    
    // Get input values
    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();
    const dueDate = taskDueInput.value;
    
    // Validate title and due date
    if (!title || !dueDate) {
        alert('Please fill in the task title and due date.');
        return;
    }
    
    // Create task object
    const task = {
        id: Date.now(), // Unique ID based on timestamp
        title: title,
        description: description,
        dueDate: dueDate,
        completed: false
    };
    
    // Add to tasks array
    tasks.push(task);
    
    // Clear form inputs
    taskTitleInput.value = '';
    taskDescriptionInput.value = '';
    taskDueInput.value = '';
    
    // Render tasks
    renderTasks();
}

// Function to render tasks to the DOM
function renderTasks() {
    // Clear current tasks in container
    tasksContainer.innerHTML = '';
    
    // Loop through tasks array and create HTML for each
    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'task-item';
        taskElement.dataset.id = task.id;
        
        // Format due date for display
        const dueDateFormatted = new Date(task.dueDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        taskElement.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <p>${task.description || 'No description provided.'}</p>
                <p class="due-date">Due: ${dueDateFormatted}</p>
            </div>
            <button class="delete-btn">Delete</button>
        `;
        
        // Add event listener to delete button
        const deleteBtn = taskElement.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => deleteTask(task.id));
        
        // Append to container
        tasksContainer.appendChild(taskElement);
    });
}

// Function to delete a task
function deleteTask(id) {
    // Filter out the task with the given ID
    tasks = tasks.filter(task => task.id !== id);
    
    // Re-render tasks
    renderTasks();
}

// Event listener for form submission
taskForm.addEventListener('submit', addTask);

// Initial render (in case there are any tasks in localStorage or similar)
renderTasks();