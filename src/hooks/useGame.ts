import { useState, useEffect, useCallback } from "react";
import { GameService } from "../services/GameService";
import { WebSocketService } from "../services/WebSocketService";
import type { Question } from "../types/question";
import type { Buzz } from "../types/lobby/buzz";
import type {
  GameStartedEvent,
  QuestionChangedEvent,
  AnswerSubmittedEvent,
  AnswerValidatedEvent,
  GameEndedEvent,
} from "../types/websocket";

export interface UseGameReturn {
  currentQuestion: Question | null;
  questionNumber: number;
  buzzes: Buzz[];
  gameStarted: boolean;
  loading: boolean;
  error: string | null;
  startGame: () => Promise<void>;
  nextQuestion: () => Promise<void>;
  endGame: () => Promise<void>;
  addBuzz: (buzz: Buzz) => Promise<void>;
  validateAnswer: (buzz: Buzz, isCorrect: boolean) => Promise<number>;
  getCurrentBuzzes: () => Promise<Buzz[]>;
}

/**
 * Hook pour gérer l'état du jeu dans un lobby
 */
export const useGame = (lobbyCode: string | undefined): UseGameReturn => {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [questionNumber, setQuestionNumber] = useState<number>(1);
  const [buzzes, setBuzzes] = useState<Buzz[]>([]);
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const startGame = useCallback(async () => {
    if (!lobbyCode) return;

    try {
      setLoading(true);
      setError(null);

      const question = await GameService.startGame(lobbyCode);
      setCurrentQuestion(question);
      setGameStarted(true);
      setQuestionNumber(1);
      setBuzzes([]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erreur lors du démarrage du jeu"
      );
    } finally {
      setLoading(false);
    }
  }, [lobbyCode]);

  const endGame = useCallback(async () => {
    if (!lobbyCode) return;

    try {
      setLoading(true);
      setError(null);

      await GameService.endGame(lobbyCode);
      setCurrentQuestion(null);
      setGameStarted(false);
      setQuestionNumber(1);
      setBuzzes([]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erreur lors de la fin du jeu"
      );
    } finally {
      setLoading(false);
    }
  }, [lobbyCode]);

  const nextQuestion = useCallback(async () => {
    if (!lobbyCode) return;

    try {
      setLoading(true);
      setError(null);

      const nextQuestion = await GameService.nextQuestion(lobbyCode);

      if (nextQuestion) {
        setCurrentQuestion(nextQuestion);
        setQuestionNumber((prev) => prev + 1);
        setBuzzes([]);
      } else {
        // Fin du jeu
        await endGame();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors du passage à la question suivante"
      );
    } finally {
      setLoading(false);
    }
  }, [lobbyCode, endGame]);

  const addBuzz = useCallback(
    async (buzz: Buzz) => {
      if (!lobbyCode) return;

      try {
        setError(null);
        await GameService.addBuzz(lobbyCode, buzz);
        setBuzzes((prev) => [...prev, buzz]);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Erreur lors de l'ajout du buzz"
        );
      }
    },
    [lobbyCode]
  );

  const validateAnswer = useCallback(
    async (buzz: Buzz, isCorrect: boolean): Promise<number> => {
      if (!lobbyCode) return 0;

      try {
        setError(null);
        const points = await GameService.validateAnswer(
          lobbyCode,
          buzz,
          isCorrect
        );

        // Mettre à jour le buzz avec les points
        setBuzzes((prev) =>
          prev.map((b) =>
            b.user?.id === buzz.user?.id && b.answer === buzz.answer
              ? { ...b, buzz_points: points }
              : b
          )
        );

        return points;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Erreur lors de la validation de la réponse"
        );
        return 0;
      }
    },
    [lobbyCode]
  );

  const getCurrentBuzzes = useCallback(async (): Promise<Buzz[]> => {
    if (!lobbyCode) return [];

    try {
      setError(null);
      const currentBuzzes = await GameService.getCurrentBuzzes(lobbyCode);
      setBuzzes(currentBuzzes);
      return currentBuzzes;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors de la récupération des buzz"
      );
      return [];
    }
  }, [lobbyCode]);

  // Écouter les événements WebSocket pour le jeu
  useEffect(() => {
    if (!lobbyCode) return;

    // Écouter les événements WebSocket
    const handleGameStarted = (data: GameStartedEvent) => {
      console.log("Jeu démarré:", data);
      if (data.firstQuestion) {
        setCurrentQuestion(data.firstQuestion);
        setGameStarted(true);
        setQuestionNumber(1);
        setBuzzes([]);
      }
    };

    const handleQuestionChanged = (data: QuestionChangedEvent) => {
      console.log("Question changée:", data);
      if (data.question) {
        setCurrentQuestion(data.question);
        setQuestionNumber(data.questionNumber);
        setBuzzes([]);
      }
    };

    const handleAnswerSubmitted = (data: AnswerSubmittedEvent) => {
      console.log("Réponse soumise:", data);
      if (data) {
        setBuzzes((prev) => [
          ...prev,
          {
            user: data.player,
            answer: data.answer,
            buzz_points: 0,
            buzzer_time: Date.now(),
          } as Buzz,
        ]);
      }
    };

    const handleGameEnded = (data: GameEndedEvent) => {
      console.log("Jeu terminé:", data);
      setCurrentQuestion(null);
      setGameStarted(false);
      setQuestionNumber(1);
      setBuzzes([]);
    };

    // Ajouter les écouteurs d'événements
    WebSocketService.addEventListener("game_started", handleGameStarted);
    WebSocketService.addEventListener(
      "question_changed",
      handleQuestionChanged
    );
    WebSocketService.addEventListener(
      "answer_submitted",
      handleAnswerSubmitted
    );

    WebSocketService.addEventListener("game_ended", handleGameEnded);

    return () => {
      // Supprimer les écouteurs d'événements
      WebSocketService.removeEventListener("game_started", handleGameStarted);
      WebSocketService.removeEventListener(
        "question_changed",
        handleQuestionChanged
      );
      WebSocketService.removeEventListener(
        "answer_submitted",
        handleAnswerSubmitted
      );
      WebSocketService.removeEventListener(
        "answer_validated",
        handleAnswerValidated
      );
      WebSocketService.removeEventListener("game_ended", handleGameEnded);
    };
  }, [lobbyCode]);

  return {
    currentQuestion,
    questionNumber,
    buzzes,
    gameStarted,
    loading,
    error,
    startGame,
    nextQuestion,
    endGame,
    addBuzz,
    validateAnswer,
    getCurrentBuzzes,
  };
};
