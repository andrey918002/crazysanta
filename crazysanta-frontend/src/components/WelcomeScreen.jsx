import { useState } from 'react';
import useGameStore from '../store/useGameStore';

export default function WelcomeScreen() {
    const [name, setName] = useState('');
    // Заменяем старый метод на новый startGame
    const startGame = useGameStore((state) => state.startGame);
    const loading = useGameStore((state) => state.loading);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() && !loading) {
            // Теперь вызываем startGame, который сделает всё:
            // и регистрацию в БД, и подготовку подарков/детей
            startGame(name);
        }
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
            <h1>🎅 Welcome, New Assistant!</h1>
            <p>Please enter your name to start helping Santa in the workshop:</p>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name..."
                    disabled={loading}
                    style={{
                        padding: '10px',
                        fontSize: '16px',
                        borderRadius: '5px',
                        border: '1px solid #ccc',
                        outline: 'none'
                    }}
                />
                <button
                    type="submit"
                    disabled={loading || !name.trim()}
                    style={{
                        marginLeft: '10px',
                        padding: '10px 20px',
                        backgroundColor: loading ? '#ccc' : '#d42426',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    {loading ? 'Magic is happening...' : 'Start Game'}
                </button>
            </form>
            <div style={{ marginTop: '20px', color: '#666', fontSize: '14px' }}>
                You will have 18 gifts and 6 rounds to make children happy!
            </div>
        </div>
    );
}