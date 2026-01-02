import { User } from 'lucide-react';

export default function ChildrenList({ children }) {
    return (
        <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '10px' }}>
            {children.map((child) => (
                <div key={child.id} style={{
                    minWidth: '120px',
                    padding: '15px',
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    textAlign: 'center',
                    border: '1px solid #eee'
                }}>
                    <User size={40} color="#333" style={{ marginBottom: '10px' }} />
                    <div style={{ fontWeight: 'bold' }}>{child.name}</div>
                    <div style={{ fontSize: '12px', color: '#d42426', marginTop: '5px' }}>
                        Wants: <strong>{child.wish_category}</strong>
                    </div>
                </div>
            ))}
        </div>
    );
}