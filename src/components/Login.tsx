import React, { useEffect } from 'react';
import { RiKakaoTalkFill } from "react-icons/ri";
import logo from "../assets/images/Recipick.png";
import bgImage from "../assets/images/1.jpg";

const GoogleIcon = () => (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.82l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
        <path fill="none" d="M0 0h48v48H0z"></path>
    </svg>
);

const KakaoIcon = () => (
    <RiKakaoTalkFill className="w-5 h-5 mr-2 text-black" />
);

const NaverIcon = () => (
    <img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByeD0iMTIiIGZpbGw9IiMwM0M3NUEiLz4KICAgICAgICA8cGF0aCBkPSJNMTUuMzQ0IDE0LjY1NmgtNS4wNHYtNS4wNGw1LjA0IDUuMDR6bS01LjA0IDBWOS42MTZING1aNCIgZmlsbD0iI0ZGRiIvPgogICAgPC9nPgo8L3N2Zz4K"
        alt="Naver"
        className="w-5 h-5 mr-2"
    />
);

const Login: React.FC = () => {
    useEffect(() => {
        const processAuthToken = async (token: string) => {
            try {
                const response = await fetch(`http://localhost:8080/api/auth/verify?token=${encodeURIComponent(token)}`);
                const data = await response.json();

                if (data.success && data.data) {
                    alert('로그인 성공!');
                    window.location.href = '/';
                } else {
                    throw new Error(data.message || '토큰 검증 실패');
                }
            } catch (error) {
                console.error('토큰 처리 실패:', error);
                alert('로그인 처리 중 오류가 발생했습니다.');
            }
        };

        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        const status = params.get("status");
        const message = params.get("message");

        if (status === 'error') {
            alert(`로그인 실패: ${decodeURIComponent(message || '알 수 없는 오류')}`);
            const cleanUrl = window.location.origin + window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
            return;
        }

        if (token && status === 'success') {
            processAuthToken(token);
        }
    }, []);

    const handleSocialLogin = (provider: string) => {
        window.location.href = `http://localhost:8080/api/auth/${provider}`;
    };

    const goToHome = () => {
        navigate('/');
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 w-full max-w-md">
                <div className="text-center mb-8">
                    <button onClick={goToHome} className="mb-6">
                        <img src={logo} alt="Recipick Logo" className="h-12 mx-auto" />
                    </button>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">로그인</h1>
                    <p className="text-gray-600">레시픽에 오신 것을 환영합니다!</p>
                </div>

                <div className="space-y-4">
                    <button
                        onClick={() => handleSocialLogin("google")}
                        className="w-full flex items-center justify-center bg-white border-2 border-gray-300 py-3 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-semibold text-gray-700"
                    >
                        <GoogleIcon />
                        Google로 시작하기
                    </button>

                    <button
                        onClick={() => handleSocialLogin("kakao")}
                        className="w-full flex items-center justify-center bg-[#FEE500] py-3 rounded-lg hover:bg-yellow-300 transition-all duration-200 font-semibold text-black"
                    >
                        <KakaoIcon />
                        카카오로 시작하기
                    </button>

                    <button
                        onClick={() => handleSocialLogin("naver")}
                        className="w-full flex items-center justify-center bg-[#03C75A] text-white py-3 rounded-lg hover:bg-green-600 transition-all duration-200 font-semibold"
                    >
                        <NaverIcon />
                        네이버로 시작하기
                    </button>
                </div>

                <div className="mt-8 text-center">
                    <button
                        onClick={goToHome}
                        className="text-gray-500 hover:text-gray-700 text-sm font-medium"
                    >
                        ← 메인으로 돌아가기
                    </button>
                </div>

                <div className="mt-6 text-xs text-gray-500 text-center">
                    <p>
                        로그인하면 레시픽의{' '}
                        <a href="#" className="text-blue-600 hover:underline">서비스 약관</a>과{' '}
                        <a href="#" className="text-blue-600 hover:underline">개인정보 처리방침</a>에 동의하게 됩니다.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
