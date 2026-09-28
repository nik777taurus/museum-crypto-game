import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Layout/Header';
import { PageTransition } from './components/Layout/PageTransition';
import { StartScreen } from './pages/StartScreen';
import { Rules } from './pages/Rules';
import { RoleSelect } from './pages/RoleSelect';
import { LevelMap } from './pages/LevelMap';
import { Gameplay } from './pages/Gameplay';
import { Results } from './pages/Results';
import { Profile } from './pages/Profile';
import { Memo } from './pages/Memo';
import { Checklist } from './pages/Checklist';
import { FinalScreen } from './pages/FinalScreen';

const AppContent = () => {
  const location = useLocation();
  const hideHeader = location.pathname === '/';

  return (
    <div className="app-container">
      {!hideHeader && <Header />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <StartScreen />
              </PageTransition>
            }
          />
          <Route
            path="/rules"
            element={
              <PageTransition>
                <Rules />
              </PageTransition>
            }
          />
          <Route
            path="/role"
            element={
              <PageTransition>
                <RoleSelect />
              </PageTransition>
            }
          />
          <Route
            path="/map"
            element={
              <PageTransition>
                <LevelMap />
              </PageTransition>
            }
          />
          <Route
            path="/level/:levelId"
            element={
              <PageTransition>
                <Gameplay />
              </PageTransition>
            }
          />
          <Route
            path="/results"
            element={
              <PageTransition>
                <Results />
              </PageTransition>
            }
          />
          <Route
            path="/profile"
            element={
              <PageTransition>
                <Profile />
              </PageTransition>
            }
          />
          <Route
            path="/memo"
            element={
              <PageTransition>
                <Memo />
              </PageTransition>
            }
          />
          <Route
            path="/checklist"
            element={
              <PageTransition>
                <Checklist />
              </PageTransition>
            }
          />
          <Route
            path="/final"
            element={
              <PageTransition>
                <FinalScreen />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;