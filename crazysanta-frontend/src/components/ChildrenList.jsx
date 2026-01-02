import { User } from 'lucide-react';
import useGameStore from '../store/useGameStore';

export default function ChildrenList({ children }) {
    // Достаем метод взаимодействия с API из нашего хранилища
    const giveGift = useGameStore((state) => state.giveGift);

    if (!children) return <div>Загрузка списка детей...</div>;

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    };

    const handleDrop = async (e, childId) => {
        e.preventDefault();
        const giftId = e.dataTransfer.getData("giftId");

        // Убираем визуальную подсветку сразу после сброса
        e.currentTarget.style.backgroundColor = 'white';
        e.currentTarget.style.borderColor = '#eee';

        // Вызываем логику вручения подарка
        // Мы используем Number(giftId), так как из dataTransfer данные приходят строкой
        const result = await giveGift(Number(giftId), childId);

        if (result) {
            // Пока используем обычный alert для обратной связи от ребенка
            // В следующем шаге заменим это на красивые всплывающие сообщения
            alert(`${result.dialog}\n(Получено очков: ${result.points_earned})`);
        }
    };

    return (
        <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '10px' }}>
            {children.map((child) => (
                <div
                    key={child.id}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, child.id)}
                    onDragEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f0fff0';
                        e.currentTarget.style.borderColor = '#4caf50';
                    }}
                    onDragLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'white';
                        e.currentTarget.style.borderColor = '#eee';
                    }}
                    style={{
                        minWidth: '140px',
                        padding: '15px',
                        backgroundColor: 'white',
                        borderRadius: '10px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        textAlign: 'center',
                        border: '2px solid #eee',
                        transition: 'all 0.3s ease',
                        cursor: 'default'
                    }}
                >
                    <User size={40} color="#333" style={{ marginBottom: '10px' }} />
                    <div style={{ fontWeight: 'bold' }}>{child.name}</div>
                    <div style={{ fontSize: '11px', color: '#666', marginTop: '5px' }}>
                        Ждет подарок...
                    </div>
                </div>
            ))}
        </div>
    );
}