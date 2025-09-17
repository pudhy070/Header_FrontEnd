import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function VerifySuccess() {
    const navigate = useNavigate();

    useEffect(() => {
        localStorage.setItem("verified", "true");
        setTimeout(() => {
            navigate("/", { state: { verified: true } });
        }, 1500);
    }, [navigate]);

    return (
        <div className="pt-20 text-center">
            <h1 className="text-2xl font-bold text-green-600">본인인증 성공 ✅</h1>
            <p className="mt-4">잠시 후 회원가입 화면으로 돌아갑니다...</p>
        </div>
    );
}
