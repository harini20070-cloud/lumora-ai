import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import SubjectPage from './pages/SubjectPage';
import AITutor from './pages/AITutor';
import Quizzes from './pages/Quizzes';
import StudyPlanner from './pages/StudyPlanner';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/subjects/:subjectId" element={<SubjectPage />} />
              <Route path="/ai-tutor" element={<AITutor />} />
              <Route path="/quizzes" element={<Quizzes />} />
              <Route path="/study-planner" element={<StudyPlanner />} />
              {/* Catch-all redirect to home */}
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
);
