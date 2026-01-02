import { useEffect } from 'react'
import useGameStore from './store/useGameStore'
import WelcomeScreen from './components/WelcomeScreen'
import GameWorld from './components/GameWorld';

function App() {
    // Достаем нужные данные и метод сброса сессии из хранилища
    const { assistant, fetchInitData, loading, finishSession } = useGameStore();

    useEffect(() => {
        fetchInitData();
    }, [fetchInitData]);

    // Обработчик завершения игры
    const handleFinish = async () => {
        const confirmed = window.confirm(
            `Отличная работа, ${assistant.name}!\nВаш итоговый счет: ${assistant.score}\n\nЗавершить смену? (Данные будут удалены)`
        );

        if (confirmed) {
            await finishSession();
        }
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading magic...</div>;

    // 1. Экран входа (если assistant === null)
    if (!assistant) {
        return <WelcomeScreen />;
    }

    // 2. Основной экран игры
    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '2px solid #eee',
                paddingBottom: '15px'
            }}>
                <div>
                    <h2 style={{ margin: 0 }}>🎅 Santa's Workshop</h2>
                    <button
                        onClick={handleFinish}
                        style={{
                            marginTop: '8px',
                            padding: '4px 12px',
                            fontSize: '12px',
                            backgroundColor: '#f8f9fa',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            color: '#666'
                        }}
                    >
                        Завершить смену
                    </button>
                </div>

                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '14px', color: '#555' }}>
                        Helper: <strong>{assistant.name}</strong>
                    </div>
                    <div style={{
                        color: '#d42426',
                        fontSize: '28px',
                        fontWeight: 'bold',
                        margin: '5px 0'
                    }}>
                        Score: {assistant.score}
                    </div>
                </div>
            </header>

            <main>
                <GameWorld />
            </main>

            <footer style={{ marginTop: '40px', textAlign: 'center', color: '#ccc', fontSize: '12px' }}>
                &copy; 2026 Crazy Santa Game Workshop
            </footer>
        </div>
    )
}

export default App;
