import React, { useState } from 'react';

const GameCard = ({ game, index, onClick }) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <div
            onClick={() => onClick(game)}
            className="w-full overflow-hidden rounded-xl cursor-pointer border border-cardBorder group transition-all duration-300 hover:border-[#B7933C] hover:-translate-y-2 hover:shadow-[0_0_1px_#B7933C,0_0_1px_#D8B763,0_0_10px_#F3E4B7]"
        >
            <div className="relative overflow-hidden">
                {/* Blur Background */}
                {/* <img
                    src={game?.image}
                    alt={game?.name}
                    className={`absolute inset-0 w-full h-full object-cover blur-xl scale-110 transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`}
                /> */}

                {/* Main Image */}
                <img
                    src={game?.image}
                    alt={game?.name}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    className={`w-full aspect-[4/5] transition-all duration-500 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                />
            </div>

            <p className="text-sm font-semibold mt-2 px-3">
                {game?.name}
            </p>

            <p className="text-[12px] font-semibold px-3 pb-3 text-[#D9B659]">
                {game?.game_category}
            </p>
        </div>
    );
};

export default GameCard;