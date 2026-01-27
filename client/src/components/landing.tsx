import { useNavigate } from 'react-router-dom';
import axios from 'axios';
export const Landing = () => {
    const navigate = useNavigate();

    const startQuiz = async () => {
        try {
            const response = await axios.post('http://localhost:5000/start');
            const data = response.data;
            navigate('/quiz', { state: { sessionId: data.sessionId, question: data.question } });
        } catch (error) {
            console.error('Failed to start quiz:', error);
            alert('Could not start quiz. Is the backend running?');
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white">
            <div className="max-w-2xl text-center p-8">
                <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                    UInterview
                </h1>
                <p className="text-xl text-slate-300 mb-12">
                    Test your backend knowledge with our interactive interview simulation.
                </p>
                <button
                    onClick={startQuiz}
                    className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full text-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30 cursor-pointer"
                >
                    Start Interview
                </button>
            </div>
        </div>
    );
};