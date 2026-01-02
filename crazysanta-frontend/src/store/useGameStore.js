import { create } from 'zustand';
import api from '../api/axios';

const useGameStore = create((set) => ({
    gifts: [],
    recipients: [],
    scoring: null,
    assistant: null, // Сюда запишем ответ от БД {id, name, score}
    loading: false,

    // 1. Загружаем конфиг с бэкенда
    fetchInitData: async () => {
        set({ loading: true });
        try {
            const response = await api.get('/init-data');
            set({
                gifts: response.data.gifts,
                recipients: response.data.recipients,
                scoring: response.data.scoring,
                loading: false
            });
        } catch (error) {
            console.error("Ошибка загрузки конфига:", error);
            set({ loading: false });
        }
    },

    // 2. Регистрируем помощника в базе
    registerAssistant: async (name) => {
        try {
            const response = await api.post('/assistant', { name });
            set({ assistant: response.data });
            return response.data;
        } catch (error) {
            console.error("Ошибка регистрации:", error);
        }
    }
}));

export default useGameStore;