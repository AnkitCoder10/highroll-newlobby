import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export const AppContext = createContext();

export const useGame = () => useContext(AppContext);

export const GameProvider = ({ children }) => {
    const [pageToShow, setPageToShow] = useState('home');
    const [progress, setProgress] = useState(0);
    const [loading, setLoading] = useState(true);
    const [authError, setAuthError] = useState('');
    const [search, setSearch] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);

    const [searchParams] = useSearchParams();
    const urlId = searchParams.get("id");
    const urlGameId = searchParams.get("game_id");
    const id = urlId || localStorage.getItem("id");
    const gameId = urlGameId || localStorage.getItem("game_id") || 10;

    const [userData, setUserData] = useState();
    const [gameData, setGameData] = useState();

    const [isModalOpen, setModalOpen] = useState(false);
    const [currentGame, setCurrentGame] = useState(null);

    const navData = [
        { title: 'Home', id: 'home' },
        { title: 'Bikini', id: 'bikini' },
        { title: 'Casino', id: 'casino' },
        { title: 'Originals', id: 'originals' },
    ]

    const categoryMap = {
        bikini: ["bikini"],
        casino: ["casino", "ai_casino"],
        originals: ["originals"],
    };

    const gamesList = async () => {
        try {
            const res = await axios.get(
                `${import.meta.env.VITE_API_BASE_URL}/operator/games/list`, //?genre=general
                { headers: { 'Content-Type': 'application/json', token: id || '' } }
            );

            setGameData(res?.data?.data?.data)
        } catch (error) {
            console.error(error);
        }
    };

    const getProfile = async () => {
        try {
            setLoading(true);
            setProgress(10);
            setAuthError('');

            const response = await axios.get(
                `${import.meta.env.VITE_API_BASE_URL}/service/user/detail`,
                { headers: { 'Content-Type': 'application/json', token: id || '' } }
            );
            setProgress(40);
            setUserData(response?.data?.user)
            await gamesList();
            setProgress(70);
            return
        } catch (error) {
            console.error("Error checking :", error);
            setAuthError("Unable to authenticate. Pleasye try again.");
            return null;
        } finally {
            setTimeout(() => {
                setLoading(false);
                setProgress(0);
            }, 300);
        }
    };

    useEffect(() => {
        getProfile();
    }, []);

    const openGameHandler = (game) => {
        if (!game?.name) return;
        setCurrentGame(game);
        setModalOpen(true);
    };

    const AllHighRollGames = gameData?.filter(
        (game) => game?.url?.includes("peace111.com") && game.game_id !== 56
    );
    const filteredGames =
        AllHighRollGames?.filter((game) => {
            const matchesCategory =
                pageToShow === 'home' ||
                categoryMap[pageToShow]?.includes(
                    String(game.game_category || '').toLowerCase()
                );

            const searchTerm = search.trim().toLowerCase();

            const matchesSearch =
                !searchTerm ||
                [
                    game?.name,
                    game?.game_category,
                    game?.studio
                ].some(value =>
                    String(value || '').toLowerCase().includes(searchTerm)
                );

            return matchesCategory && matchesSearch;
        }) || [];

    return (
        <AppContext.Provider value={{
            pageToShow, setPageToShow, userData, filteredGames, id, loading, progress, authError,
            navData, isModalOpen, setModalOpen, currentGame, setCurrentGame, openGameHandler, gameData, search,
            setSearch, searchOpen, setSearchOpen,
        }}>
            {children}
        </AppContext.Provider>
    );
};