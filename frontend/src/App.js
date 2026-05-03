import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  Navigate,
  useLocation,
} from 'react-router-dom';
import ResourcesTree from './components/Resourcestree';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Footer from './components/Footer';
import Signup from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import Login from './components/Login';
import GoalSelection from './components/GoalSelection';
import SemesterPage from './components/Sempage';
import SubjectPage from './components/Subjectpage';
import NotesPage from "./components/Notespage";
import VideoPage from "./components/Videopage";
import PyqPage from "./components/PYQpage";
import Contact from './components/Contact';
import About from './components/About';
import SemList from './components/SemList';
import SubjectList from './components/SubjectList';
import Terms from './components/Terms';
import CourseLectures from "./components/CourseLectures";
import './App.css';



function AppContent() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // 🔹 Check localStorage for login state on page reload
  useEffect(() => {
    const storedLogin = localStorage.getItem('isLoggedIn');
    const storedUser = localStorage.getItem('userData');

    if (storedLogin === 'true' && storedUser) {
      setIsLoggedIn(true);
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  // 🔹 Handle login success
  const handleLoginSuccess = (user) => {
    setIsLoggedIn(true);
    setUserData(user);
    setShowLogin(false);

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userData', JSON.stringify(user));

    navigate('/goal-selection'); // redirect after login
  };

  // 🔹 Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);

    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');

    navigate('/');
  };

  return (
    <>
      {/* ✅ Navbar visible on all pages */}
      <Navbar
        onLoginClick={() => setShowLogin(true)}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userData={userData}
      />

      {/* ✅ Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero
                handleLoginClick={() => setShowLogin(true)}
                isLoggedIn={isLoggedIn}
              />
              <Courses
                handleLoginClick={() => setShowLogin(true)}
                isLoggedIn={isLoggedIn}
              />
            </>
          }
        />

        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* 🔒 Protected Routes */}
        <Route
          path="/goal-selection"
          element={isLoggedIn ? <GoalSelection /> : <Navigate to="/" />}
        />
        <Route
          path="/goal-selection/:goal"
          element={isLoggedIn ? <SemList /> : <Navigate to="/" />}
        />
        <Route
          path="/goal-selection/:goal/semester/:semNumber"
          element={isLoggedIn ? <SubjectList /> : <Navigate to="/" />}
        />
        <Route
          path="/goal-selection/:goal/semester/:semNumber/subject/:subjectCode"
          element={isLoggedIn ? <SubjectPage /> : <Navigate to="/" />}
        />
        <Route path="/subject/:goal/:semNumber/:subjectCode/notes" element={<NotesPage />} />
        <Route path="/subject/:goal/:semNumber/:subjectCode/videos" element={<VideoPage />} />
        <Route path="/subject/:goal/:semNumber/:subjectCode/pyqs" element={<PyqPage />} />
        <Route
            path="/courses/:courseName"
            element={isLoggedIn ? <CourseLectures /> : <Navigate to="/" />}
             />

        {/* Normal Routes */}
        <Route path="/Course/Sempage/:SemNumber" element={<SemesterPage />} />
         <Route path="/resources" element={<ResourcesTree />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>

      {/* ✅ Footer is hidden only on Terms page */}
      {location.pathname !== "/terms" && <Footer />}

      {/* ✅ Login modal (only when needed) */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onLogin={handleLoginSuccess}
        />
      )}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
