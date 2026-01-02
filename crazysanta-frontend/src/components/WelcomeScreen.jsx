import { useState } from 'react';
import useGameStore from '../store/useGameStore';

export default function WelcomeScreen() {
    const [name, setName] = useState('');
    const registerAssistant = useGameStore((state) => state.registerAssistant);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            registerAssistant(name);
        }
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
            <h1>🎅 Welcome, New Assistant!</h1>
            <p>Please enter your name to start helping Santa:</p>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name..."
                    style={{ padding: '10px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
                />
                <button
                    type="submit"
                    style={{ marginLeft: '10px', padding: '10px 20px', backgroundColor: '#d42426', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                >
                    Start Game
                </button>
            </form>
        </div>
    );
}