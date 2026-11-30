import { useEffect } from 'react';
import { useGame } from '../context/GameContext';

const GameModal = () => {
    const { isModalOpen, setModalOpen, currentGame, setCurrentGame, id } = useGame();

    useEffect(() => {
        if (!isModalOpen || !currentGame?.url) return;

        let allowedOrigin;

        try {
            allowedOrigin = new URL(currentGame.url).origin;
        } catch {
            return;
        }

        const onMessage = (e) => {
            if (e.origin !== allowedOrigin) return;

            if (e.data?.type === 'HIGH_BACK') {
                setModalOpen(false);
                setCurrentGame(false);
            }
        };

        window.addEventListener('message', onMessage);

        return () => window.removeEventListener('message', onMessage);
    }, [isModalOpen, currentGame, setModalOpen, setCurrentGame]);

    if (!isModalOpen || !currentGame) return null;

    return (
        <div className="fixed top-0 left-0 w-full h-full bg-black flex items-center justify-center z-[100]">
            <div className="w-full h-full relative">
                <iframe
                    width="100%"
                    height="100%"
                    src={`${currentGame.url}?id=${id}&game_id=${currentGame.game_id}`}
                    title={currentGame.name}
                    style={{ border: 0 }}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            </div>
        </div>
    );
};

export default GameModal;