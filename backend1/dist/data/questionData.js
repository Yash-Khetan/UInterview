import {} from "../models/questions.js";
export const questions = [
    {
        id: "q1",
        question: "What does HTTP stand for?",
        options: [
            "HyperText Transfer Protocol",
            "High Transfer Text Process",
            "Hyper Transfer Text Protocol",
            "Host Transfer Protocol"
        ],
        correctAnswer: "HyperText Transfer Protocol"
    },
    {
        id: "q2",
        question: "Which HTTP method is used to update an existing resource?",
        options: ["GET", "POST", "PUT", "CONNECT"],
        correctAnswer: "PUT"
    },
    {
        id: "q3",
        question: "What does HTTP status code 401 mean?",
        options: ["Forbidden", "Not Found", "Unauthorized", "Bad Request"],
        correctAnswer: "Unauthorized"
    },
    {
        id: "q4",
        question: "Which of the following is a relational database?",
        options: ["MongoDB", "Redis", "PostgreSQL", "Elasticsearch"],
        correctAnswer: "PostgreSQL"
    },
    {
        id: "q5",
        question: "Which SQL command is used to retrieve data?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        correctAnswer: "SELECT"
    },
    {
        id: "q6",
        question: "Node.js is primarily:",
        options: [
            "Multi-threaded",
            "Event-driven and non-blocking",
            "Blocking and synchronous",
            "CPU-bound"
        ],
        correctAnswer: "Event-driven and non-blocking"
    },
    {
        id: "q7",
        question: "JWT stands for:",
        options: [
            "Java Web Token",
            "JSON Web Token",
            "JavaScript Web Token",
            "JSON Wrapped Token"
        ],
        correctAnswer: "JSON Web Token"
    },
    {
        id: "q8",
        question: "What is the main purpose of middleware in Express?",
        options: [
            "Handle database connections",
            "Process requests before reaching route handlers",
            "Render UI components",
            "Compile TypeScript"
        ],
        correctAnswer: "Process requests before reaching route handlers"
    },
    {
        id: "q9",
        question: "Which practice helps prevent SQL Injection?",
        options: [
            "String concatenation",
            "Plain SQL queries",
            "Parameterized queries",
            "Logging inputs"
        ],
        correctAnswer: "Parameterized queries"
    },
    {
        id: "q10",
        question: "What does git pull do?",
        options: [
            "Pushes local changes to remote",
            "Fetches and merges remote changes",
            "Deletes a branch",
            "Creates a new repository"
        ],
        correctAnswer: "Fetches and merges remote changes"
    }
];
//# sourceMappingURL=questionData.js.map