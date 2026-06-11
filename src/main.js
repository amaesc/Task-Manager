import { AuthUI } from './modules/auth/AuthUI.js';
import { TaskUI } from './modules/tasks/TaskUI.js';
import { ProjectUI } from './modules/projects/ProjectUI.js';
import { EventBus } from './core/EventBus.js';

// Global Tab Navigation Manager
function initTabs() {
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // 1. Remove active class from all tabs and buttons
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            document.querySelectorAll('.tab-button').forEach(b => {
                b.classList.remove('active');
            });
            
            // 2. Add active class to the clicked button
            const target = e.target;
            target.classList.add('active');
            
            // 3. Find the corresponding tab content and activate it
            const tabName = target.getAttribute('data-tab'); 
            const tabElement = document.getElementById(tabName + 'Tab');
            
            if (tabElement) {
                tabElement.classList.add('active');
                // Broadcast that the tab changed, in case modules need to refresh their specific views
                EventBus.publish('TAB_CHANGED', tabName);
            }
        });
    });
}

// Application Bootstrapper
document.addEventListener('DOMContentLoaded', () => {
    // Initialize standard UI logic
    initTabs();
    
    // Initialize Feature Modules
    AuthUI.init();
    TaskUI.init();
    ProjectUI.init();

    // Optionally: As you refactor the rest of the old app (Comments, History, etc.), 
    // you'll import their UI classes here and call .init() on them.
});