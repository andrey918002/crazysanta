import { useEffect } from 'react'
import useGameStore from './store/useGameStore'

function App() {
    const { gifts, fetchInitData, loading } = useGameStore();

    useEffect(() => {
        fetchInitData();
    }, [fetchInitData]);

    if (loading) return <h1>Magic is loading...</h1>;

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <h1>🎅 Santa's Workshop API Test</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <section>
                    <h2>Gifts from Laravel:</h2>
                    <ul>
                        {gifts.map(gift => (
                            <li key={gift.id}>{gift.name} <strong>({gift.type})</strong></li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    )
}

export default App;
