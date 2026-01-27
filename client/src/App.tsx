import { Routes, Route } from 'react-router-dom';
import { Landing } from './components/landing';
import { Quiz } from './components/Quiz';
import { Result } from './components/Result';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}

export default App;
