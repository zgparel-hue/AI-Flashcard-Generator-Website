import { Routes, Route } from "react-router-dom";

import { useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import { verifyToken } from "./services/auth";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Sources from "./pages/Sources";
import Quiz from "./pages/Quiz";
import Flashcards from "./pages/Flashcards";
import NotFound from "./pages/NotFound";
import UploadSource from "./pages/UploadSource";
import SourceDetails from "./pages/SourceDetails";
import GenerateQuiz from "./pages/GenerateQuiz";
import Landing from "./pages/Landing";
import Results from "./pages/Results";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

function App() {

    const { token, logout } = useAuth();

    useEffect(() => {

        async function checkToken() {

            if (!token) {
                return;
            }

            try {
                await verifyToken(token);
            } catch {
                logout();
            }
        }

        checkToken();

    }, [token]);

    return (
        <Routes>

            <Route path="/login" element={<PublicRoute> <Login /> </PublicRoute>}/>
            <Route path="/register" element={<PublicRoute> <Register /> </PublicRoute>}/>
            <Route path="/" element={<PublicRoute> <Landing /> </PublicRoute>}/>

            <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>}/>
            <Route path="/sources" element={<ProtectedRoute> <Sources /> </ProtectedRoute>}/>
            <Route path="/quiz/:id" element={<ProtectedRoute> <Quiz /> </ProtectedRoute>}/>
            <Route path="/flashcards/:id" element={<ProtectedRoute> <Flashcards /> </ProtectedRoute>}/>
            <Route path="*" element={<ProtectedRoute> <NotFound /> </ProtectedRoute>}/>
            <Route path="/sources/upload" element={<ProtectedRoute> <UploadSource /> </ProtectedRoute>}/>
            <Route path="/sources/:sourceId/details" element={<ProtectedRoute> <SourceDetails /> </ProtectedRoute>}/>
            <Route path="/sources/:sourceId/generate" element={<ProtectedRoute> <GenerateQuiz /> </ProtectedRoute>}/>
            <Route path="/results/:id" element={<ProtectedRoute> <Results /> </ProtectedRoute>}/>

        </Routes>
    );
}

export default App;