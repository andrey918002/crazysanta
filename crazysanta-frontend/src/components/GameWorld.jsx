import { useEffect } from 'react';
import useGameStore from '../store/useGameStore';
import ChildrenList from './ChildrenList';
import GiftConveyor from './GiftConveyor';

const getSantaMessage = (score) => {
    if (score > 0 && score <= 100) {
        return "Неплохо помог, но в следующий раз постарайся узнать детей получше!";
    }
    if (score === 0) {
        return "Ну, помощник... Ты мог бы хотя бы один подарок подарить кому-то!";
    }
    if (score < 0 && score >= -100) {
        return "Ай-яй-яй, ты вообще читал список желаний? Дети расстроены!";
    }
    if (score < -100) {
        return "Дедушка очень сердится на тебя! За такую работу я подарю тебе только уголь!";
    }
    return "Ты лучший помощник в истории Рождества! Дети в восторге!";
};

export default function GameWorld() {
    const {
        activeRecipients, round, totalRounds, lastRoundDetails,
        submitRound, nextRound, endGame, resetSession, assistant, timeLeft, tick
    } = useGameStore();

    useEffect(() => {
        if (round === 'finished' || round === 0 || lastRoundDetails) return;
        if (timeLeft <= 0) {
            submitRound();
            return;
        }
        const timer = setInterval(() => tick(), 1000);
        return () => clearInterval(timer);
    }, [timeLeft, round, lastRoundDetails, submitRound, tick]);

    // ЭКРАН ФИНАЛА
    if (round === 'finished') {
        const finalScore = assistant?.score || 0;
        const message = getSantaMessage(finalScore);

        return (
            <div style={{
                textAlign: 'center', padding: '60px 40px', backgroundColor: 'white',
                borderRadius: '24px', border: '6px solid #d42426', marginTop: '40px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.15)', maxWidth: '700px'
            }}>
                <h1 style={{ fontSize: '48px', color: '#d42426' }}>
                    {finalScore < -100 ? '👿 Ох-хо-хо...' : '🎅 Спасибо!'}
                </h1>

                <p style={{ fontSize: '24px', color: '#333', lineHeight: '1.6' }}>
                    Ты завершил раздачу подарков, помощник <strong>{assistant?.name}</strong>!<br/>
                    Твой итог: <strong style={{color: finalScore < 0 ? '#d42426' : '#28a745'}}>{finalScore}</strong> баллов.
                </p>

                <div style={{
                    margin: '30px 0',
                    padding: '20px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '15px',
                    fontStyle: 'italic',
                    fontSize: '20px',
                    color: '#2c3e50',
                    borderLeft: '5px solid #d42426'
                }}>
                    "{message}"
                </div>

                <button onClick={resetSession} style={{ padding: '18px 50px', fontSize: '22px', backgroundColor: '#d42426', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Новая игра
                </button>
            </div>
        );
    }

    // ИГРОВОЙ ЭКРАН
    return (
        <div style={{ position: 'relative', width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* оверлей во время показа результатов хода */}
            {lastRoundDetails && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255,255,255,0.3)', zIndex: 1 }} />}

            {/* ИНФО-ПАНЕЛЬ: Увеличил отступ снизу до 120px, чтобы облака не перекрывали текст */}
            <div style={{ textAlign: 'center', marginBottom: '120px' }}>
                <div style={{ fontSize: '36px', fontWeight: '900', color: timeLeft < 5 ? '#d42426' : '#2c3e50' }}>
                    Таймер: {timeLeft}с
                </div>
                <div style={{ color: '#95a5a6', fontSize: '18px' }}>
                    Этап {round} из {totalRounds}
                </div>
            </div>

            {/* Список детей */}
            <ChildrenList recipients={activeRecipients} />

            <div style={{ width: '100%', maxWidth: '900px', margin: '40px 0', borderTop: '2px dashed #ddd' }} />

            {/* Конвейер подарков */}
            <GiftConveyor />

            {/* Кнопки управления */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', marginTop: '50px', width: '100%' }}>
                {lastRoundDetails ? (
                    <button onClick={nextRound} style={{ padding: '18px 70px', fontSize: '22px', backgroundColor: '#d42426', color: '#fff', border: 'none', borderRadius: '15px', cursor: 'pointer', zIndex: 10, fontWeight: 'bold' }}>
                        {round === totalRounds ? 'К итогам ➔' : 'Продолжить ➔'}
                    </button>
                ) : (
                    <>
                        <button onClick={submitRound} style={{ padding: '15px 45px', fontSize: '18px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 5px 0 #1e7e34', fontWeight: 'bold' }}>
                            Раздать подарки
                        </button>
                        <button onClick={endGame} style={{ padding: '15px 45px', fontSize: '18px', backgroundColor: '#6c757d', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 5px 0 #495057', fontWeight: 'bold' }}>
                            Завершить смену
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}