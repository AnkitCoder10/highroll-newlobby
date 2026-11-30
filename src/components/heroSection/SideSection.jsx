import React from 'react';
import { useGame } from '../../context/GameContext';

const SideSection = () => {
    const { filteredGames, setModalOpen, setCurrentGame, gameData } = useGame();
    const filterBlackBuckGames = () => {
        return (Array.isArray(gameData) ? gameData : [])
            .filter(game =>
                game.company_name?.toLowerCase() === 'black buck studio'
            );
    };

    const games = filterBlackBuckGames();

    const collageImages = (games || [])
        .filter(game => game.image && game.image.trim() !== '')
        .slice(0, 20);

    const openBlackBuckLobby = () => {
        setCurrentGame({
            id: 54,
            game_id: 27,
            name: 'Black Buck Studio',
            url: 'https://lobby.savage1.one/',
        });

        setModalOpen(true);
    };
    return (
        <div className="relative flex flex-col items-center justify-center w-full xl:w-[350px] xl:shrink-0 overflow-hidden rounded-[20px] border border-hero-border bg-hero px-3">

            <div className="my-6 text-[12px] font-semibold">
                One Platform. <span className="bg-gradient-to-l from-[#B7933C] via-[#D8B763] to-[#e6c45f] bg-clip-text text-transparent">Endless</span> Entertainment
            </div>

            <div className="relative flex items-center justify-center w-full max-w-[350px] h-[180px] xl:max-w-full xl:h-[300px] rounded-2xl overflow-hidden mb-4 transition-all duration-300 hover:border-[#B7933C] hover:-translate-y-1 hover:shadow-[0_0_1px_#B7933C,0_0_1px_#D8B763,0_0_10px_#F3E4B7]">

                {/* Dynamic Image Collage */}
                <div className="absolute inset-[6%] grid grid-cols-5 grid-rows-4 gap-[1px] p-1 overflow-hidden -rotate-[15deg] scale-[1.55] bg-black">
                    {collageImages.map((game, index) => (
                        <div
                            key={game.id || game.game_id}
                            className="relative min-w-0 min-h-0 overflow-hidden"
                        >
                            <img
                                src={game.image}
                                alt={game.name}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover object-center"
                            />
                        </div>
                    ))}
                </div>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60 shadow-[inset_0_0_30px_10px_rgba(0,0,0,0.9)] pointer-events-none" />

                {/* Content */}
                <div className="absolute inset-0 pointer-events-none text-white font-bold text-[24px] mx-6 leading-5 mt-5 z-10">
                    BLACK BUCK <br /> LOBBY
                </div>

                <div className="absolute inset-0 pointer-events-none text-[#B4BAC1] font-semibold text-[14px] mx-6 leading-3 tracking-tighter mt-[70px] z-10">
                    Enter the world of<br /> AI gaming & virtual gaming
                </div>

                {/* NEW Ribbon */}
                <div className="absolute top-4 -right-8 w-[130px] h-6 rotate-45 pointer-events-none flex items-center justify-center text-black font-bold text-[14px] bg-gradient-to-r from-[#E7CE89] to-[#CDA84A] z-20">
                    NEW
                </div>

                <button
                    type="button"
                    onClick={openBlackBuckLobby}
                    className="absolute bottom-4 left-6 w-[130px] h-[40px] flex items-center justify-center rounded-lg overflow-hidden bg-gradient-to-r from-[#E7CE89] to-[#CDA84A] font-bold text-black text-[12px] cursor-pointer shine-button z-20"
                >
                    <span className="relative z-10">GO TO LOBBY</span>
                </button>
            </div>
        </div>
    );
};

export default SideSection;