import { Storage } from '../../core/Storage.js';
import { EventBus } from '../../core/EventBus.js';

export const TaskStore = {
    init() {
        if (!localStorage.getItem('tasks')) Storage.set('tasks', []);
        if (!localStorage.getItem('nextTaskId')) localStorage.setItem('nextTaskId', '1');
    },
    getAll() {
        return Storage.get('tasks');
    },
    add(task) {
        const tasks = this.getAll();
        task.id = Storage.getNextId('nextTaskId');
        task.createdAt = new Date().toISOString();
        tasks.push(task);
        Storage.set('tasks', tasks);
        
        // Let other modules (like History or Notifications) know
        EventBus.publish('TASK_CREATED', task);
        return task.id;
    }
    // update(), delete(), etc. go here...
};