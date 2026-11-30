import { useState, useEffect, useCallback } from 'react';
import { useGame } from '../../context/GameContext';

const HeroSection = () => {
    const { filteredGames, openGameHandler } = useGame();

    const games = Array.isArray(filteredGames) ? filteredGames : [];

    const [activeIndex, setActiveIndex] = useState(0);

    // Reset index if API data changes
    useEffect(() => {
        setActiveIndex(0);
    }, [games.length]);

    // Next Slide
    const nextSlide = useCallback(() => {
        setActiveIndex(prev => (prev + 1) % games.length);
    }, [games.length]);

    // Previous Slide
    const prevSlide = useCallback(() => {
        setActiveIndex(prev => (prev - 1 + games.length) % games.length);
    }, [games.length]);

    // Auto Slide
    useEffect(() => {
        if (games.length <= 1) return;

        const interval = setInterval(nextSlide, 3000);

        return () => clearInterval(interval);
    }, [nextSlide, games.length]);

    // Empty data handling
    if (games.length === 0) {
        return (
            <div className="relative w-full xl:flex-1 min-h-[400px] max-md:min-h-[300px] rounded-[20px] border border-hero-border bg-hero flex items-center justify-center">
                <p className="text-body-color text-sm font-medium">
                    No games found
                </p>
            </div>
        );
    }

    // Position calculation
    const getPosition = (index) => {
        const length = games.length;

        return (
            (index - activeIndex + length + Math.floor(length / 2)) % length -
            Math.floor(length / 2)
        );
    };

    // const positionClasses = {
    //     0: 'left-1/2 -translate-x-1/2 scale-100 opacity-100 z-[7]',

    //     1: 'left-[calc(50%+95px)] lg:left-[calc(50%+260px)] -translate-x-1/2 scale-[0.60] lg:scale-[0.82] opacity-80 z-[6]',
    //     '-1': 'left-[calc(50%-95px)] lg:left-[calc(50%-260px)] -translate-x-1/2 scale-[0.60] lg:scale-[0.82] opacity-80 z-[6]',

    //     2: 'left-[calc(50%+230px)] lg:left-[calc(50%+430px)] -translate-x-1/2 scale-[0.62] lg:scale-[0.62] opacity-50 z-[5]',
    //     '-2': 'left-[calc(50%-230px)] lg:left-[calc(50%-430px)] -translate-x-1/2 scale-[0.62] lg:scale-[0.62] opacity-50 z-[5]',

    //     3: 'left-[calc(50%+320px)] lg:left-[calc(50%+570px)] -translate-x-1/2 scale-[0.50] lg:scale-[0.50] opacity-30 z-[4]',
    //     '-3': 'left-[calc(50%-320px)] lg:left-[calc(50%-570px)] -translate-x-1/2 scale-[0.50] lg:scale-[0.50] opacity-30 z-[4]',
    // };

    const positionClasses = {
        0: 'left-1/2 -translate-x-1/2 scale-100 opacity-100 z-[7]',

        1: 'left-[calc(50%+130px)] lg:left-[calc(50%+260px)] -translate-x-1/2 scale-[0.82] [transform:translateY(-0%)_perspective(1000px)_rotateY(-20deg)_scale(0.92)] opacity-80 z-[6]',
        '-1': 'left-[calc(50%-130px)] lg:left-[calc(50%-260px)] -translate-x-1/2 scale-[0.82] [transform:translateY(-0%)_perspective(1000px)_rotateY(20deg)_scale(0.92)] opacity-80 z-[6]',

        2: 'left-[calc(50%+230px)] lg:left-[calc(50%+420px)] -translate-x-1/2 [transform:translateY(-0%)_perspective(1000px)_rotateY(-20deg)_scale(0.62)] opacity-50 z-[5]',
        '-2': 'left-[calc(50%-230px)] lg:left-[calc(50%-420px)] -translate-x-1/2 [transform:translateY(-0%)_perspective(1000px)_rotateY(20deg)_scale(0.62)] opacity-50 z-[5]',

        3: 'left-[calc(50%+320px)] lg:left-[calc(50%+540px)] -translate-x-1/2 [transform:translateY(-0%)_perspective(1000px)_rotateY(-20deg)_scale(0.50)] opacity-30 z-[4]',
        '-3': 'left-[calc(50%-320px)] lg:left-[calc(50%-540px)] -translate-x-1/2 [transform:translateY(-0%)_perspective(1000px)_rotateY(20deg)_scale(0.50)] opacity-30 z-[4]',
    };

    return (
        <div className="relative w-full min-h-[390px] max-lg:h-[255px] max-lg:min-h-0 overflow-hidden rounded-[20px] border border-hero-border bg-hero">

            {games.map((game, index) => {
                const position = getPosition(index);

                const isSmallScreen = window.innerWidth < 1024;

                if (Math.abs(position) > (isSmallScreen ? 1 : 3)) return null;

                const isActive = position === 0;

                return (
                    <div
                        key={game.id ?? index}
                        onClick={() => {
                            if (position === 0) {
                                openGameHandler(game);
                            } else {
                                setActiveIndex(index);
                            }
                        }}
                        className={`absolute top-1/2 -translate-y-1/2 w-[clamp(140px,22vw,270px)] h-[clamp(190px,25vw,350px)] max-lg:w-[150px] max-lg:h-[210px] rounded-[20px] overflow-hidden border transition-all duration-1000 ease-in-out cursor-pointer ${isActive
                            ? 'border-hero-card-border shadow-[0_0_20px_#b7933c40]'
                            : 'border-hero-border'
                            } ${positionClasses[position]} ${Math.abs(position) > 1 ? 'max-lg:hidden' : ''}`}
                    >
                        <img
                            src={game.image}
                            alt={game.name}
                            draggable="false"
                            className="w-full h-full object-fill"
                        />

                        {/* Overlay */}
                        <div
                            className={`absolute inset-0 transition-all duration-700 ${isActive
                                ? 'bg-gradient-to-t from-black/70 via-transparent to-transparent'
                                : 'bg-black/55'
                                }`}
                        />

                        {/* Game Name
                        <div className="absolute bottom-3 left-0 w-full text-center text-white text-[16px] font-bold drop-shadow-lg">
                            {game.name}
                        </div> */}
                    </div>
                );
            })}

            {/* Previous */}
            {games.length > 1 && (
                <button
                    onClick={prevSlide}
                    className="absolute left-[calc(50%-190px)] lg:left-5 top-1/2 -translate-y-1/2 z-10 w-[36px] h-[36px] lg:w-[44px] lg:h-[44px] rounded-full border border-hero-card-border bg-hero-arrow text-hero-arrow-text flex items-center justify-center text-[20px] hover:bg-button hover:text-white transition-all duration-200"
                >
                    ❮
                </button>
            )}

            {/* Next */}
            {games.length > 1 && (
                <button
                    onClick={nextSlide}
                    className="absolute right-[calc(50%-190px)] lg:right-5 top-1/2 -translate-y-1/2 z-10 w-[36px] h-[36px] lg:w-[44px] lg:h-[44px] rounded-full border border-hero-card-border bg-hero-arrow text-hero-arrow-text flex items-center justify-center text-[20px] hover:bg-button hover:text-white transition-all duration-200"
                >
                    ❯
                </button>
            )}

        </div>
    );
};

export default HeroSection;