import { useEffect } from 'react'
import useGameStore from './store/useGameStore'
import WelcomeScreen from './components/WelcomeScreen'
import GameWorld from './components/GameWorld';
import './App.css'; // Импорт нашего чистого CSS

function App() {
    const { assistant, loading, fetchInitData } = useGameStore();

    useEffect(() => {
        if (typeof fetchInitData === 'function') fetchInitData();
    }, [fetchInitData]);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '100px', fontSize: '24px' }}>🎄 Загрузка...</div>;

    if (!assistant) return <WelcomeScreen />;

    return (
        <div style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '20px',
            boxSizing: 'border-box'
        }}>
            <div style={{ width: '100%', maxWidth: '1100px' }}>
                <header style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '2px solid #eee',
                    paddingBottom: '20px',
                    marginBottom: '40px'
                }}>
                    <h1 style={{ margin: 0, color: '#d42426', fontSize: '32px', fontWeight: '800' }}>
                        🎅 Мастерская Санты
                    </h1>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        backgroundColor: '#fff',
                        padding: '10px 25px',
                        borderRadius: '50px',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                        border: '1px solid #e0e0e0'
                    }}>
                        <div style={{ fontSize: '16px', color: '#666' }}>
                            Помощник: <strong style={{ color: '#007bff' }}>{assistant.name}</strong>
                        </div>
                        <div style={{ width: '1px', height: '25px', backgroundColor: '#ddd' }}></div>
                        <div style={{ fontSize: '18px', fontWeight: '800', color: '#d42426' }}>
                            Баллы: {assistant.score}
                        </div>
                    </div>
                </header>

                <main style={{ width: '100%' }}>
                    <GameWorld />
                </main>
            </div>
        </div>
    );
}

export default App;