import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/Login";
import { AuthProvider } from "./context/AuthContext";

function HomePage() {
    return (
        <main className="pt-20">
            <div className="p-8">
                <h1 className="text-3xl font-bold mb-4">Welcome to Recipick!</h1>
                <div className="h-[2000px] bg-gray-100 mt-4 rounded-lg shadow-inner flex items-center justify-center">
                    <p className="p-4 text-gray-500">Scroll down to test sticky/fixed header.</p>
                </div>
            </div>
        </main>
    );
}

function MainLayout() {
    return (
        <div>
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/recipes" element={
                    <main className="pt-20">
                        <div className="p-8">
                            <h1 className="text-3xl font-bold mb-4">레시피</h1>
                            <p>레시피 페이지 내용</p>
                        </div>
                    </main>
                } />
                <Route path="/fridge" element={
                    <main className="pt-20">
                        <div className="p-8">
                            <h1 className="text-3xl font-bold mb-4">냉장고</h1>
                            <p>냉장고 페이지 내용</p>
                        </div>
                    </main>
                } />
            </Routes>
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route path="/*" element={<MainLayout />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}