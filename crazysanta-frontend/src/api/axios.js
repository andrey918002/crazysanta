import axios from 'axios';

const instance = axios.create({
    // Адрес твоего Laravel (проверь, что он совпадает с тем, что дает php artisan serve)
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

export default instance;