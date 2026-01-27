export interface Session {
    sessionId: string;
    currentIndex: number;
    score: number;
}

export const sessions = new Map<string, Session>();
