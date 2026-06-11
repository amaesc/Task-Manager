import { ProjectStore } from './ProjectStore.js';
import { EventBus } from '../../core/EventBus.js';

export const ProjectUI = {
    init() {
        ProjectStore.init();

        // Bind UI buttons (Ensure these IDs exist in your index.html!)
        document.getElementById('addProjectBtn')?.addEventListener('click', () => this.addProject());
        document.getElementById('updateProjectBtn')?.addEventListener('click', () => this.updateProject());
        document.getElementById('deleteProjectBtn')?.addEventListener('click', () => this.deleteProject());

        // React to global events
        EventBus.subscribe('USER_LOGGED_IN', () => this.renderProjects());
        EventBus.subscribe('PROJECTS_CHANGED', () => this.renderProjects());
    },

    addProject() {
        const name = document.getElementById('projectName').value;
        if (!name) return alert('El nombre es requerido');

        ProjectStore.add({
            name: name,
            description: document.getElementById('projectDescription').value || ''
        });

        this.clearForm();
        alert('Proyecto agregado');
    },

    updateProject() {
        const name = document.getElementById('projectName').value;
        if (!name) return alert('Selecciona un proyecto de la tabla');

        // Legacy matching by name (since the old UI didn't track hidden IDs)
        const project = ProjectStore.getAll().find(p => p.name === name);
        if (!project) return alert('Proyecto no encontrado');

        ProjectStore.update(project.id, {
            name: name,
            description: document.getElementById('projectDescription').value || ''
        });

        this.clearForm();
        alert('Proyecto actualizado');
    },

    deleteProject() {
        const name = document.getElementById('projectName').value;
        if (!name) return alert('Selecciona un proyecto de la tabla');

        const project = ProjectStore.getAll().find(p => p.name === name);
        if (!project) return alert('Proyecto no encontrado');

        if (confirm(`¿Eliminar proyecto: ${project.name}?`)) {
            ProjectStore.delete(project.id);
            this.clearForm();
            alert('Proyecto eliminado');
        }
    },

    renderProjects() {
        const projects = ProjectStore.getAll();
        const tbody = document.getElementById('projectsTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        projects.forEach(project => {
            const row = document.createElement('tr');
            
            // Replicate old behavior: clicking a row fills the form
            row.addEventListener('click', () => {
                document.getElementById('projectName').value = project.name;
                document.getElementById('projectDescription').value = project.description || '';
            });

            row.innerHTML = `
                <td>${project.id}</td>
                <td>${project.name}</td>
                <td>${project.description || ''}</td>
            `;
            tbody.appendChild(row);
        });
    },

    clearForm() {
        document.getElementById('projectName').value = '';
        document.getElementById('projectDescription').value = '';
    }
};