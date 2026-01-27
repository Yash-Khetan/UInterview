import { useLocation, useNavigate } from 'react-router-dom';

export const Result = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const score = location.state?.score ?? 0;

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white">
            <div className="bg-slate-800 p-10 rounded-3xl shadow-2xl text-center max-w-md w-full border border-slate-700">
                <h2 className="text-3xl font-bold mb-6 text-slate-100">Interview Complete</h2>

                <div className="mb-8">
                    <p className="text-slate-400 mb-2">Your Score</p>
                    <div className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                        {score}
                    </div>
                </div>

                <button
                    onClick={() => navigate('/')}
                    className="w-full py-3 px-6 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors text-white"
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
};
