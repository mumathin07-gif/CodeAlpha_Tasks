class TodoList {
    constructor() {
        this.tasks = this.loadFromLocalStorage();
        this.taskForm = document.getElementById('taskForm');
        this.taskInput = document.getElementById('taskInput');
        this.taskList = document.getElementById('taskList');
        this.taskCount = document.getElementById('taskCount');
        this.clearCompletedBtn = document.getElementById('clearCompleted');
        
        this.initEventListeners();
        this.renderTasks();
        this.updateTaskCount();
    }

    initEventListeners() {
        // Form submission
        this.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Clear completed tasks
        this.clearCompletedBtn.addEventListener('click', () => {
            this.clearCompletedTasks();
        });
    }

    addTask() {
        const taskText = this.taskInput.value.trim();
        
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date()
        };

        this.tasks.push(newTask);
        this.saveToLocalStorage();
        this.renderTasks();
        this.updateTaskCount();

        // Clear input
        this.taskInput.value = '';
        this.taskInput.focus();
    }

    toggleTaskStatus(id) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveToLocalStorage();
            this.renderTasks();
            this.updateTaskCount();
        }
    }

    editTask(id, newText) {
        const task = this.tasks.find(task => task.id === id);
        if (task && newText.trim() !== '') {
            task.text = newText.trim();
            this.saveToLocalStorage();
            this.renderTasks();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveToLocalStorage();
        this.renderTasks();
        this.updateTaskCount();
    }

    clearCompletedTasks() {
        this.tasks = this.tasks.filter(task => !task.completed);
        this.saveToLocalStorage();
        this.renderTasks();
        this.updateTaskCount();
    }

    renderTasks() {
        if (this.tasks.length === 0) {
            this.taskList.innerHTML = '<li class="no-tasks">No tasks yet. Add one above!</li>';
            return;
        }

        this.taskList.innerHTML = '';

        this.tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.dataset.id = task.id;

            li.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
                <div class="task-actions">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;

            const checkbox = li.querySelector('.task-checkbox');
            const taskText = li.querySelector('.task-text');
            const editBtn = li.querySelector('.edit-btn');
            const deleteBtn = li.querySelector('.delete-btn');

            checkbox.addEventListener('change', () => {
                this.toggleTaskStatus(task.id);
            });

            taskText.addEventListener('dblclick', () => {
                this.startEditing(li, task.id, task.text);
            });

            editBtn.addEventListener('click', () => {
                this.startEditing(li, task.id, task.text);
            });

            deleteBtn.addEventListener('click', () => {
                this.deleteTask(task.id);
            });

            this.taskList.appendChild(li);
        });
    }

    startEditing(taskElement, taskId, currentText) {
        const taskText = taskElement.querySelector('.task-text');
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.className = 'edit-input';
        editInput.value = currentText;

        taskText.replaceWith(editInput);
        
        editInput.focus();
        editInput.select();

        const saveEdit = () => {
            this.editTask(taskId, editInput.value);
        };

        editInput.addEventListener('blur', saveEdit);
        editInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                saveEdit();
            }
        });
    }

    updateTaskCount() {
        const remainingTasks = this.tasks.filter(task => !task.completed).length;
        this.taskCount.textContent = `${remainingTasks} task${remainingTasks !== 1 ? 's' : ''} remaining`;
    }

    saveToLocalStorage() {
        localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
    }

    loadFromLocalStorage() {
        const stored = localStorage.getItem('todoTasks');
        return stored ? JSON.parse(stored) : [];
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoList();
});