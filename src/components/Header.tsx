import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/Recipick.png";
import { Notifications, DarkMode, LightMode } from '@mui/icons-material';
import { useAuth } from "../context/AuthContext";

export default function Header() {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    const handleLogout = () => {
        logout();
        setIsMenuOpen(false);
    };

    const goToLogin = () => {
        navigate('/login');
    };

    const goToHome = () => {
        navigate('/');
    };

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (isMenuOpen && !target.closest(".menu-container")) {
                setIsMenuOpen(false);
            }
        };
        window.addEventListener("click", handleOutsideClick);
        return () => window.removeEventListener("click", handleOutsideClick);
    }, [isMenuOpen]);

    return (
        <header className="fixed top-0 left-0 w-full z-40 bg-white shadow-md h-20">
            <div className="flex items-center justify-between h-20 w-full pl-10">
                <button onClick={goToHome} className="flex items-center">
                    <img src={logo} alt="Recipick Logo" className="h-10" />
                </button>

                <div className="flex items-center space-x-6 pr-10">
                    <nav className="hidden md:flex items-center space-x-8">
                        <button
                            onClick={toggleDarkMode}
                            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
                            title={isDarkMode ? "라이트 모드" : "다크 모드"}
                        >
                            {isDarkMode ? <LightMode className="text-gray-700" /> : <DarkMode className="text-gray-700" />}
                        </button>

                        <button
                            onClick={() => navigate('/fridge')}
                            className="text-gray-700 hover:text-blue-500 font-semibold transition-colors"
                        >
                            냉장고
                        </button>

                        <button
                            onClick={() => navigate('/recipes')}
                            className="text-gray-700 hover:text-blue-500 font-semibold transition-colors"
                        >
                            레시피
                        </button>

                        <button
                            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors focus:outline-none relative"
                            title="알림"
                        >
                            <Notifications className="text-gray-700" />
                            {/* 알림 개수 배지 (선택사항) */}
                            {/* <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span> */}
                        </button>
                    </nav>

                    <div className="relative menu-container">
                        <button
                            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                        </button>

                        <div className={`absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 border transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 visible transform scale-100' : 'opacity-0 invisible transform scale-95'}`}>
                            <div className="p-2">
                                {user ? (
                                    <>
                                        <div className="px-4 py-2 text-sm text-gray-500 border-b">
                                            {user.name}
                                        </div>
                                        <button
                                            onClick={() => {/* 내 정보 수정 페이지로 이동 */}}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
                                        >
                                            내 정보 수정
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded transition-colors"
                                        >
                                            로그아웃
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        onClick={goToLogin}
                                        className="w-full text-left px-4 py-2 text-sm text-blue-500 font-semibold hover:bg-blue-50 rounded transition-colors"
                                    >
                                        로그인
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}