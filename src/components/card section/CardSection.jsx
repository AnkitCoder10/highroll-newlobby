import React, { useMemo, useState } from 'react';
import { useGame } from '../../context/GameContext';
import GameCard from '../card section/GameCard';

const categories = [
    { label: 'All', value: 'all' },
    { label: 'Originals', value: 'originals' },
    { label: 'Bikini', value: 'bikini' },
    { label: 'Crash', value: 'crash' },
    { label: 'AI Casino', value: 'ai_casino' },
    { label: 'Casino', value: 'casino' },
];

const CardSection = () => {
    const { filteredGames, openGameHandler, search, setSearch } = useGame();

    const games = Array.isArray(filteredGames) ? filteredGames : [];

    const [activeCategory, setActiveCategory] = useState('all');
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);

    const getCategory = (game) =>
        String(game.game_category || '').toLowerCase().replace(/[\s-]/g, '_');

    const categoryCounts = useMemo(() => {
        return categories.reduce((acc, category) => {
            acc[category.value] = category.value === 'all'
                ? games.length
                : games.filter(game => getCategory(game) === category.value).length;

            return acc;
        }, {});
    }, [games]);

    const visibleGames = useMemo(() => {
        const query = search.trim().toLowerCase();

        return games.filter(game => {
            const matchesCategory =
                activeCategory === 'all' ||
                getCategory(game) === activeCategory;

            const matchesSearch = !query || [
                game.name,
                game.game_category,
                game.studio
            ].some(value =>
                String(value || '').toLowerCase().includes(query)
            );

            return matchesCategory && matchesSearch;
        });
    }, [games, activeCategory, search]);

    const visibleCategories = categories.filter(
        category => categoryCounts[category.value] > 0
    );

    return (
        <div className="w-full bg-header text-body-color">
            {/* Heading */}
            <div className="w-full px-6 pt-5 pb-5">
                <div className="flex items-center gap-2">
                    <div className="border-l-[3px] border-transparent [border-image:linear-gradient(to_top,#B7933C,#D8B763,#F3E4B7)_1] pl-2 font-bold text-[24px]">
                        All Games
                    </div>

                    <div className="text-center border border-[#EEDEB6] bg-gamesBtnbg text-[#6D6E72] rounded-full px-2 font-bold text-[10px] py-1">
                        {visibleGames.length} Games
                    </div>
                </div>

                <div className="mt-5 flex flex-col min-[640px]:flex-row min-[640px]:items-center gap-3 w-full">
                    {/* Search Input */}
                    <div className="w-full min-[640px]:max-w-[440px] h-[42px] flex items-center gap-3 px-3 rounded-xl border border-filter-border bg-filter-bg transition-colors duration-200 focus-within:border-[#B7933C]">
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="shrink-0 text-filter-icon"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-4-4" />
                        </svg>

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by game, category or studio..."
                            className="w-full h-full bg-transparent outline-none text-[13px] text-body-color placeholder:text-filter-placeholder"
                        />
                    </div>
                    <div className="relative w-full min-[640px]:w-[180px] lg:hidden shrink-0">
                        {/* Dropdown Button */}
                        <button
                            type="button"
                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                            className="w-full h-[42px] px-3 rounded-xl border border-filter-border bg-filter-button text-body-color text-[13px] font-semibold flex items-center justify-between outline-none focus:border-[#B7933C]"
                        >
                            {visibleCategories.find(category => category.value === activeCategory)?.label}
                            <svg
                                className={`w-4 h-4 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#D65A5A"
                                strokeWidth="2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </button>

                        {/* Dropdown Options */}
                        {isCategoryOpen && (
                            <div className="absolute top-full left-0 mt-2 w-full z-50 rounded-xl border border-filter-border bg-filter-button shadow-xl overflow-hidden">
                                {visibleCategories.map(category => (
                                    <button
                                        key={category.value}
                                        type="button"
                                        onClick={() => {
                                            setActiveCategory(category.value);
                                            setIsCategoryOpen(false);
                                        }}
                                        className={`w-full px-3 py-3 text-left text-[13px] font-semibold flex items-center border-b-[1px] border-filter-border justify-between transition-colors ${activeCategory === category.value
                                            ? 'bg-[linear-gradient(to_left,#B7933C,#D8B763,#F3E4B7)] text-black'
                                            : 'text-body-color hover:bg-filter-active/50'
                                            }`}
                                    >
                                        {category.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Category Buttons - 1024px and Above (Below Search) */}
                <div className="hidden lg:flex items-center gap-2 flex-wrap mt-4 pb-5">
                    {visibleCategories.map(category => (
                        <button
                            key={category.value}
                            onClick={() => setActiveCategory(category.value)}
                            className={`h-[36px] px-4 rounded-full border flex items-center gap-2 text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${activeCategory === category.value
                                ? 'bg-filter-active text-filter-active-text border-[#B7933C] shadow-[0_0_8px_rgba(183,147,60,0.15)]'
                                : 'text-body-color border-filter-border hover:border-[#B7933C] hover:bg-[#b7923c60]'
                                }`}
                        >
                            {category.label}
                            <span className={`text-[10px] font-bold rounded-full min-w-[22px] h-[19px] flex items-center justify-center px-1 ${activeCategory === category.value
                                ? 'bg-[#D9B659] text-black'
                                : 'bg-filter-count text-filter-count-text'
                                }`}>
                                {categoryCounts[category.value]}
                            </span>
                        </button>
                    ))}
                </div>


            </div>


            {/* Games Grid */}
            <div className="w-full bg-sectionbg p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4">
                    {visibleGames.map((game) => (
                        <GameCard
                            key={game.game_id}
                            game={game}
                            onClick={openGameHandler}
                        />
                    ))}
                </div>

                {visibleGames.length === 0 && (
                    <div className="py-12 text-center text-body-color opacity-60">
                        No games found
                    </div>
                )}
            </div>
        </div>
    );
};

export default CardSection;