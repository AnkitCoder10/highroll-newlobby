import './App.css';
import AuthError from './components/AuthError';
import LoadingScreen from './components/LoadingScreen';
import { useGame } from './context/GameContext';
import Header from './components/header/Header';
import HeroSection from './components/heroSection/HeroSection';
import SideSection from './components/heroSection/SideSection';
import CardSection from './components/card section/CardSection';
import GameModal from './components/GameModal';

const App = () => {
  const { loading, authError } = useGame();

  if (loading) return <LoadingScreen />;
  if (authError) return <AuthError message={authError} />;

  return (
    <div className='w-full flex items-center justify-center min-h-[100svh]  select-none bg-page'>
      <div className='w-full max-w-[1600px] h-full '>
        {/* Fixed Header */}
        <div className="fixed top-0 left-0 z-[100] w-full flex justify-center">
          <div className="w-full max-w-[1600px]">
            <Header />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="w-full min-h-svh font-poppins flex flex-col items-center pt-[50px] bg-page text-body-color transition-colors duration-300">
          <div className="flex flex-col xl:flex-row items-center justify-center py-12 pb-8 w-full gap-5 bg-sectionbg px-5 ">
            <HeroSection />
            <SideSection />
          </div>

          <div className="border-b-2 border-transparent [border-image:linear-gradient(to_left,#B7933C,#D8B763,#F3E4B7)_1] w-full"></div>

          <CardSection />
        </div>

        <GameModal />
      </div>
    </div>
  );
};

export default App;