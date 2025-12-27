
import React, { useState, createContext, useContext, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Profile, UserContextType } from './types';
import Login from './components/Login';
import ProfileSelector from './components/ProfileSelector';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Watch from './pages/Watch';
import Search from './pages/Search';
import Admin from './pages/Admin';
import Live from './pages/Live';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Trending from './pages/Trending';
import Futebol from './pages/Futebol';
import MyList from './pages/MyList';
import HistoryPage from './pages/History';
import Favorites from './pages/Favorites';
import ProfileSettings from './pages/ProfileSettings';
import Kids from './pages/Kids';
import Details from './pages/Details';
import Conteudo from './pages/Conteudo';

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};

const AppContent: React.FC<{
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  profile: Profile | null;
  setProfile: (p: Profile | null) => void;
}> = ({ isAuthenticated, setIsAuthenticated, profile, setProfile }) => {
  const location = useLocation();
  const isImmersive = location.pathname.startsWith('/live') || location.pathname.startsWith('/watch');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {!isImmersive && <Navbar />}
      <main className={`flex-1 ${!isImmersive ? 'pb-20 md:pb-0' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/series" element={<Series />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/bombando" element={<Trending />} />
          <Route path="/futebol" element={<Futebol />} />
          <Route path="/minha-lista" element={<MyList />} />
          <Route path="/historico" element={<HistoryPage />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/live" element={<Live />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/conteudo" element={<Conteudo />} />
          <Route path="/details/:type/:id" element={<Details />} />
          <Route path="/watch/:id" element={<Watch />} />
          <Route path="/search" element={<Search />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/perfil" element={<ProfileSettings />} />
        </Routes>
      </main>
      {/* Assistente de IA removido (site sem IA) */}
    </div>
  );
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [myList, setMyList] = useState<(string | number)[]>([]);
  const [watchLater, setWatchLater] = useState<(string | number)[]>([]);
  const [likes, setLikes] = useState<(string | number)[]>([]);
  const [history, setHistory] = useState<(string | number)[]>([]);

  useEffect(() => {
    const handleTVNavigation = (e: KeyboardEvent) => {
      if (e.key === 'Backspace' || e.key === 'Escape' || e.key === 'XF86Back') {
        if (window.location.hash.includes('/watch')) {
          window.location.hash = '#/';
        } else {
          window.history.back();
        }
      }
      if (e.key === 'Enter') {
        const activeElement = document.activeElement as HTMLElement;
        if (activeElement && activeElement.click) activeElement.click();
      }
    };
    window.addEventListener('keydown', handleTVNavigation);
    return () => window.removeEventListener('keydown', handleTVNavigation);
  }, []);

  const addToMyList = (id: string | number) => {
    if (!myList.includes(id)) setMyList(prev => [...prev, id]);
  };

  const removeFromMyList = (id: string | number) => {
    setMyList(prev => prev.filter(item => item !== id));
  };

  const addToWatchLater = (id: string | number) => {
    if (!watchLater.includes(id)) setWatchLater(prev => [...prev, id]);
  };

  const removeFromWatchLater = (id: string | number) => {
    setWatchLater(prev => prev.filter(item => item !== id));
  };

  const toggleLike = (id: string | number) => {
    setLikes(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const addToHistory = (id: string | number) => {
    if (!history.includes(id)) setHistory(prev => [id, ...prev].slice(0, 20));
  };

  const value: UserContextType = {
    profile, setProfile,
    myList, addToMyList, removeFromMyList,
    watchLater, addToWatchLater, removeFromWatchLater,
    likes, toggleLike,
    history, addToHistory
  };

  return (
    <UserContext.Provider value={value}>
      <HashRouter>
        {!isAuthenticated ? (
          <Login onLogin={() => setIsAuthenticated(true)} />
        ) : !profile ? (
          <ProfileSelector onBackToLogin={() => setIsAuthenticated(false)} />
        ) : (
          <AppContent 
            isAuthenticated={isAuthenticated} 
            setIsAuthenticated={setIsAuthenticated}
            profile={profile}
            setProfile={setProfile}
          />
        )}
      </HashRouter>
    </UserContext.Provider>
  );
};

export default App;
