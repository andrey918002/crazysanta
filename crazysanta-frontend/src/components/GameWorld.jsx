import GiftConveyor from './GiftConveyor';
import ChildrenList from './ChildrenList';
import useGameStore from '../store/useGameStore';

export default function GameWorld() {
    // Достаем recipients (получателей) вместо children
    const { gifts, recipients } = useGameStore();

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '20px' }}>
            <section>
                <h3 style={{ borderLeft: '4px solid #d42426', paddingLeft: '10px' }}>Children Waiting:</h3>
                {/* Передаем recipients в пропс children */}
                <ChildrenList children={recipients} />
            </section>

            <section style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '15px', border: '2px dashed #ccc' }}>
                <h3 style={{ textAlign: 'center', color: '#666' }}>Gift Conveyor Belt</h3>
                <GiftConveyor gifts={gifts} />
            </section>
        </div>
    );
}