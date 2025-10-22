import type { Question } from "../types/question";
import type { Buzz } from "../types/lobby/buzz";
import { MOCK_QUESTIONS } from "../data/questions";

export class GameService {
  private static currentQuestionIndex: Map<string, number> = new Map();
  private static gameBuzzes: Map<string, Buzz[]> = new Map();

  /**
   * Démarre une partie
   */
  static async startGame(lobbyCode: string): Promise<Question> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.currentQuestionIndex.set(lobbyCode, 0);
        this.gameBuzzes.set(lobbyCode, []);

        const firstQuestion = MOCK_QUESTIONS[0];
        resolve(firstQuestion);
      }, 1000);
    });
  }

  /**
   * Passe à la question suivante
   */
  static async nextQuestion(lobbyCode: string): Promise<Question | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentIndex = this.currentQuestionIndex.get(lobbyCode) || 0;
        const nextIndex = currentIndex + 1;

        if (nextIndex >= MOCK_QUESTIONS.length) {
          resolve(null); // Fin du jeu
          return;
        }

        this.currentQuestionIndex.set(lobbyCode, nextIndex);
        this.gameBuzzes.set(lobbyCode, []); // Reset des buzz

        const nextQuestion = MOCK_QUESTIONS[nextIndex];
        resolve(nextQuestion);
      }, 800);
    });
  }

  /**
   * Récupère la question actuelle
   */
  static async getCurrentQuestion(lobbyCode: string): Promise<Question | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentIndex = this.currentQuestionIndex.get(lobbyCode) || 0;
        const question = MOCK_QUESTIONS[currentIndex] || null;
        resolve(question);
      }, 300);
    });
  }

  /**
   * Ajoute un buzz à la question actuelle
   */
  static async addBuzz(lobbyCode: string, buzz: Buzz): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const buzzes = this.gameBuzzes.get(lobbyCode) || [];
        buzzes.push(buzz);
        this.gameBuzzes.set(lobbyCode, buzzes);
        resolve();
      }, 200);
    });
  }

  /**
   * Récupère tous les buzz de la question actuelle
   */
  static async getCurrentBuzzes(lobbyCode: string): Promise<Buzz[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const buzzes = this.gameBuzzes.get(lobbyCode) || [];
        resolve([...buzzes]);
      }, 300);
    });
  }

  /**
   * Valide une réponse et calcule les points
   */
  static async validateAnswer(
    lobbyCode: string,
    buzz: Buzz,
    isCorrect: boolean
  ): Promise<number> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentQuestion =
          MOCK_QUESTIONS[this.currentQuestionIndex.get(lobbyCode) || 0];
        if (!currentQuestion) {
          resolve(0);
          return;
        }

        let points = 0;
        if (isCorrect) {
          // Calcul des points basé sur le temps de réponse
          const timeBonus = Math.max(0, 30 - buzz.buzzer_time);
          points =
            currentQuestion.question_points + Math.floor(timeBonus * 0.5);
        }

        // Mettre à jour le buzz avec les points
        const buzzes = this.gameBuzzes.get(lobbyCode) || [];
        const buzzIndex = buzzes.findIndex(
          (b) => b.user.id === buzz.user.id && b.answer === buzz.answer
        );
        if (buzzIndex !== -1) {
          buzzes[buzzIndex].buzz_points = points;
          this.gameBuzzes.set(lobbyCode, buzzes);
        }

        resolve(points);
      }, 500);
    });
  }

  /**
   * Termine la partie et retourne les scores finaux
   */
  static async endGame(
    lobbyCode: string
  ): Promise<{ player: string; score: number }[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Reset des données de jeu
        this.currentQuestionIndex.delete(lobbyCode);
        this.gameBuzzes.delete(lobbyCode);

        // Dans un vrai projet, on récupérerait les scores depuis la base de données
        resolve([]);
      }, 1000);
    });
  }

  /**
   * Simulation d'événements WebSocket pour le jeu
   */
  static simulateGameEvents(
    lobbyCode: string,
    callback: (event: { type: string; buzz?: Buzz }) => void
  ): () => void {
    // Simulation d'événements de jeu
    const interval = setInterval(() => {
      // Simulation d'un buzz automatique
      if (Math.random() < 0.2) {
        const mockBuzz: Buzz = {
          user: {
            id: `user-${Math.floor(Math.random() * 5) + 1}`,
            name: `Joueur ${Math.floor(Math.random() * 5) + 1}`,
            color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
            websocket_id: `ws-${Math.floor(Math.random() * 5) + 1}`,
          },
          answer: `Réponse ${Math.floor(Math.random() * 4) + 1}`,
          buzzer_time: Math.floor(Math.random() * 30),
          buzz_points: 0,
        };

        callback({
          type: "new_buzz",
          buzz: mockBuzz,
        });
      }
    }, 8000);

    return () => clearInterval(interval);
  }

  /**
   * Génère des questions aléatoires pour un nouveau jeu
   */
  static generateRandomQuestions(count: number = 5): Question[] {
    const shuffled = [...MOCK_QUESTIONS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }
}
