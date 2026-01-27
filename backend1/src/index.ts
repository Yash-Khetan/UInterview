import express from "express"
import crypto from "crypto"
import { type Application, type Request, type Response } from "express"
import { sessions } from "./sessions.js"
import { questions } from "./data/questionData.js"

import cors from "cors";

const app: Application = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
}))

const generatesessionid = () => {
    return crypto.randomBytes(16).toString("hex");
}
app.get("/", (req: Request, res: Response) => {
    res.send("Hello World!");
})
app.post("/start", (req: Request, res: Response) => {
    // generating a session id 
    const sessionId = generatesessionid();
    sessions.set(sessionId, {
        sessionId,
        currentIndex: 0,
        score: 0
    });
    res.json({
        sessionId,
        question: questions[0]
    });
})

app.post("/answer", (req, res) => {
    const { sessionId, answer } = req.body;
    const session = sessions.get(sessionId);
    if (!session) {
        return res.status(404).json({ error: "Session not found" });
    }
    const currentquestion = questions[session.currentIndex];
    if (answer === currentquestion?.correctAnswer) {
        session.score++;
        session.currentIndex++;
    }
    else {
        session.score--;
        session.currentIndex++;
    }
    if (session.currentIndex < questions.length) {
        res.json({
            question: questions[session.currentIndex]
        })
    } else {
        res.json({
            score: session.score
        })
    }
})

app.get("/sessiondetails", (req, res) => {
    const { sessionId } = req.body;
    const session = sessions.get(sessionId);
    if (!session) {
        return res.status(404).json({ error: "Session not found" });
    }
    res.json(session);
})
app.listen(5000, () => {
    console.log("Server started on port 5000");
})
