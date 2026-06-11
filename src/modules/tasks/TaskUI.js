import { TaskStore } from './TaskStore.js';
import { EventBus } from '../../core/EventBus.js';

export const TaskUI = {
    init() {
        TaskStore.init();
        document.getElementById('addTaskBtn').addEventListener('click', () => this.addTask());
        
        // Listen to global events
        EventBus.subscribe('USER_LOGGED_IN', () => this.renderTasks());
        EventBus.subscribe('TASK_CREATED', () => this.renderTasks());
    },

    addTask() {
        const title = document.getElementById('taskTitle').value;
        if (!title) return alert('El título es requerido');

        TaskStore.add({
            title: title,
            status: 'Pendiente',
            // ... gather other DOM values
        });
        
        this.clearForm();
    },

    renderTasks() {
        const tasks = TaskStore.getAll();
        const tbody = document.getElementById('tasksTableBody');
        tbody.innerHTML = '';

        tasks.forEach(task => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${task.id}</td>
                <td>${task.title}</td>
                <td>${task.status}</td>
            `;
            tbody.appendChild(row);
        });
    },

    clearForm() {
        document.getElementById('taskTitle').value = '';
    }
};