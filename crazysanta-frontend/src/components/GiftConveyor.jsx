import { Package, Utensils, Rocket, Shirt, CupSoda } from 'lucide-react';
import useGameStore from '../store/useGameStore';

const CategoryIcon = ({ category }) => {
    // Приводим к нижнему регистру для надежности
    const type = category?.toLowerCase();

    switch (type) {
        case 'еда':
            return <Utensils size={30} color="#e67e22" />; // Оранжевый для еды
        case 'одежда':
            return <Shirt size={30} color="#2196f3" />;    // Синий для одежды
        case 'игрушки':
            return <Rocket size={30} color="#4caf50" />;   // Зеленый для игрушек
        case 'напитки':
            return <CupSoda size={30} color="#9b59b6" />;  // Фиолетовый для напитков
        // Оставил старые варианты на всякий случай
        case 'candy':
            return <Candy size={30} color="#e91e63" />;
        default:
            return <Package size={30} color="#9e9e9e" />;
    }
};

export default function GiftConveyor() {
    const { currentGifts, moveGift } = useGameStore();

    const handleDragStart = (e, index) => {
        e.dataTransfer.setData("dragIndex", index);
    };

    const handleDrop = (e, hoverIndex) => {
        e.preventDefault();
        const dragIndex = e.dataTransfer.getData("dragIndex");
        if (dragIndex !== undefined && dragIndex !== hoverIndex.toString()) {
            moveGift(parseInt(dragIndex), hoverIndex);
        }
    };

    return (
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', padding: '20px', backgroundColor: '#333', borderRadius: '15px' }}>
            {currentGifts.map((gift, index) => (
                <div
                    key={gift.instanceId}
                    draggable
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, index)}
                    style={{
                        width: '120px',
                        height: '120px',
                        backgroundColor: '#fff',
                        borderRadius: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'grab',
                        border: '3px solid #d42426',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
                    }}
                >
                    <CategoryIcon category={gift.type} />
                    <span style={{ fontSize: '12px', marginTop: '8px', fontWeight: 'bold', textAlign: 'center' }}>{gift.name}</span>
                    <div style={{ fontSize: '10px', color: '#999' }}>Position {index + 1}</div>
                </div>
            ))}
        </div>
    );
}