import { User } from 'lucide-react';
import useGameStore from '../store/useGameStore';

export default function ChildrenList({ recipients }) {
    const lastRoundDetails = useGameStore((state) => state.lastRoundDetails);

    return (
        <div style={{ display: 'flex', gap: '80px', justifyContent: 'center', marginBottom: '60px', alignItems: 'flex-end', minHeight: '240px', width: '100%' }}>
            {recipients.map((child, index) => (
                <div key={child.id} style={{ position: 'relative', width: '160px', textAlign: 'center' }}>
                    {lastRoundDetails && lastRoundDetails[index] && (
                        <div style={{
                            position: 'absolute', bottom: '120%', left: '50%', transform: 'translateX(-50%)',
                            width: '210px', backgroundColor: 'white', borderRadius: '15px', padding: '12px',
                            border: `2px solid ${lastRoundDetails[index].points >= 0 ? '#28a745' : '#d42426'}`,
                            boxShadow: '0 8px 25px rgba(0,0,0,0.15)', zIndex: 20, fontSize: '13px'
                        }}>
                            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                                {lastRoundDetails[index].points > 0 ? '😊' : '☹️'} {lastRoundDetails[index].mood}
                            </div>
                            <div style={{ fontStyle: 'italic', marginBottom: '8px' }}>"{lastRoundDetails[index].dialog}"</div>
                            <div style={{ fontWeight: '800', color: lastRoundDetails[index].points >= 0 ? '#28a745' : '#d42426', borderTop: '1px solid #eee', paddingTop: '5px' }}>
                                {lastRoundDetails[index].points >= 0 ? `+${lastRoundDetails[index].points}` : lastRoundDetails[index].points} баллов
                            </div>
                            <div style={{ position: 'absolute', top: '100%', left: '50%', marginLeft: '-10px', borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderTop: `10px solid ${lastRoundDetails[index].points >= 0 ? '#28a745' : '#d42426'}` }} />
                        </div>
                    )}
                    <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e0e0e0' }}>
                        <div style={{ backgroundColor: '#f8f9fa', borderRadius: '50%', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                            <User size={32} color="#95a5a6" />
                        </div>
                        <div style={{ fontWeight: '700' }}>{child.name}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}