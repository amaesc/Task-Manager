import { Storage } from '../../core/Storage.js';

export const AuthStore = {
    init() {
        if (!localStorage.getItem('users')) {
            Storage.set('users', [
                { id: 1, username: 'admin', password: 'admin' },
                { id: 2, username: 'user1', password: 'user1' }
            ]);
        }
    },
    getUsers() {
        return Storage.get('users');
    },
    authenticate(username, password) {
        const users = this.getUsers();
        return users.find(u => u.username === username && u.password === password) || null;
    }
};