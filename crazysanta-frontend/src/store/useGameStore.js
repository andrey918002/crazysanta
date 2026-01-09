import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import api from '../api/axios';

const useGameStore = create(
    persist(
        (set, get) => ({
            assistant: null,
            activeRecipients: [],
            giftQueue: [],
            currentGifts: [],
            round: 0,
            totalRounds: 0, // Добавили поле для хранения макс. кол-ва раундов
            loading: false,
            lastRoundDetails: null,
            timeLeft: 15,

            startGame: async (name) => {
                set({ loading: true });
                try {
                    const resAssistant = await api.post('/assistant', { name });
                    const resData = await api.get('/init-data');

                    const selectedRecipients = [...resData.data.recipients]
                        .sort(() => 0.5 - Math.random())
                        .slice(0, 3);

                    const allGifts = resData.data.gifts;

                    // Динамический расчет: берем только кратное 3 количество подарков
                    const maxPossibleGifts = Math.floor(allGifts.length / 3) * 3;
                    const calculatedTotalRounds = maxPossibleGifts / 3;

                    // Перемешиваем и обрезаем массив до кратного 3
                    const shuffledGifts = [...allGifts]
                        .sort(() => 0.5 - Math.random())
                        .slice(0, maxPossibleGifts)
                        .map(gift => ({
                            ...gift,
                            instanceId: Math.random()
                        }));

                    set({
                        assistant: resAssistant.data,
                        activeRecipients: selectedRecipients,
                        currentGifts: shuffledGifts.slice(0, 3),
                        giftQueue: shuffledGifts.slice(3),
                        round: 1,
                        totalRounds: calculatedTotalRounds, // Сохраняем расчетное значение
                        timeLeft: 15,
                        loading: false,
                        lastRoundDetails: null
                    });
                } catch (error) {
                    console.error("Start error:", error);
                    set({ loading: false });
                }
            },

            tick: () => {
                const { timeLeft } = get();
                if (timeLeft > 0) set({ timeLeft: timeLeft - 1 });
            },

            moveGift: (dragIndex, hoverIndex) => {
                const gifts = [...get().currentGifts];
                const draggedGift = gifts[dragIndex];
                gifts.splice(dragIndex, 1);
                gifts.splice(hoverIndex, 0, draggedGift);
                set({ currentGifts: gifts });
            },

            submitRound: async () => {
                const { assistant, activeRecipients, currentGifts } = get();
                if (!assistant) return;

                const pairs = currentGifts.map((gift, index) => ({
                    gift_id: gift.id,
                    recipient_id: activeRecipients[index].id
                }));

                try {
                    const response = await api.post('/give-batch-gifts', {
                        assistant_id: assistant.id,
                        pairs: pairs
                    });

                    set((state) => ({
                        assistant: { ...state.assistant, score: response.data.new_total_score },
                        lastRoundDetails: response.data.details,
                        timeLeft: 0
                    }));
                } catch (error) {
                    console.error("Submit error:", error);
                }
            },

            nextRound: () => {
                const { giftQueue, round, totalRounds } = get();

                // Проверка по динамическому количеству раундов
                if (round >= totalRounds) {
                    set({ round: 'finished', lastRoundDetails: null });
                } else {
                    set({
                        currentGifts: giftQueue.slice(0, 3),
                        giftQueue: giftQueue.slice(3),
                        round: round + 1,
                        lastRoundDetails: null,
                        timeLeft: 15
                    });
                }
            },

            endGame: () => {
                set({ round: 'finished', lastRoundDetails: null });
            },

            resetSession: async () => {
                const { assistant } = get();
                if (assistant) {
                    try { await api.delete(`/assistant/${assistant.id}`); } catch (e) {}
                }
                set({
                    assistant: null, activeRecipients: [], currentGifts: [],
                    giftQueue: [], round: 0, totalRounds: 0, lastRoundDetails: null, timeLeft: 15
                });
                localStorage.removeItem('santa-game-storage');
            }
        }),
        {
            name: 'santa-game-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);

export default useGameStore;