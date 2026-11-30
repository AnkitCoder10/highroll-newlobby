import { useEffect, useRef } from 'react';
import { useGame } from '../../context/GameContext';
import { Search, Light, Dark } from '../utils/svgs.jsx';
import Logowhite from "../../assets/Logo-white.png";
import Logoblack from "../../assets/Logo-black.png";

const Header = () => {
    const { userData, searchOpen, setSearchOpen, search, setSearch } = useGame();

    const searchRef = useRef(null);
    const searchContainerRef = useRef(null);

    useEffect(() => {
        if (searchOpen) {
            searchRef.current?.focus();
        }
    }, [searchOpen]);

    // Close search when clicking outside
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                searchContainerRef.current &&
                !searchContainerRef.current.contains(event.target)
            ) {
                setSearchOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [setSearchOpen]);

    const toggleTheme = () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };

    return (
        <div className="h-[68px] z-10 w-full flex items-center justify-between px-6 bg-header text-body-color border-b-2 border-transparent [border-image:linear-gradient(to_left,#B7933C,#D8B763,#F3E4B7)_1] transition-colors duration-300">

            {/* Logo */}
            <div>
                <img src={Logowhite} className="hidden dark:block" width={150} alt="Logo" />
                <img src={Logoblack} className="block dark:hidden" width={150} alt="Logo" />
            </div>

            <div className="flex items-center justify-end w-full gap-2">

                {/* Search */}
                <div
                    ref={searchContainerRef}
                    className={`flex items-center h-[42px] rounded-[14px] border bg-filter-bg transition-all duration-300 ease-in-out overflow-hidden hover:border-[#B7933C] hover:shadow-[inset_0_0_4px_rgba(183,147,60,0.25)] ${searchOpen ? 'w-[270px] border-[#D9B659] shadow-[0_0_0_2px_rgba(217,182,89,0.15)]' : 'w-[44px] border-filter-border'}`}
                >
                    <button
                        type="button"
                        onClick={() => setSearchOpen(true)}
                        className="w-[42px] h-full shrink-0 flex items-center justify-center"
                    >
                        <Search className="text-filter-icon" />
                    </button>

                    <input
                        ref={searchRef}
                        type="text"
                        placeholder="Search games..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className={`h-full min-w-0 flex-1 bg-transparent outline-none text-[13px] text-body-color placeholder:text-filter-placeholder transition-opacity duration-200 ${searchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                    />

                    {searchOpen && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch('');
                                setSearchOpen(false);
                            }}
                            className="w-[35px] h-full shrink-0 flex items-center justify-center text-filter-placeholder hover:text-body-color text-xl"
                        >
                            ×
                        </button>
                    )}
                </div>

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="w-[44px] h-[44px] rounded-[13px] border border-border-primary bg-card text-body-color flex items-center justify-center cursor-pointer transition-colors duration-200 hover:border-[#B7933C] hover:shadow-[inset_0_0_4px_rgba(183,147,60,0.25)]"
                >
                    <span className="block dark:hidden"><Light /></span>
                    <span className="hidden dark:block"><Dark /></span>
                </button>

                {/* Balance */}
                <div className="px-[24px] py-[10px] rounded-full text-[12px] font-bold border border-[#c8a04a] bg-[#0c0c0d] text-white flex items-center justify-center cursor-pointer">
                    {userData?.balance}
                </div>
            </div>
        </div>
    );
};

export default Header;