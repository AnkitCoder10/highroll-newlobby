import { useGame } from '../context/GameContext';
import BlackBuckLogo from '/BBLogo.png'
import HighRollLogo from "/HRLogo.png";

const LoadingScreen = () => {
    const { progress } = useGame();
    const Lobby = import.meta.env.VITE_LOBBY_KEY;

    return Lobby === "High" ? (
        <div className="w-full h-svh flex flex-col items-center justify-center bg-black text-white overflow-hidden">
            <div className="relative">
                <img src={HighRollLogo} alt="Logo" className="h-[200px] sm:h-[300px] w-[200px] sm:w-[300px] " />
                <div className="absolute inset-0 opacity-30 rounded-full animate-pulse"></div>
            </div>

            <div className="w-[85%] max-w-[300px] sm:max-w-[400px] h-[16px] border bg-gray-900 rounded-full overflow-hidden shadow-[0_0_0px_#FFFFFF] p-[2px]">
                <div className="h-full bg-[#FFFFFF] rounded-full transition-all duration-300 ease-out shadow-[inset_0_0_7px_0_#000000BF]" style={{ width: `${progress}%` }} />
            </div>

            <div className="text-center mt-[40px] ">
                <p className="text-white tracking-[4px] text-sm animate-pulse">INITIALIZING SYSTEM</p>
                <p className="text-gray-400 text-xs mt-1">{Math.floor(progress)}%</p>
            </div>
        </div>
    ) : (
        <div className="w-full h-svh flex flex-col items-center justify-center bg-black text-white overflow-hidden">
            <div className="relative">
                <img src={BlackBuckLogo} alt="Logo" className="h-[200px] sm:h-[300px] w-[200px] sm:w-[300px] " />
                <div className="absolute inset-0 blur-3xl bg-purple-500 opacity-30 rounded-full animate-pulse"></div>
            </div>

            <div className="w-[85%] max-w-[300px] sm:max-w-[400px] h-[14px] bg-gray-900 rounded-full border border-purple-500 overflow-hidden shadow-[0_0_15px_#a855f7]">
                <div className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }} />
            </div>

            <div className="text-center mt-[40px] ">
                <p className="text-purple-400 tracking-[4px] text-sm animate-pulse">INITIALIZING SYSTEM</p>
                <p className="text-gray-400 text-xs mt-1">{Math.floor(progress)}%</p>
            </div>
        </div>
    )
}

export default LoadingScreen