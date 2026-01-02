import { create } from 'zustand';
import api from '../api/axios';

const useGameStore = create((set, get) => ({
    gifts: [],
    recipients: [],
    scoring: null,
    assistant: null, // {id, name, score}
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
    },

    // 3. Логика вручения подарка
    giveGift: async (giftId, recipientId) => {
        const { assistant } = get();
        if (!assistant) return;

        try {
            const response = await api.post('/give-gift', {
                gift_id: giftId,
                recipient_id: recipientId,
                assistant_id: assistant.id
            });

            // Обновляем очки помощника локально на основе ответа от сервера
            set((state) => ({
                assistant: {
                    ...state.assistant,
                    score: response.data.new_total_score
                }
            }));

            return response.data; // Возвращаем данные (очки, эмоцию, диалог) для UI
        } catch (error) {
            console.error("Ошибка при вручении подарка:", error);
        }
    },

    // 4. Завершение сессии (удаление игрока)
    finishSession: async () => {
        const { assistant } = get();
        if (!assistant) return;

        try {
            await api.delete(`/assistant/${assistant.id}`);
            // Полностью сбрасываем состояние помощника, что вернет нас на экран WelcomeScreen
            set({ assistant: null });
        } catch (error) {
            console.error("Ошибка при завершении сессии:", error);
        }
    }
}));

export default useGameStore;