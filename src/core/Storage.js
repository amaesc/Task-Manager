export const Storage = {
    get(key, defaultValue = []) {
        return JSON.parse(localStorage.getItem(key)) || defaultValue;
    },
    set(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },
    getNextId(key) {
        const id = parseInt(localStorage.getItem(key) || '1');
        localStorage.setItem(key, String(id + 1));
        return id;
    }
};