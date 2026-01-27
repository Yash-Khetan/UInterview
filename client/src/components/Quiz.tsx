import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

interface Question {
    id: string;
    question: string;
    options: string[];
}

export const Quiz = () => {
    const location = useLocation();
    const navigate = useNavigate();
    // Initialize state from navigation state
    const [currentSessionId] = useState(location.state?.sessionId);
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(location.state?.question || null);
    const [loading, setLoading] = useState(false);

    if (!currentSessionId || !currentQuestion) {
        // Fallback if accessed directly
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
                <div className="text-center">
                    <p className="mb-4">No active session found.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="text-blue-400 hover:text-blue-300 underline"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        );
    }

    const handleAnswer = async (answer: string) => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/answer', {
                sessionId: currentSessionId,
                answer
            });
            const data = response.data;

            if (data.question) {
                setCurrentQuestion(data.question);
            } else if (data.score !== undefined) {
                navigate('/result', { state: { score: data.score } });
            }
        } catch (error: any) {
            console.error(error);
            if (error.response && error.response.status === 404) {
                alert('Session expired or invalid. Please start a new interview.');
                navigate('/');
            } else {
                alert('Error submitting answer. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 text-white">
            <div className="w-full max-w-2xl bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700">
                <div className="mb-8">
                    <span className="text-sm font-medium text-blue-400 uppercase tracking-wider">Question</span>
                    <h2 className="text-2xl font-semibold mt-2 text-white">{currentQuestion.question}</h2>
                </div>

                <div className="grid gap-4">
                    {currentQuestion.options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleAnswer(option)}
                            disabled={loading}
                            className={`
                                w-full p-4 text-left rounded-xl transition-all border-2
                                ${loading
                                    ? 'bg-slate-700 border-transparent cursor-not-allowed opacity-50'
                                    : 'bg-slate-700/50 border-transparent hover:border-blue-500 hover:bg-slate-700 text-slate-200 hover:text-white'
                                }
                            `}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                {loading && (
                    <div className="mt-4 text-center text-sm text-slate-400 animate-pulse">
                        Processing...
                    </div>
                )}
            </div>
        </div>
    );
};
