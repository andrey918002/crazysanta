import { Package, Candy, Shirt, Gamepad2 } from 'lucide-react';

const CategoryIcon = ({ category, size = 32 }) => {
    switch (category) {
        case 'candy': return <Candy size={size} color="#e91e63" />;
        case 'clothes': return <Shirt size={size} color="#2196f3" />;
        case 'toy': return <Gamepad2 size={size} color="#4caf50" />;
        default: return <Package size={size} color="#9e9e9e" />;
    }
};

export default function GiftConveyor({ gifts }) {
    return (
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', padding: '10px' }}>
            {gifts.map((gift) => (
                <div
                    key={gift.id}
                    draggable // Делаем элемент перетаскиваемым
                    style={{
                        width: '100px',
                        height: '100px',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                        cursor: 'grab',
                        border: '2px solid #fff'
                    }}
                >
                    <CategoryIcon category={gift.category} />
                    <span style={{ fontSize: '10px', marginTop: '5px', textAlign: 'center' }}>{gift.name}</span>
                </div>
            ))}
        </div>
    );
}