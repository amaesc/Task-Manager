import { AuthStore } from './AuthStore.js';
import { EventBus } from '../../core/EventBus.js';

export const AuthUI = {
    currentUser: null,

    init() {
        AuthStore.init();
        document.getElementById('loginBtn').addEventListener('click', () => this.login());
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
    },

    login() {
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        const validUser = AuthStore.authenticate(user, pass);

        if (validUser) {
            this.currentUser = validUser;
            document.getElementById('loginPanel').style.display = 'none';
            document.getElementById('mainPanel').style.display = 'block';
            document.getElementById('currentUser').textContent = validUser.username;
            
            // Broadcast that a user logged in so other modules can load their data
            EventBus.publish('USER_LOGGED_IN', validUser); 
        } else {
            alert('Credenciales inválidas');
        }
    },

    logout() {
        this.currentUser = null;
        document.getElementById('loginPanel').style.display = 'block';
        document.getElementById('mainPanel').style.display = 'none';
        EventBus.publish('USER_LOGGED_OUT');
    }
};