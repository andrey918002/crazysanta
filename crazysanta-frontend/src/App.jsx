import { useEffect } from 'react'
import useGameStore from './store/useGameStore'
import WelcomeScreen from './components/WelcomeScreen'
import GameWorld from './components/GameWorld';

function App() {
    const { assistant, fetchInitData, loading } = useGameStore();

    useEffect(() => {
        fetchInitData();
    }, [fetchInitData]);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading magic...</div>;

    // Если помощник еще не зарегистрирован — показываем экран приветствия
    if (!assistant) {
        return <WelcomeScreen />;
    }

    // Если зарегистрирован — показываем основной интерфейс игры
    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                <h2 style={{ margin: 0 }}>🎅 Santa's Workshop</h2>
                <div style={{ textAlign: 'right' }}>
                    <div>Helper: <strong>{assistant.name}</strong></div>
                    <div style={{ color: '#d42426', fontSize: '20px' }}>Score: {assistant.score}</div>
                </div>
            </header>

            <main>
                <GameWorld />
            </main>
        </div>
    )
}

export default App;
