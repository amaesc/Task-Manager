import { Storage } from '../../core/Storage.js';
import { EventBus } from '../../core/EventBus.js';

export const ProjectStore = {
    init() {
        if (!localStorage.getItem('projects')) {
            Storage.set('projects', [
                { id: 1, name: 'Proyecto Demo', description: 'Proyecto de ejemplo' },
                { id: 2, name: 'Proyecto Alpha', description: 'Proyecto importante' },
                { id: 3, name: 'Proyecto Beta', description: 'Proyecto secundario' }
            ]);
        }
        if (!localStorage.getItem('nextProjectId')) {
            localStorage.setItem('nextProjectId', '4');
        }
    },
    
    getAll() {
        return Storage.get('projects');
    },

    add(project) {
        const projects = this.getAll();
        project.id = Storage.getNextId('nextProjectId');
        projects.push(project);
        Storage.set('projects', projects);
        
        EventBus.publish('PROJECTS_CHANGED', projects);
        return project.id;
    },

    update(id, updatedProject) {
        const projects = this.getAll();
        const index = projects.findIndex(p => p.id === id);
        
        if (index !== -1) {
            updatedProject.id = id;
            projects[index] = updatedProject;
            Storage.set('projects', projects);
            EventBus.publish('PROJECTS_CHANGED', projects);
            return true;
        }
        return false;
    },

    delete(id) {
        const projects = this.getAll();
        const filtered = projects.filter(p => p.id !== id);
        Storage.set('projects', filtered);
        EventBus.publish('PROJECTS_CHANGED', filtered);
    }
};